"""Rebuild rolling one-hour-ahead forecasts using frozen, univariate models."""
import argparse
import hashlib
import json
import os
from pathlib import Path

import numpy as np
import torch
from chronos import BaseChronosPipeline
from huggingface_hub import snapshot_download
import timesfm

from collect import ROOT, SIZE

CONTEXT = 168
FIRST = 169
BATCH = 32
WEIGHTS = {
    "bolt": ("amazon/chronos-bolt-tiny", "a0e552de83495b5c28c14c71c374f3e33280b340"),
    "tfm": ("google/timesfm-2.5-200m-pytorch", "1d952420fba87f3c6dee4f240de0f1a0fbc790e3")
}


def checkpoint(key):
    if os.getenv("POOLPROOF_WEIGHTS"):
        return str(Path(os.environ["POOLPROOF_WEIGHTS"]) / key)
    repo, sha = WEIGHTS[key]
    return snapshot_download(repo, revision=sha, allow_patterns=["config.json", "model.safetensors"])


def load_model(key):
    if key == "bolt":
        pipe = BaseChronosPipeline.from_pretrained(checkpoint(key))

        def run(x):
            result, _ = pipe.predict_quantiles(torch.tensor(x, dtype=torch.float32),
                                               prediction_length=1, quantile_levels=[.1, .5, .9])
            return result[:, 0, :].cpu().numpy()
    else:
        pipe = timesfm.TimesFM_2p5_200M_torch(torch_compile=False)
        pipe.load_checkpoint(checkpoint(key))
        pipe.compile(timesfm.ForecastConfig(max_context=192, max_horizon=1,
                     normalize_inputs=True, per_core_batch_size=BATCH,
                     use_continuous_quantile_head=True, force_flip_invariance=True,
                     infer_is_positive=True, fix_quantile_crossing=True))

        def run(x):
            _, quantiles = pipe.forecast(horizon=1, inputs=list(x))
            return quantiles[:, 0, [1, 5, 9]]
    return run


def contexts(v):
    # The prediction for bar t sees t-168 ... t-1. There are no fitted parameters.
    return np.array([v[t-CONTEXT:t] for t in range(FIRST, len(v))], dtype=np.float32)


@torch.inference_mode()
def main(source, destination):
    torch.set_num_threads(min(8, os.cpu_count() or 1))
    torch.manual_seed(0)
    raw = source.read_bytes()
    snapshots = json.loads(raw)["snapshots"]
    out = {"inputHash": hashlib.sha256(raw).hexdigest(), "models": WEIGHTS, "results": {}}
    for key in WEIGHTS:
        run = load_model(key)
        for group, sample in snapshots.items():
            print(f"Running {key} on {group}", flush=True)
            x = np.vstack([contexts(v) for v in sample["volume"]])
            y = np.concatenate([run(x[i:i+BATCH]) for i in range(0, len(x), BATCH)])
            if not np.isfinite(y).all():
                raise ValueError("Invalid forecast")
            # Sort only the three quantiles at each origin and enforce volume support.
            y = np.sort(np.maximum(0, y), axis=-1).reshape(3, SIZE-FIRST, 3)
            out["results"].setdefault(group, {})[key] = np.rint(y).astype(int).tolist()
            truth = np.array(sample["volume"])[:, FIRST:]
            errors = abs(truth - y[:, :, 1])
            print(f"  WAPE {errors.sum()/truth.sum():.2%}", flush=True)
    destination.write_text(json.dumps(out, separators=(",", ":"), allow_nan=False))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path, nargs="?", default=ROOT/"inputs.json")
    parser.add_argument("output", type=Path, nargs="?", default=ROOT/"predictions.json")
    args = parser.parse_args()
    main(args.input, args.output)

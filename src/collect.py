"""Capture two fixed, time-aligned SOL/USDC cohorts using the CoinGecko onchain API."""
import argparse
import hashlib
import json
import math
import os
import time
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
POOLS = {
    "Orca": "Czfq3xZZDmsdGdUyrNLtRhGc47cXcZtLG4crryfu44zE",
    "Raydium": "3ucNos4NbumPLZNWztqGHNFFgkHeRMBQAVemeeomsUxv",
    "Meteora": "5rCf1DM8LjKTw4YqhnoLcngyZYeNnQqztScTogYHAS6",
}
MINTS = ["So11111111111111111111111111111111111111112",
         "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"]
END = 1797285600  # 14 Dec 2026 at 22:00 UTC, exclusive
HOUR = 3600
SIZE = 721  # 30 days + one preceding hour for the lagged low-base test


def endpoint(addr, end, demo=False):
    base = ("https://api.coingecko.com/api/v3/onchain" if demo
            else "https://api.geckoterminal.com/api/v2")
    query = urlencode(dict(aggregate=1, limit=SIZE, currency="usd",
                           include_empty_intervals="true", before_timestamp=end-1))
    return f"{base}/networks/solana/pools/{addr}/ohlcv/hour?{query}"


def validate(payload, end):
    pair = [payload["meta"][key]["address"] for key in ("base", "quote")]
    if pair != MINTS:
        raise ValueError("Unexpected mint or quote order")
    bars = sorted(payload["data"]["attributes"]["ohlcv_list"])
    expected = list(range(end - SIZE * HOUR, end, HOUR))
    if [row[0] for row in bars] != expected:
        raise ValueError("Missing, duplicated or stale hourly bars")
    vols = [float(row[5]) for row in bars]
    if any(not math.isfinite(x) or x < 0 for x in vols):
        raise ValueError("Invalid USD volume")
    return vols


def collect(dest):
    key = os.getenv("COINGECKO_DEMO_KEY")
    headers = {"accept": "application/json", "User-Agent": "Poolproof/1.0"}
    if key:
        headers["x-cg-demo-api-key"] = key
    snapshots = {}
    last = 0
    for group, end in [("study", END), ("check", END - 720 * HOUR)]:
        volumes = []
        for name, addr in POOLS.items():
            url = endpoint(addr, end, bool(key))
            print(group, name, url, flush=True)
            for attempt in range(3):
                time.sleep(max(0, (1 if key else 14) + last - time.monotonic()))
                last = time.monotonic()
                try:
                    with urlopen(Request(url, headers=headers), timeout=25) as reply:
                        volumes.append(validate(json.load(reply), end))
                    break
                except HTTPError as e:
                    if e.code not in (429, 500, 502, 503, 504) or attempt == 2:
                        raise
                    time.sleep(30 * (attempt+1))
        # No raw OHLC bars, trader details, or API credentials are exported.
        snapshots[group] = dict(end=end, volume=volumes)
    result = dict(pools=POOLS, mints=MINTS, snapshots=snapshots)
    data = json.dumps(result, separators=(',', ':'), allow_nan=False)
    dest.write_text(data)
    print("Input SHA-256", hashlib.sha256(data.encode()).hexdigest())


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, nargs="?", default=ROOT/"inputs.json")
    collect(parser.parse_args().output)

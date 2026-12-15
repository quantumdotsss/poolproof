// Collapse the research inputs into a single static report. No raw candle responses.
const fs = require("node:fs"),
  path = require("node:path"),
  crypto = require("node:crypto");
const pp = require("../docs/core.js");
const raw = fs.readFileSync(process.argv[2] || "inputs.json");
const data = JSON.parse(raw),
  forecasts = JSON.parse(
    fs.readFileSync(process.argv[3] || "predictions.json"),
  );
if (
  crypto.createHash("sha256").update(raw).digest("hex") !== forecasts.inputHash
)
  throw Error("Regenerate forecasts for this input first");
if (Object.keys(data.pools).join() !== pp.names.join())
  throw Error("Unexpected pool order");
const report = {
  pools: data.pools,
  mints: data.mints,
  models: forecasts.models,
  inputHash: forecasts.inputHash,
};
for (const [group, cohort] of Object.entries(data.snapshots)) {
  const sample = pp.build(cohort.volume, cohort.end, forecasts.results[group]);
  report[group] = sample;
  console.log(
    group,
    pp.events(sample).length,
    pp
      .assessment(sample.rows)
      .map((x) => [
        x.key,
        (100 * x.wape).toFixed(2),
        x.coverage == null ? "n/a" : (100 * x.coverage).toFixed(1),
      ]),
  );
}
fs.writeFileSync(
  path.join(__dirname, "../docs/study.js"),
  "const REPORT = " + JSON.stringify(report) + ";\n",
);

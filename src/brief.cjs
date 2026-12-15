// Read-only evidence for a writer or an agent. No wallet, API key or LLM required.
const fs = require("node:fs");
const pp = require("../docs/core.js");
const report = JSON.parse(
  fs
    .readFileSync(require.resolve("../docs/study.js"), "utf8")
    .slice("const REPORT = ".length)
    .trim()
    .replace(/;$/, ""),
);
const iso = (seconds) => new Date(seconds * 1000).toISOString();
const host = "https://quantumdotsss.github.io/poolproof/";
const round = (n) => Math.round(n * 100) / 100;

async function latest() {
  const end = Math.floor(Date.now() / 3600000) * 3600;
  const streams = await Promise.all(
    pp.names.map(async (pool) => {
      const url = new URL(
        "https://api.geckoterminal.com/api/v2/networks/solana/pools/" +
          report.pools[pool] +
          "/ohlcv/hour",
      );
      url.search = new URLSearchParams({
        currency: "usd",
        aggregate: "1",
        include_empty_intervals: "true",
        limit: "721",
        before_timestamp: String(end - 1),
      });
      const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
      if (!res.ok)
        throw Error("Cannot verify " + pool + " (HTTP " + res.status + ")");
      return pp.bars(await res.json(), end, 721, report.mints);
    }),
  );
  return pp.build(streams, end);
}

async function inspect(hour = "2026-12-10T13:00:00Z", days = 7) {
  if (![3, 7].includes(days)) throw Error("Use a 3 or 7 day window");
  let sample, t, period;
  if (hour === "latest") {
    sample = await latest();
    period = "latest";
    t = sample.end - 3600;
  } else {
    t = Date.parse(hour) / 1000;
    if (
      !/^\d{4}-\d{2}-\d{2}T\d{2}:00:00Z$/.test(hour) ||
      !Number.isFinite(t) ||
      iso(t).replace(".000Z", "Z") !== hour
    )
      throw Error(
        "Expected a UTC hour such as 2026-12-10T13:00:00Z, or latest",
      );
    period = ["study", "check"].find(
      (k) => report[k].start <= t && t < report[k].end,
    );
    if (!period) throw Error("Hour outside the two measured periods");
    sample = report[period];
  }
  const row = sample.rows[(t - sample.start) / 3600];
  const d = pp.describe(row, days);
  const alt = days === 7 ? 3 : 7;
  return {
    hourUTC: iso(t),
    period,
    days,
    scope:
      "Gross USD swap volume of three specific SOL/USDC pools on Solana. Routes can span pools. Do not infer net inflow, unique traders, market-wide demand or future prices.",
    priorUSD: round(d.previous),
    selectedUSD: round(d.total),
    allAtLeastDoubled: d.surge,
    anyPriorBelowP10: d.low,
    poolsAboveP90: d.count,
    sensitivity: { days: alt, poolsAboveP90: pp.describe(row, alt).count },
    pools: row.map((p, k) => ({
      venue: pp.names[k],
      address: report.pools[pp.names[k]],
      priorUSD: p.last,
      selectedUSD: p.amount,
      multiple: p.ratio === null ? null : round(p.ratio),
      priorBelowP10: p[days].low,
      cutoffUSD: p[days].p90,
      aboveP90: p[days].high,
      lowerHours: p[days].rank,
      lookbackHours: 24 * days,
    })),
    source:
      "Data by CoinGecko API via GeckoTerminal · https://www.coingecko.com/en/api",
    ...(period === "latest"
      ? {
          note: "On-demand check. Save the output with its UTC hour for reference.",
        }
      : {
          replay:
            host + "#inspect?hour=" + t + "&period=" + period + "&days=" + days,
        }),
  };
}
module.exports = { inspect };
if (require.main === module) {
  inspect(process.argv[2], Number(process.argv[3] ?? 7))
    .then((obj) => console.log(JSON.stringify(obj, null, 2)))
    .catch((e) => {
      console.error(e.message);
      process.exitCode = 1;
    });
}

const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const pp = require("../docs/core.js");
const report = JSON.parse(
  fs
    .readFileSync(require.resolve("../docs/study.js"), "utf8")
    .slice("const REPORT = ".length)
    .trim()
    .replace(/;$/, ""),
);
const H = 3600;

test("periods are adjacent, all observations and intervals are aligned", () => {
  assert.equal(report.check.end, report.study.start - 168 * H);
  assert.deepEqual(Object.keys(report.pools), pp.names);
  for (const sample of [report.study, report.check]) {
    assert.equal((sample.end - sample.start) / H, 552);
    assert.equal(sample.rows.length, 552);
    assert.equal(sample.lead.length, 3);
    sample.rows.forEach((r, i) => {
      assert.equal(r.length, 3);
      r.forEach((x, k) => {
        assert.equal(
          x.last,
          i === 0 ? sample.lead[k].at(-1) : sample.rows[i - 1][k].amount,
        );
        assert.equal(
          x.day,
          i < 24 ? sample.lead[k][i] : sample.rows[i - 24][k].amount,
        );
        for (const key of ["bolt", "tfm"]) {
          const [lo, mid, hi] = x[key];
          assert.ok(lo >= 0 && lo <= mid && mid <= hi);
        }
      });
    });
  }
});
test("rejection of incomplete, shifted, duplicate, wrong-mint or invalid bars", () => {
  const parse = (bars, mints = report.mints) =>
    pp.bars(
      {
        meta: { base: { address: mints[0] }, quote: { address: mints[1] } },
        data: { attributes: { ohlcv_list: bars } },
      },
      2 * H,
      2,
      report.mints,
    );
  const bar = (t, vol = 10) => [t, 0, 0, 0, 0, vol];
  assert.deepEqual(parse([bar(H, 0), bar(0)]), [10, 0]);
  for (const bars of [
    [bar(0)],
    [bar(H), bar(H)],
    [bar(H), bar(2 * H)],
    [bar(0, -1), bar(H)],
    [bar(0), bar(H, NaN)],
  ]) {
    assert.throws(() => parse(bars));
  }
  assert.throws(() => parse([bar(H), bar(0)], report.mints.slice().reverse()));
  const hist = Array(170).fill(1);
  assert.throws(() => pp.build([hist, hist, hist.slice(1)], H));
  assert.throws(() => pp.build([hist, hist, hist], H + 1));
});
test("P90 and the low-base rule end BEFORE their own target, and ties are excluded", () => {
  const v = Array.from({ length: 169 }, (_, i) => i + 1);
  v.push(153, 1000000);
  const first = pp.inspect(v, 169, 7);
  assert.equal(first.p90, 153);
  assert.equal(first.high, false);
  assert.equal(first.rank, 151);
  v[169] = 9999;
  v[170] = -30;
  const changed = pp.inspect(v, 169, 7);
  assert.equal(changed.p90, 153);
  assert.equal(changed.high, true);
  assert.equal(changed.baseRank, first.baseRank);
  v[168] = 17;
  assert.equal(pp.inspect(v, 169, 7).low, false);
  v[168] = 16;
  assert.equal(pp.inspect(v, 169, 7).low, true);
});
test("baseline inputs, zero denominators and exact 2× boundaries", () => {
  const v = Array(168).fill(5).concat([0, 5, 10]);
  const s = pp.build([v, v, v], H * 171);
  assert.equal(s.rows[0][0].ratio, null);
  assert.equal(s.rows[0][0].median, 5);
  assert.deepEqual(
    pp.events(s).map((x) => x.i),
    [1],
  );
  assert.equal(pp.events(s, 7, 3).length, 0);
  assert.throws(
    () => pp.build([v, v, v], H * 171, { tfm: [[[1, 10, 2]]] }),
    /forecast/,
  );
});
test("archive counts and both comparison groups", () => {
  for (const [s, expected, nlow, nzero] of [
    [report.study, [16, 2, 4, 11], 14, 13],
    [report.check, [23, 1, 6, 10], 13, 12],
  ]) {
    const all = pp.events(s);
    assert.deepEqual(
      [0, 1, 2, 3].map((n) => all.filter((e) => e.count === n).length),
      expected,
    );
    assert.equal(all.filter((e) => e.low).length, nlow);
    assert.equal(all.filter((e) => e.low && !e.count).length, nzero);
  }
});
test("featured hours include the low-base counterexample and window sensitivity", () => {
  const at = (hour) =>
    report.study.rows[
      (Date.parse("2026-12-" + hour + ":00Z") / 1000 - report.study.start) / H
    ];
  const row = at("10T13");
  assert.deepEqual(
    row.map((x) => x.ratio.toFixed(2)),
    ["6.02", "7.87", "6.10"],
  );
  assert.deepEqual(
    row.map((x) => x[7].low),
    [true, true, true],
  );
  assert.equal(pp.describe(row).count, 0);
  assert.equal(pp.describe(row, 3).count, 2);
  assert.ok(row.every((x) => x.amount > x.tfm[2]));
  const exception = pp.describe(at("09T19"));
  assert.ok(exception.low && exception.count === 3);
  assert.deepEqual(
    [7, 3].map((d) => pp.describe(at("08T14"), d).count),
    [1, 3],
  );
});
test("pool-hour weighted errors, denominators and interval coverage", () => {
  for (const [sample, errors, cover] of [
    [report.study, [37.39, 38.31, 45.08, 47.19, 66.9], [80.1, 80.4]],
    [report.check, [37.4, 38.28, 44.73, 53.51, 69.2], [83.3, 83.6]],
  ]) {
    const stats = pp.assessment(sample.rows);
    assert.deepEqual(
      stats.map((r) => r.key),
      ["tfm", "bolt", "last", "median", "day"],
    );
    assert.deepEqual(
      stats.map((r) => +(r.wape * 100).toFixed(2)),
      errors,
    );
    assert.deepEqual(
      stats.slice(0, 2).map((r) => +(r.coverage * 100).toFixed(1)),
      cover,
    );
    assert.ok(stats.every((x) => x.n === 1656));
    assert.ok(
      [0, 1, 2].every((k) =>
        pp.assessment(sample.rows, k).every((x) => x.n === 552),
      ),
    );
  }
});
test("reconstruct ranks from preceding displayed volumes wherever a full lookback exists", () => {
  for (const sample of [report.check, report.study])
    for (let k = 0; k < 3; k++) {
      const series = sample.rows.map((row) => row[k].amount);
      for (const d of [3, 7])
        for (let i = d * 24 + 1; i < series.length; i++) {
          const m = series.slice(i - d * 24, i).sort((a, b) => a - b);
          const e = sample.rows[i][k][d];
          assert.equal(m[Math.ceil(0.9 * m.length) - 1], e.p90);
          assert.equal(m.filter((x) => x < series[i]).length, e.rank);
          assert.equal(series[i] > e.p90, e.high);
          const prev = series
            .slice(i - d * 24 - 1, i - 1)
            .sort((a, b) => a - b);
          assert.equal(
            series[i - 1] < prev[Math.ceil(0.1 * prev.length) - 1],
            e.low,
          );
        }
    }
});

test("agent evidence preserves scope, dates, counterfactual and source", async () => {
  const { inspect } = require("../src/brief.cjs");
  const result = await inspect();
  assert.equal(result.selectedUSD, 12108777.6);
  assert.equal(result.poolsAboveP90, 0);
  assert.deepEqual(result.sensitivity, { days: 3, poolsAboveP90: 2 });
  assert.ok(result.pools.every((p) => p.address && p.priorBelowP10));
  assert.match(result.source, /CoinGecko API/);
  assert.match(result.replay, /hour=1796907600/);
  assert.equal((await inspect("2026-11-01T13:00:00Z")).period, "check");
  await assert.rejects(() => inspect("2026-11-16T04:00:00Z"), /outside/);
  await assert.rejects(() => inspect("2026-12-10T13:01:00Z"), /UTC/);
  await assert.rejects(() => inspect("latest", 20), /window/);
});

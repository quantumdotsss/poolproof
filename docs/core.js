/* Shared by Node's packer, the live fetch and the browser. All timestamps are UTC seconds. */
const PP = (() => {
  const HOUR = 3600,
    FIRST = 169;
  const names = ["Orca", "Raydium", "Meteora"];
  const methods = {
    tfm: "TimesFM 2.5",
    bolt: "Chronos-Bolt Tiny",
    last: "Previous hour",
    median: "6-hour median",
    day: "Yesterday, same hour",
  };
  const sum = (a) => a.reduce((n, x) => n + x, 0);
  const sort = (a) => a.slice().sort((x, y) => x - y);
  const quantile = (a, p) => sort(a)[Math.ceil(p * a.length) - 1];
  const median = (a) => (sort(a)[2] + sort(a)[3]) / 2;
  const usd = (x) => Math.round(x * 100) / 100;

  function inspect(v, i, days) {
    const h = days * 24;
    if (i < h + 1 || i >= v.length) throw Error("Incomplete history");
    const history = v.slice(i - h, i),
      prior = v.slice(i - h - 1, i - 1);
    const p90 = quantile(history, 0.9);
    return {
      rank: history.filter((x) => x < v[i]).length,
      baseRank: prior.filter((x) => x < v[i - 1]).length,
      low: v[i - 1] < quantile(prior, 0.1),
      high: v[i] > p90,
      p90: usd(p90),
    };
  }

  function build(volumes, end, models, from = FIRST) {
    const n = volumes[0]?.length;
    if (
      !Number.isInteger(end) ||
      end % HOUR ||
      volumes.length !== 3 ||
      from < FIRST ||
      n <= from ||
      volumes.some(
        (v) => v.length !== n || v.some((x) => !Number.isFinite(x) || x < 0),
      )
    ) {
      throw Error("Invalid or unaligned pool inputs");
    }
    const start = end - (n - from) * HOUR;
    const lead = volumes.map((v) => v.slice(from - 24, from).map(usd));
    const rows = Array.from({ length: n - from }, (_, j) => {
      const i = from + j;
      return volumes.map((v, k) => {
        const item = {
          amount: usd(v[i]),
          last: usd(v[i - 1]),
          median: usd(median(v.slice(i - 6, i))),
          day: usd(v[i - 24]),
          ratio: v[i - 1] > 0 ? v[i] / v[i - 1] : null,
          3: inspect(v, i, 3),
          7: inspect(v, i, 7),
        };
        if (models)
          for (const key of ["tfm", "bolt"]) {
            const q = models[key][k][i - FIRST];
            if (
              !q ||
              q.length !== 3 ||
              !q.every(Number.isFinite) ||
              q[0] < 0 ||
              q[0] > q[1] ||
              q[1] > q[2]
            )
              throw Error("Bad forecast");
            item[key] = q;
          }
        return item;
      });
    });
    return { start, end, lead, rows };
  }

  function bars(data, end, count, mints) {
    if (
      data.meta?.base?.address !== mints[0] ||
      data.meta?.quote?.address !== mints[1]
    )
      throw Error("Token mismatch");
    const rows = data.data?.attributes?.ohlcv_list
      ?.slice()
      .sort((a, b) => a[0] - b[0]);
    if (
      !rows ||
      rows.length !== count ||
      rows.some(
        (r, i) =>
          r[0] !== end - (count - i) * HOUR ||
          !Number.isFinite(r[5]) ||
          r[5] < 0,
      )
    )
      throw Error("The API has not returned complete, aligned hours");
    return rows.map((r) => r[5]);
  }

  function describe(row, days = 7, factor = 2) {
    return {
      surge: row.every((x) => x.ratio !== null && x.ratio >= factor),
      count: row.filter((x) => x[days].high).length,
      low: row.some((x) => x[days].low),
      total: sum(row.map((x) => x.amount)),
      previous: sum(row.map((x) => x.last)),
      min: Math.min(...row.map((x) => x.ratio ?? 0)),
    };
  }

  function events(sample, days = 7, factor = 2) {
    return sample.rows
      .map((r, i) => ({ i, ...describe(r, days, factor) }))
      .filter((r) => r.surge);
  }

  function assessment(rows, pool = -1) {
    const obs = rows.flatMap((r) => (pool === -1 ? r : [r[pool]]));
    const total = sum(obs.map((x) => x.amount));
    return Object.keys(methods)
      .map((key) => {
        const hasRange = ["tfm", "bolt"].includes(key);
        const errors = obs.map((x) =>
          Math.abs(x.amount - (hasRange ? x[key][1] : x[key])),
        );
        const result = {
          key,
          wape: total ? sum(errors) / total : null,
          mae: sum(errors) / obs.length,
          n: obs.length,
        };
        if (hasRange) {
          result.coverage =
            obs.filter((x) => x.amount >= x[key][0] && x.amount <= x[key][2])
              .length / obs.length;
          result.width =
            sum(obs.map((x) => x[key][2] - x[key][0])) / obs.length;
        }
        return result;
      })
      .sort((a, b) => a.wape - b.wape);
  }

  return {
    HOUR,
    FIRST,
    names,
    methods,
    sum,
    inspect,
    build,
    bars,
    describe,
    events,
    assessment,
  };
})();
if (typeof module !== "undefined") module.exports = PP;

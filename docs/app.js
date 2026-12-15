"use strict";
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
const icons = {
  arrow: "M4 12h16m-6-6 6 6-6 6",
  left: "m15 5-7 7 7 7",
  right: "m9 5 7 7-7 7",
  down: "m6 9 6 6 6-6",
  copy: "M9 8h11v13H9zM5 16H3V3h11v2",
  link: "M10 13a5 5 0 0 0 7 .1l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7-.1l-3 3a5 5 0 0 0 7 7l2-2",
  book: "M12 6Q8 3 2 4v14q6-1 10 2 4-3 10-2V4q-6-1-10 2v14",
  share: "M12 15V2m-5 5 5-5 5 5M5 11H3v10h18V11h-2",
  close: "M6 6l12 12M18 6 6 18",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
  github:
    "M9 22v-4c-5 1-5-2-7-2m15 6v-4a4 4 0 0 0-1-3c4-.5 6-3 6-6 0-2-1-3-2-4 .3-1 .3-2 0-3-2 0-3 1-4 2a15 15 0 0 0-8 0C7 3 6 2 4 2c-.3 1-.3 2 0 3C3 6 2 7 2 9c0 3 2 5.5 6 6a4 4 0 0 0-1 3",
  refresh: "M20 11a8 8 0 1 0-1.5 6M20 5v6h-6",
  calendar: "M3 5h18v16H3zM7 2v6m10-6v6M3 10h18",
  jump: "M5 19 19 5M6 5h13v13",
  info: "M12 7h.01M12 11v6M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0",
  play: "m7 4 12 8-12 8z",
  clock: "M12 6v6l3 2M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0",
};
const icon = (name, n = 17) =>
  `<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
$$("[data-icon]").forEach(
  (node) =>
    (node.innerHTML = icon(
      node.dataset.icon,
      node.dataset.icon === "github" ? 20 : 16,
    )),
);
const assetIcons = `<span class="icons"><svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><circle fill="#162322" cx="13" cy="13" r="12"/><path d="M8 7h12l-2 3H6zm-2 5h12l2 3H8zm2 5h12l-2 3H6z" fill="#75eece"/></svg><svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="12" fill="#2c77c9" stroke="white"/><path d="M9 6a8 8 0 0 0 0 14m8-14a8 8 0 0 1 0 14M16 10q-1-2-4-1c-3 1-2 4 1 4 4 0 4 4 0 4q-2 0-3-1m3-9v2m0 8v2" fill="none" stroke="white" stroke-width="1.5"/></svg></span>`;
function badge(k) {
  const shapes = [
    '<path fill="#fff" d="M3 15C6 7 12 8 15 4l-1 5q5 .5 7 5l-5-1.5C12 17 7 18 3 15"/><ellipse fill="#0f3442" cx="9" cy="12.5" rx="2.4" ry="1.3" transform="rotate(-28 9 12.5)"/>',
    '<path stroke="#84f4ec" fill="none" stroke-width="1.35" d="m12 3 8 4.5v9L12 21l-8-4.5v-9zM8 16V8h5a2.2 2.2 0 0 1 0 4.4H9m4 0 3.5 4"/>',
    '<path d="m3 14 7-9 1.5 5L15 6l6 8-4-.7L15 11l-5 7-1-5-2 2z" fill="#ffad78"/><path d="m4 18 6 1 5-6 2 3 4 1-5 1-1-1-4 4z" fill="#ef635b"/>',
  ];
  return `<span class="token" style="background:${["#103342", "#292458", "#341e36"][k]}"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">${shapes[k]}</svg></span>`;
}
const source = `<a href="https://www.coingecko.com/en/api" target="_blank" rel="noopener">Data by CoinGecko API</a>`;
const repo = "https://github.com/quantumdotsss/poolproof";
const host = "https://quantumdotsss.github.io/poolproof/";
const { HOUR, names, events, describe, assessment, methods } = PP;
const iso = (t) => new Date(t * 1000).toISOString();
const dt = (t) =>
  new Date(t * 1000).toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
  });
const clock = (t) => iso(t).slice(11, 16);
const date = (t) => dt(t) + " · " + clock(t) + " UTC";
const money = (x, d = 2) =>
  x >= 1e6
    ? "$" + (x / 1e6).toFixed(d) + "M"
    : x >= 1e3
      ? "$" + (x / 1e3).toFixed(Math.max(d - 1, 0)) + "K"
      : "$" + x.toFixed(d);
const exact = (x) =>
  "$" +
  x.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
const pct = (x) => (100 * x).toFixed(1) + "%";
const multiple = (x) => (x === null ? "n/a" : x.toFixed(2) + "×");
const indexAt = (sample, t) => Math.round((t - sample.start) / HOUR);
const inputDate = (s) => Date.parse("2026-" + s + ":00:00Z") / 1000;
const opening = inputDate("12-10T13");
const stamp = () => sample().start + pos * HOUR;
const sample = () => (group === "latest" ? live : REPORT[group]);
let group = "study",
  pos = indexAt(REPORT.study, opening),
  page = "inspect",
  days = 7,
  factor = 2,
  pool = -1,
  model = "tfm";
let live = null,
  busy = false,
  shown = false,
  chosenFilter = "all",
  timer,
  lastFetch = 0;
const current = () => sample().rows[pos];
const allEvents = () => events(sample(), days, factor);
const btn = (action, label, cls = "box") =>
  `<button class="${cls}" data-do="${action}">${label}</button>`;
const segment = (type, items, active, style = "") =>
  `<div class="segment ${style}">${items.map(([v, label]) => `<button data-${type}="${v}" class="${v === active ? "active" : ""}" aria-pressed="${v === active}">${label}</button>`).join("")}</div>`;
const windowSelect = () =>
  `<div class="row"><span class="small">Compare with</span>${segment(
    "days",
    [
      [3, "3 days"],
      [7, "7 days"],
    ],
    days,
    "dark",
  )}</div>`;
const poolName = (k) => `<span class="poolname">${badge(k)}${names[k]}</span>`;
const poolLink = (k) =>
  "https://www.geckoterminal.com/solana/pools/" + REPORT.pools[names[k]];
function toast(text, long = false) {
  clearTimeout(timer);
  const dest = $("#modal").open ? $("#modal") : document.body;
  const status = $("#status");
  dest.append(status);
  status.textContent = text;
  status.className = "show";
  timer = setTimeout(() => ($("#status").className = ""), long ? 7500 : 2800);
}
function modal(title, html, wide = false) {
  const d = $("#modal");
  if (d.contains($("#status"))) document.body.append($("#status"));
  d.className = wide ? "wide" : "";
  d.innerHTML = `<div class="modalhead sectionhead"><h2 id="modalTitle">${title}</h2><button data-do="close" aria-label="Close">${icon("close", 22)}</button></div><div class="modalbody">${html}</div>`;
  if (!d.open) d.showModal();
  d.scrollTop = 0;
}
function controls() {
  const isLive = group === "latest",
    dateButtons = page !== "archive";
  const isStudy = group === "study";
  return `<div class="row"><span class="pair">${assetIcons}SOL / USDC</span><span class="line"></span>
    <select class="period" id="period" aria-label="Data period">
      <option value="study" ${isStudy ? "selected" : ""}>Nov 14 – Dec 14</option>
      <option value="check" ${group === "check" ? "selected" : ""}>Oct 15 – Nov 14</option>
      ${isLive ? '<option value="latest" selected>Latest sample</option>' : ""}
    </select>${
      dateButtons
        ? `<div class="datebox">
      <button class="move" data-do="prev" aria-label="Previous hour" ${pos < 1 ? "disabled" : ""}>${icon("left", 15)}</button>
      ${btn("pick", icon("calendar", 15) + date(stamp()) + icon("down", 13), "pick")}
      <button class="move" data-do="next" aria-label="Next hour" ${pos === sample().rows.length - 1 ? "disabled" : ""}>${icon("right", 15)}</button>
    </div>`
        : ""
    }</div><div class="row">${isLive ? btn("reset", "Back to study", "quiet") : ""}
    <button class="box flat" data-do="fresh" aria-label="Check latest hour" title="Check latest hour" ${busy ? "disabled" : ""}>${icon("refresh", 15)} ${busy ? "Checking pools…" : "Check latest hour"}</button></div>`;
}
function headline(row, d = days) {
  const x = describe(row, d);
  const first =
    x.min >= 2
      ? `All three pools ${x.min < 3 ? "doubled." : "hit " + Math.floor(x.min) + "×."}`
      : x.previous > 0
        ? `Volume ${x.total >= x.previous ? "rose" : "fell"} ${Math.abs(100 * (x.total / x.previous - 1)).toFixed(1)}%.`
        : "Three pools in view.";
  const second = [
    "None in the top 10%.",
    "One in the top 10%.",
    "Two in the top 10%.",
    "All in the top 10%.",
  ][x.count];
  return [first, second];
}
function insight(row, d = days) {
  const x = describe(row, d),
    low = row.filter((z) => z[d].low).length;
  const base =
    low === 3
      ? "All three started in their bottom 10%."
      : low === 2
        ? "Two started in their bottom 10%."
        : low === 1
          ? names[row.findIndex((z) => z[d].low)] +
            " started in its bottom 10%."
          : "All three started above or at their lower decile.";
  return `Across these SOL/USDC pools, hourly volume went from <strong>${money(x.previous)}</strong> to <strong>${money(x.total)}</strong>. ${base} Each pool is measured against its own previous ${d} days.`;
}
function brief() {
  const t = stamp(),
    r = current(),
    x = describe(r, days);
  const above = r
    .map((a, k) => (a[days].high ? names[k] : null))
    .filter(Boolean);
  return `Solana · SOL/USDC · ${date(t)}, ${iso(t).slice(0, 4)}\n${names.map((n, k) => n + " " + multiple(r[k].ratio)).join(" · ")} vs the previous hour. Combined volume moved from ${money(x.previous)} to ${money(x.total)}. ${above.length ? above.join(" and ") + " exceeded" : "No pool exceeded"} the 90th percentile of ${above.length > 1 ? "their respective" : "its own"} prior ${days} days.\nData by CoinGecko API · https://www.coingecko.com/en/api\n${group === "latest" ? "On-demand check · " : "Replay · "}${permalink("inspect")}`;
}

function histogram() {
  const s = sample(),
    end = stamp();
  const values = Array.from({ length: 24 }, (_, i) => {
    const j = pos - 23 + i;
    return j < 0
      ? PP.sum(s.lead.map((v) => v[24 + j]))
      : PP.sum(s.rows[j].map((x) => x.amount));
  });
  const top = Math.max(...values),
    step = Math.ceil(top / 4 / 500000) * 500000 || 100;
  const scale = (v) => 180 - (v * 144) / (4 * step);
  const left = 48,
    width = 450,
    pitch = width / 24;
  const val = values[23],
    endY = scale(val);
  const grid = [0, 1, 2, 3, 4]
    .map(
      (i) =>
        `<path d="M48 ${scale(i * step)}h450" stroke="#d2dfd8" stroke-dasharray="${i ? "3 4" : "0"}"/><text x="42" y="${scale(i * step) + 3}" text-anchor="end">${i ? money(i * step, step % 1e6 ? 1 : 0) : "$0"}</text>`,
    )
    .join("");
  const bars = values
    .map(
      (v, i) =>
        `<rect x="${left + pitch * i + 2.8}" y="${scale(v)}" width="13.15" height="${180 - scale(v)}" rx="2.5" fill="${i === 23 ? "#096552" : i === 22 ? "#df6942" : "#a4c9be"}"/>`,
    )
    .join("");
  const times = [0, 6, 12, 18, 23]
    .map(
      (i) =>
        `<text x="${left + pitch * (i + 0.5)}" text-anchor="middle" y="198">${clock(end - (23 - i) * HOUR)}</text>`,
    )
    .join("");
  return `<div class="chartpane"><div class="charttitle"><span>Combined hourly volume</span><span class="mono">24H / USD</span></div>
    <div class="plot"><svg role="img" aria-label="Hourly volume summed across the three pools, ending at ${money(val)}" viewBox="-7 0 529 206">
    <g class="ticks" fill="#526b64" font-family="Plex,monospace" font-size="11">${grid}${bars}${times}</g>
    <g transform="translate(413 ${Math.max(0, endY - 34)})"><rect width="84" height="24" rx="6" fill="#095c50"/><path d="M70 23h10l-5 6z" fill="#095c50"/><text x="42" y="16" text-anchor="middle" font-size="12" font-family="Plex" fill="white">${money(val)}</text></g></svg>
    <div class="hoverhit">${values.map((v, i) => `<button aria-label="${date(end - (23 - i) * HOUR)}, ${exact(v)}" data-tooltip="${date(end - (23 - i) * HOUR)}|${exact(v)}" data-offset="${i - 23}"></button>`).join("")}</div><div class="tooltip" hidden></div></div>
    <div class="chartmeta"><div class="legend"><span><i class="key older"></i>Earlier</span><span><i class="key prior"></i>Previous</span><span><i class="key"></i>Selected</span></div>${source}</div>
  </div>`;
}
function rankText(entry, d) {
  return ((entry.rank * 100) / (24 * d)).toFixed(1) + "%";
}
function poolTable() {
  return `<section class="panel inset">
    <div class="sectionhead"><h2>Pool breakdown</h2>${windowSelect()}</div>
    <div class="poolgrid columnhead"><span>Solana pool</span><span>Prior hour</span><span>Selected hour</span><span>Change</span><span>Historical percentile</span><span>Top 10%</span></div>
    ${current()
      .map(
        (
          p,
          k,
        ) => `<button class="poolgrid poolrow" data-poolinfo="${k}" aria-label="Inspect ${names[k]} volume, ${multiple(p.ratio)}, ${rankText(p[days], days)} rank">
      ${poolName(k)}
      <span class="priorvol muted" title="${exact(p.last)}">${money(p.last)}</span>
      <span class="thisvol" title="${exact(p.amount)}">${money(p.amount)}</span>
      <span class="mult ${p.ratio < 1 ? "less" : ""}">${multiple(p.ratio)}</span>
      <span class="measure"><span class="track"><i style="width:${rankText(p[days], days)}" class="${p[days].high ? "high" : ""}"></i></span><span class="percent">${rankText(p[days], days)}</span></span>
      <span class="flag ${p[days].high ? "yes" : ""}">${p[days].high ? "Yes" : "No"}${icon("right", 14)}</span>
    </button>`,
      )
      .join("")}
    <div class="caption"><span>The dashed line marks the 90th percentile. Select a pool to check the dollar threshold.</span>${btn("method", "How it works " + icon("info", 14), "quiet")}</div>
  </section>`;
}
function inspection() {
  const r = current(),
    [title, take] = headline(r),
    cases = events(sample(), days, 2),
    fromLow = cases.filter((x) => x.low);
  const quiet = fromLow.filter((x) => !x.count);
  const contrast = days === 7 ? 3 : 7;
  const a = describe(r, days).count,
    b = describe(r, contrast).count;
  const history = group === "latest",
    canReplay = !history && pos < sample().rows.length - 1;
  return `<section class="hero panel"><div>
    <div class="eyebrow">${history ? (pos === sample().rows.length - 1 ? "Latest completed hour" : "On-demand sample") : "Solana volume check"} &nbsp; / &nbsp; ${days}-day baseline</div>
    <h1>${title}<em>${take}</em></h1><p>${insight(r)}</p>
    <div class="actions">${btn("share", icon("share") + "Share chart", "box primary")}${btn("brief", icon("copy") + "Copy brief")}</div>
  </div>${histogram()}</section>
  ${poolTable()}
  <div class="split">
    <section class="thought panel deep"><span class="mono">Study the starting point</span><h2>${fromLow.length ? `${quiet.length} of ${fromLow.length} stayed below the cutoff.` : "Compare the other hours."}</h2>
    <p>${fromLow.length ? `In ${fromLow.length} hours all three pools doubled from the hour before and at least one started in its bottom 10%. In ${quiet.length} of those hours, no pool reached the top 10%.` : "There were no simultaneous doublings from a low base in this sample. Explore all the events."}</p>
    ${btn("explore", "Explore " + cases.length + " events " + icon("arrow"), "quiet")}</section>
    <section class="thought panel"><span class="mono">${canReplay ? "Forecast replay" : "Sensitivity check"}</span><h2>${canReplay ? "What happened an hour later?" : "Does the window change the story?"}</h2>
    <p>${canReplay ? "See what TimesFM and Chronos predicted from the last 168 hours. Reveal the actual volumes and compare each estimate to a simple baseline." : `Over ${days} days, ${a} of 3 cleared the cutoff. Over ${contrast} days, ${b} of 3 did. Change the window to see the ranks move.`}</p>
    ${canReplay ? btn("replay", icon("play", 15) + "Replay next hour", "quiet") : btn("flip", "Switch to " + contrast + " days " + icon("arrow"), "quiet")}</section>
  </div>`;
}
function summaryOf(s) {
  const matched = events(s, days, factor),
    base = matched.filter((x) => x.low),
    others = matched.filter((x) => !x.low);
  return {
    matched,
    base,
    others,
    no: matched.filter((x) => !x.count).length,
    broad: matched.filter((x) => x.count === 3).length,
  };
}
function cohortLine(label, arr) {
  const count = arr.filter((x) => !x.count).length;
  return `<div class="cohort"><div class="sectionhead"><strong>${label}</strong><span class="percent">${count} / ${arr.length}</span></div><div class="track"><i style="width:${arr.length ? (count / arr.length) * 100 : 0}%"></i></div></div>`;
}
function archive() {
  const s = sample(),
    { matched, base, others, no, broad } = summaryOf(s);
  const other = group === "study" ? "check" : "study",
    comp = summaryOf(REPORT[other]);
  const rows = matched.filter(
    (x) =>
      chosenFilter === "all" ||
      (chosenFilter === "low" && x.low) ||
      (chosenFilter === "none" && !x.count) ||
      (chosenFilter === "broad" && x.count === 3),
  );
  const label = `${factor}×`,
    core = `${no} of ${matched.length}`;
  return `<section class="panel inset">
    <div class="sectionhead"><span class="eyebrow">${s.rows.length} comparable hours · SOL/USDC</span><div class="row">${windowSelect()}<span class="line"></span>${segment(
      "factor",
      [
        [2, "2×+"],
        [3, "3×+"],
        [5, "5×+"],
      ],
      factor,
    )}</div></div>
    <div class="comparison">
     <div><h1>${matched.length ? core + " jumps" : "No matching hours"}<em>${matched.length ? "missed the top 10%." : "Try a lower threshold."}</em></h1>
     <p>All three pools traded at least ${label} their previous volume in <strong>${matched.length} hours</strong>. ${no} times, none cleared its own ${days}-day cutoff. All three cleared it ${broad} times.</p>
     <p class="small">${dt(s.start)} – ${dt(s.end - HOUR)}, ${iso(s.end - HOUR).slice(0, 4)} UTC · Each hour counts separately.</p></div>
     <div class="chartpane"><h3>How often did all three miss?</h3><p class="small">Grouped by the previous hour’s volume</p>
     ${cohortLine("At least one pool in its bottom 10%", base)}${cohortLine("No pool in its bottom 10%", others)}
     <div class="chartmeta">${source}<span>${days}-day lookback</span></div></div></div>
     ${group === "latest" ? "" : `<div class="comparebar"><p>${other === "check" ? "In the earlier period" : "In the later period"}, <strong>${comp.base.filter((x) => !x.count).length} of ${comp.base.length}</strong> jumps from a low base left every pool below the cutoff. A low starting point does not rule out high volume.</p>${btn("other", "Compare period " + icon("arrow"), "quiet")}</div>`}
    </section>
    <section class="panel inset"><div class="sectionhead"><h2>Replay an event</h2>${btn("csv", icon("download", 16) + "Export table")}</div>
      <div class="sectionhead space">${segment(
        "filter",
        [
          ["all", "All · " + matched.length],
          ["low", "Low base · " + base.length],
          ["none", "None high · " + no],
          ["broad", "All high · " + broad],
        ],
        chosenFilter,
      )}<span class="small">Select any row to inspect that hour.</span></div>
      <div class="casegrid columnhead"><span>Hour · UTC</span>${names.map((n) => "<span>" + n + "</span>").join("")}<span>Low base</span><span>Top 10%</span></div>
      <div class="eventlist">${
        rows
          .slice()
          .reverse()
          .map(
            (
              x,
            ) => `<button data-index="${x.i}" class="casegrid event ${x.i === pos ? "chosen" : ""}">
       <span class="eventdate">${date(s.start + x.i * HOUR).replace(" UTC", "")}</span>
       ${s.rows[x.i].map((q, k) => `<span class="fig"><small>${names[k]}</small>${multiple(q.ratio)}</span>`).join("")}
       <span class="basecell">${x.low ? "Low base" : "—"}</span>
       <span class="endgroup"><span class="count c${x.count}">${x.count} / 3</span>${icon("right", 14)}</span>
      </button>`,
          )
          .join("") ||
        '<p class="space">No matching hours in this sample. Try another filter or period.</p>'
      }</div>
    </section>`;
}

function lab() {
  const rows = sample().rows,
    scores = assessment(rows, pool);
  const selected = rows[pos],
    total = describe(selected, days).total;
  const estimate = PP.sum(selected.map((x) => x[model][1]));
  const base = scores.find((s) => s.key === "last");
  const m = scores.find((s) => s.key === model);
  const difference = 100 * (1 - m.wape / base.wape);
  const inside = selected.filter(
    (x) => x.amount >= x[model][0] && x.amount <= x[model][2],
  ).length;
  return `<section class="panel inset">
    <div class="sectionhead"><span class="eyebrow">Historical replay · one hour ahead</span>${segment(
      "model",
      [
        ["tfm", "TimesFM 2.5"],
        ["bolt", "Chronos-Bolt"],
      ],
      model,
      "dark",
    )}</div>
    <div class="comparison replay">
      <div><h1>${money(estimate)} forecast.<em>${shown ? money(total) + " traded." : "How close was it?"}</em></h1>
      <p>${shown ? `${inside} of 3 actuals fell inside the model’s 80% intervals. Combined volume was ${money(Math.abs(total - estimate))} ${total >= estimate ? "above" : "below"} the sum of the three medians.` : `${methods[model]} saw only the 168 hours before ${date(stamp())}. Add its three pool medians to get the forecast above.`}</p>
      <div class="actions">${btn("reveal", shown ? "Hide actuals" : icon("play", 15) + "Reveal actuals", "box primary")}${btn("inspector", "Inspect hour " + icon("arrow"))}</div></div>
      <div class="chartpane"><div class="charttitle">${date(stamp())}<span class="mono">USD</span></div>
      ${selected
        .map((r, k) => {
          const [lo, mid, hi] = r[model],
            max = Math.max(hi, shown ? r.amount : 0, 1) * 1.08;
          return `<div class="interval"><div class="sectionhead"><strong>${names[k]}</strong><span>${money(mid)} ${shown ? "<b> / " + money(r.amount) + "</b>" : ""}</span></div>
        <div class="ruler"><i style="left:${(100 * lo) / max}%;width:${(100 * (hi - lo)) / max}%"></i><b style="left:${(100 * mid) / max}%"></b>${shown ? `<small style="left:${(r.amount / max) * 100}%"></small>` : ""}</div>
        <div class="range">80% interval &nbsp; ${money(lo)} – ${money(hi)}</div></div>`;
        })
        .join("")}
      <div class="chartmeta"><div class="legend"><span><i class="key"></i>Median</span>${shown ? '<span><i class="key prior"></i>Actual</span>' : ""}</div>${source}</div></div></div>
    </section>
    <section class="panel inset">
      <div class="sectionhead"><h2>Accuracy across the period</h2>${segment("score", [[-1, "All pools"], ...names.map((name, k) => [k, name])], pool)}</div>
      <p class="space">${methods[model]} had <strong>${Math.abs(difference).toFixed(1)}% ${difference >= 0 ? "lower" : "higher"} weighted error</strong> than repeating the last value across ${m.n.toLocaleString("en-US")} forecasts. ${dt(sample().start)} – ${dt(sample().end - HOUR)}, 2026.</p>
      <div class="tablebox"><table><thead><tr><th>Forecast method</th><th>WAPE ↓</th><th>Mean absolute error</th><th>80% coverage</th><th>Mean width</th></tr></thead><tbody>
      ${scores.map((x) => `<tr class="${x.key === model ? "focusrow" : ""}"><td>${methods[x.key]}</td><td>${(100 * x.wape).toFixed(2)}%</td><td>${money(x.mae)}</td><td>${x.coverage != null ? pct(x.coverage) : "—"}</td><td>${x.width != null ? money(x.width) : "—"}</td></tr>`).join("")}
      </tbody></table></div>
      <div class="caption"><span>WAPE divides total absolute error by total observed volume. Larger pools carry more weight. Coverage counts actuals within the predicted range.</span>${btn("method", "Model notes " + icon("info", 14), "quiet")}</div>
    </section>
    <div class="split"><section class="panel thought deep"><span class="mono">Stress test</span><h2>Where did the model miss?</h2><p>Find the largest absolute error in this period for the selected model and pool selection. Spikes can defeat an otherwise useful forecast.</p>${btn("miss", "Show largest miss " + icon("arrow"), "quiet")}</section>
    <section class="panel thought"><span class="mono">Compare periods</span><h2>Try the other month.</h2><p>Both models use frozen weights with the same history length. The earlier month gives a separate historical check on the same three pools.</p>${btn("other", "Switch period " + icon("arrow"), "quiet")}</section></div>`;
}
function detail(k) {
  const p = current()[k];
  modal(
    names[k] + " · SOL/USDC",
    `<p>${date(stamp())} · ${iso(stamp()).slice(0, 4)}</p>
    <div class="ledger">${[
      ["Previous hour", exact(p.last)],
      ["Selected hour", exact(p.amount)],
      ["Volume multiple", multiple(p.ratio)],
      ...[3, 7].flatMap((d) => [
        [d + "-day P90", exact(p[d].p90)],
        [d + "-day rank", p[d].rank + " of " + 24 * d + " hours lower"],
      ]),
    ]
      .map(
        ([label, num]) =>
          `<div class="sectionhead"><span>${label}</span><b>${num}</b></div>`,
      )
      .join("")}</div>
    <p>${p[days].low ? "The starting hour was in the bottom 10% of its own history." : "The starting hour was at or above the lower cutoff."} Its volume exceeded ${p[days].baseRank} of the ${days * 24} hours immediately before it.</p>
    <div class="address">${REPORT.pools[names[k]]}</div>
    <div class="sectionhead"><a href="${poolLink(k)}" target="_blank" rel="noopener">Pool on GeckoTerminal ↗</a><a href="https://solscan.io/account/${REPORT.pools[names[k]]}" target="_blank" rel="noopener">Solscan ↗</a></div>${credit()}`,
  );
}
function credit() {
  return `<div class="caption">${source} · Solana</div>`;
}
function method() {
  modal(
    "How Poolproof works",
    `<h3>One pair, three pools</h3>
  <p>We compare hourly swap volume in USD across three SOL/USDC pools on Solana. This is a fixed sample selected for activity and history. Routed swaps can touch multiple pools. Their sum measures pool turnover, never net money entering Solana.</p>
  ${names.map((n, k) => `<a class="pooladdress" href="${poolLink(k)}" target="_blank" rel="noopener"><b>${n}${k === 1 ? " CLMM" : ""} ↗</b><span class="address">${REPORT.pools[n]}</span></a>`).join("")}
  <h3>High compared with what?</h3>
  <p>Change divides this hour’s volume by the previous hour. A zero starting value has no ratio. A pool enters the top 10% when it strictly exceeds the nearest-rank 90th percentile of its own previous 72 or 168 hours. The rank shows the share of those hours strictly below the selected volume. We calculate with unrounded inputs.</p>
  <p>A low base means at least one pool’s previous hour was below its 10th percentile over the window ending just before that previous hour. The window slides separately for each comparison. A low base can coexist with a genuinely busy hour.</p>
  <h3>Two time periods</h3>
  <p>The main sample spans Nov 14 to Dec 14, 2026. The earlier sample spans Oct 15 to Nov 14. Both start at 22:00 UTC and stop before 22:00 UTC on the last date. The first week plus one lead-in hour provides context. That leaves 552 measured hours per period. Adjacent events may be related. We explored the low-base question in the later sample before checking it in the earlier one.</p>
  <h3>Historical forecasts</h3>
  <p>We run <a href="https://huggingface.co/google/timesfm-2.5-200m-pytorch" target="_blank" rel="noopener">TimesFM 2.5</a> and <a href="https://huggingface.co/amazon/chronos-bolt-tiny" target="_blank" rel="noopener">Chronos-Bolt Tiny</a> with frozen weights on the preceding 168 hourly values for each pool. We compare median predictions to three baselines. The middle 80% spans the 10th to 90th predicted percentiles. The pooled point estimate sums three medians. Intervals are evaluated separately for each pool.</p>
  <p>The forecast tab replays stored results. They were computed retrospectively. Each target was hidden from the models. No claim of live predictive performance or trading advice is implied.</p>
  <h3>Data &amp; freshness</h3>
  <p>${source} via <a href="https://docs.coingecko.com/docs/keyless-public-api" target="_blank" rel="noopener">GeckoTerminal’s keyless onchain API</a>. “Check latest hour” makes three requests, verifies the two token addresses and aligns closed hourly bars. Snapshots from that request stay in this tab. The forecast lab uses only the two archived periods.</p>
  <div class="actions"><a class="box primary" target="_blank" rel="noopener" href="${repo}">Reproduce the study ↗</a><a class="box" target="_blank" rel="noopener" href="https://docs.coingecko.com/demo/reference/pool-ohlcv-contract-address">API docs ↗</a></div>`,
  );
}
function pick() {
  const s = sample();
  modal(
    "Choose an hour",
    `<p>All timestamps mark the start of an hour in UTC.</p>
    <form id="chooser" class="actions"><input type="datetime-local" step="3600" aria-label="UTC hour" required min="${iso(s.start).slice(0, 16)}" max="${iso(s.end - 3600).slice(0, 16)}" value="${iso(stamp()).slice(0, 16)}"><button class="box primary">Open hour</button></form>
    <p class="small">Available from ${date(s.start)} to ${date(s.end - 3600)}, ${iso(s.end - HOUR).slice(0, 4)}.</p>
    <h3>Featured hours · Nov–Dec study</h3>${[
      ["12-10T13", "A sixfold rebound"],
      ["12-09T19", "A jump from a low base"],
      ["12-08T14", "How the window matters"],
    ]
      .map(
        ([key, label]) =>
          `<button class="example" data-example="${key}"><span>${label}</span><span class="small">${date(inputDate(key))} ↗</span></button>`,
      )
      .join("")}${credit()}`,
  );
  $("#chooser").onsubmit = (e) => {
    e.preventDefault();
    const val = e.target.elements[0].value;
    const t = Date.parse(val + "Z") / 1000;
    if (!Number.isInteger(t / 3600) || t < s.start || t >= s.end) return;
    go(indexAt(s, t));
  };
}

function download(url, name) {
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
}
function exportCSV() {
  const csv = [
    [
      "UTC",
      "Orca_x",
      "Raydium_x",
      "Meteora_x",
      "any_prior_below_P10",
      "pools_above_P90",
      "days",
      "minimum_multiple",
      "source",
    ],
  ];
  for (const x of allEvents()) {
    if (
      (chosenFilter === "low" && !x.low) ||
      (chosenFilter === "none" && x.count) ||
      (chosenFilter === "broad" && x.count !== 3)
    )
      continue;
    csv.push([
      iso(sample().start + x.i * HOUR),
      ...sample().rows[x.i].map((p) => p.ratio.toFixed(6)),
      x.low,
      x.count,
      days,
      factor,
      "Data by CoinGecko API via GeckoTerminal / SOL-USDC / https://www.coingecko.com/en/api",
    ]);
  }
  const url = URL.createObjectURL(
    new Blob([csv.map((a) => a.join(",")).join("\r\n")], { type: "text/csv" }),
  );
  download(url, "poolproof-" + group + "-" + days + "d.csv");
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
function copyText(content) {
  navigator.clipboard
    ?.writeText(content)
    .then(() => toast("Copied to clipboard"))
    .catch(() => manualCopy(content));
  if (!navigator.clipboard) manualCopy(content);
}
function manualCopy(content) {
  modal(
    "Copy this text",
    '<textarea readonly rows="7" aria-label="Brief"></textarea>',
  );
  $("textarea").value = content;
  $("textarea").select();
}
async function share() {
  await document.fonts.ready;
  const r = current(),
    [headline1, headline2] = headline(r),
    x = describe(r, days);
  const c = document.createElement("canvas");
  c.width = 1440;
  c.height = 810;
  const g = c.getContext("2d");
  function rect(color, a, b, w, h) {
    g.fillStyle = color;
    g.fillRect(a, b, w, h);
  }
  function txt(label, a, b, font, color = "#173934", max = 1300) {
    g.font = font;
    g.fillStyle = color;
    g.fillText(label, a, b, max);
  }
  const green = "#096552",
    muted = "#526a65",
    mono = "500 21px Plex";
  rect("#f6f8f3", 0, 0, 1440, 810);
  rect(green, 0, 0, 1440, 96);
  g.drawImage($(".wordmark img"), 61, 20, 55, 55);
  txt("Poolproof", 128, 62, "800 38px Manrope", "#fff");
  txt(
    `SOL / USDC     •     ${date(stamp()).toUpperCase()}     •     ${iso(stamp()).slice(0, 4)}`,
    694,
    58,
    mono,
    "#ddffb6",
    672,
  );
  txt(headline1, 70, 212, "500 89px Newsreader");
  txt(headline2, 70, 307, "italic 500 89px Newsreader", green);
  txt(
    `Hourly volume on Solana   /   ${money(x.previous)} → ${money(x.total)}   /   Each pool vs its prior ${days} days`,
    72,
    365,
    "600 28px Manrope",
    muted,
  );
  for (const [i, label] of [
    "POOL",
    "PREVIOUS",
    "SELECTED",
    "CHANGE",
    "HISTORICAL PERCENTILE",
  ].entries())
    txt(label, [72, 312, 520, 725, 930][i], 445, mono, muted);
  r.forEach((p, k) => {
    const y = 508 + k * 78;
    rect("#d0dcd6", 72, y - 44, 1290, 2);
    const t = "700 30px Manrope";
    txt(names[k], 72, y, t);
    txt(money(p.last), 312, y, t, muted);
    txt(money(p.amount), 520, y, t);
    txt(multiple(p.ratio), 725, y, "500 30px Plex", green);
    rect("#dae5df", 930, y - 21, 302, 16);
    rect("#fcd4ba", 1202, y - 21, 30, 16);
    rect(green, 930, y - 21, (302 * p[days].rank) / (days * 24), 16);
    rect("#ca5127", 1202, y - 27, 3, 28);
    txt(rankText(p[days], days), 1252, y - 3, "500 26px Plex");
  });
  rect("#d0dcd6", 72, 709, 1290, 2);
  txt(
    "Data by CoinGecko API  /  GeckoTerminal  •  3 pools · coingecko.com/en/api",
    72,
    767,
    "600 23px Manrope",
    muted,
    847,
  );
  txt("quantumdotsss.github.io/poolproof", 952, 767, "500 20px Plex", green);
  modal(
    "Share this check",
    `<img class="sharepic" alt="Volume multiples and percentile ranks for three SOL/USDC pools"><div class="actions">${btn("png", icon("download") + "Download PNG", "box primary")}${btn("brief", icon("copy") + "Copy brief")}${group !== "latest" ? btn("copylink", icon("link") + "Copy link") : ""}</div>${credit()}`,
    true,
  );
  $(".sharepic").src = c.toDataURL("image/png");
}
function hash(view = page) {
  if (group === "latest") return "#inspect";
  return (
    "#" +
    view +
    "?" +
    new URLSearchParams({
      hour: stamp(),
      period: group,
      days,
      factor,
      model,
      pool,
      filter: chosenFilter,
    }).toString()
  );
}
const permalink = (view) => (group === "latest" ? host : host + hash(view));
function fromURL() {
  const [view, query] = location.hash.slice(1).split("?");
  page = ["archive", "lab"].includes(view) ? view : "inspect";
  const p = new URLSearchParams(query);
  group = p.get("period") === "check" ? "check" : "study";
  days = p.get("days") === "3" ? 3 : 7;
  factor = [3, 5].includes(+p.get("factor")) ? +p.get("factor") : 2;
  model = p.get("model") === "bolt" ? "bolt" : "tfm";
  pool =
    p.has("pool") && [0, 1, 2].includes(+p.get("pool")) ? +p.get("pool") : -1;
  chosenFilter = ["none", "low", "broad"].includes(p.get("filter"))
    ? p.get("filter")
    : "all";
  const i = indexAt(sample(), Number(p.get("hour")));
  pos =
    Number.isInteger(i) && sample().rows[i]
      ? i
      : group === "study"
        ? indexAt(sample(), opening)
        : sample().rows.length - 1;
  shown = false;
  render(true);
}
function render(top = false) {
  if ($("#modal").open) $("#modal").close();
  if (page === "lab" && group === "latest") {
    group = "study";
    pos = indexAt(sample(), opening);
    toast("Forecasts use the archived study. Showing Dec 10.");
  }
  $$("nav button").forEach((b) => {
    b.classList.toggle("active", b.dataset.page === page);
    if (b.dataset.page === page) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });
  $("#controls").innerHTML = controls();
  $("#main").innerHTML =
    page === "archive" ? archive() : page === "lab" ? lab() : inspection();
  $("#period").onchange = (e) => period(e.target.value);
  const subject = `Feedback · ${page} · ${date(stamp())}`;
  $("#feedback").href =
    repo +
    "/issues/new?title=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(
      `View: ${permalink(page)}\nWindow: ${days} days. Selected hour: ${iso(stamp())}\n\nWhat did you read from the chart?\n\nWhat was unclear or incorrect?\n\nWhat should change?\n`,
    );
  if (location.protocol !== "file:") history.replaceState(null, "", hash());
  if (top) window.scrollTo(0, 0);
  const tip = $(".tooltip");
  if (tip)
    $$("[data-tooltip]").forEach((b, j) => {
      const show = () => {
        tip.hidden = false;
        tip.style.left =
          Math.min(82, Math.max(18, 10 + ((j + 0.5) * 90) / 24)) + "%";
        tip.innerHTML = b.dataset.tooltip.split("|").join("<br>");
      };
      b.onpointerenter = b.onfocus = show;
      b.onpointerleave = b.onblur = () => (tip.hidden = true);
    });
}
function go(i, view = page) {
  if (!Number.isInteger(i) || i < 0 || i >= sample().rows.length) {
    toast("This hour is outside the analysis period.");
    return;
  }
  pos = i;
  page = view;
  shown = false;
  render(true);
}
function period(name) {
  group = name;
  chosenFilter = "all";
  const cases = allEvents();
  go(
    group === "study"
      ? indexAt(sample(), opening)
      : (cases.at(-1)?.i ?? sample().rows.length - 1),
  );
}
async function fresh() {
  if (busy) return;
  const end = Math.floor(Date.now() / 3600000) * 3600;
  if (live?.end === end) {
    group = "latest";
    go(live.rows.length - 1, "inspect");
    toast("Using this hour’s cached check.");
    return;
  }
  if (Date.now() - lastFetch < 65000) {
    toast("Please wait a minute before another request.");
    return;
  }
  busy = true;
  lastFetch = Date.now();
  const b = $('[data-do="fresh"]');
  b.disabled = true;
  b.innerHTML = icon("refresh", 15) + " Checking pools…";
  b.setAttribute("aria-label", "Checking pools");
  const controller = new AbortController(),
    timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const series = await Promise.all(
      Object.values(REPORT.pools).map(async (addr) => {
        const url = `https://api.geckoterminal.com/api/v2/networks/solana/pools/${addr}/ohlcv/hour?aggregate=1&limit=721&currency=usd&include_empty_intervals=true&before_timestamp=${end - 1}`;
        const response = await fetch(url, {
          signal: controller.signal,
          credentials: "omit",
        });
        if (!response.ok) throw Error("API " + response.status);
        return PP.bars(await response.json(), end, 721, REPORT.mints);
      }),
    );
    live = PP.build(series, end);
    group = "latest";
    chosenFilter = "all";
    busy = false;
    go(live.rows.length - 1, "inspect");
    toast("Verified three pools through " + date(stamp()));
  } catch (err) {
    busy = false;
    render();
    toast(
      "Could not verify all three pools. Your previous view is unchanged. Try again in a minute. " +
        err.message,
      true,
    );
  } finally {
    clearTimeout(timeout);
  }
}
document.addEventListener("click", (e) => {
  const elem = e.target.closest("button");
  if (!elem || elem.disabled) return;
  const d = elem.dataset;
  if (d.page) {
    go(pos, d.page);
    return;
  }
  if (d.days) {
    days = +d.days;
    render();
    return;
  }
  if (d.model) {
    model = d.model;
    render();
    return;
  }
  if (d.score) {
    pool = +d.score;
    render();
    return;
  }
  if (d.factor) {
    factor = +d.factor;
    chosenFilter = "all";
    render();
    return;
  }
  if (d.filter) {
    chosenFilter = d.filter;
    render();
    return;
  }
  if (d.index) {
    go(+d.index, "inspect");
    return;
  }
  if (d.poolinfo) {
    detail(+d.poolinfo);
    return;
  }
  if (d.example) {
    group = "study";
    go(indexAt(sample(), inputDate(d.example)));
    return;
  }
  if (d.offset) {
    go(pos + Number(d.offset));
    return;
  }
  switch (d.do) {
    case "share":
      share();
      break;
    case "png":
      download(
        $(".sharepic").src,
        "poolproof-" + iso(stamp()).slice(0, 13) + "Z-" + days + "d.png",
      );
      break;
    case "copylink":
      copyText(permalink(page));
      break;
    case "brief":
      copyText(brief());
      break;
    case "reset":
      period("study");
      break;
    case "close":
      $("#modal").close();
      break;
    case "method":
      method();
      break;
    case "fresh":
      fresh();
      break;
    case "csv":
      exportCSV();
      break;
    case "next":
      go(pos + 1);
      break;
    case "prev":
      go(pos - 1);
      break;
    case "inspector":
      go(pos, "inspect");
      break;
    case "explore":
      factor = 2;
      chosenFilter = "all";
      go(pos, "archive");
      break;
    case "pick":
      pick();
      break;
    case "reveal":
      shown = !shown;
      render();
      break;
    case "flip":
      days = days === 7 ? 3 : 7;
      render();
      break;
    case "replay":
      go(pos + 1, "lab");
      break;
    case "other":
      period(group === "study" ? "check" : "study");
      break;
    case "miss": {
      const errors = sample().rows.map((r) =>
        PP.sum(
          r.map((z, k) =>
            pool === -1 || pool === k ? Math.abs(z.amount - z[model][1]) : 0,
          ),
        ),
      );
      pos = errors.indexOf(Math.max(...errors));
      shown = true;
      render(true);
      toast(
        "Largest absolute miss · " +
          (names[pool] || "sum across pools") +
          " · " +
          date(stamp()),
      );
      break;
    }
  }
});
$("#modal").addEventListener("close", () => {
  const status = $("#status");
  if ($("#modal").contains(status)) {
    status.className = "";
    document.body.append(status);
  }
});
$("#modal").addEventListener("click", (e) => {
  if (e.target !== $("#modal")) return;
  const r = e.target.getBoundingClientRect();
  if (
    e.clientX < r.left ||
    e.clientX > r.right ||
    e.clientY < r.top ||
    e.clientY > r.bottom
  )
    e.target.close();
});
window.addEventListener("hashchange", fromURL);
fromURL();

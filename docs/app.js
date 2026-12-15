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
  `<div class="row"><span class="small">Lookback</span>${segment(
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
let chartHours = 72;

function controls() {
  const isLive = group === "latest";
  const isArchive = page === "archive";
  return `<div class="instrument"><span class="pair">${assetIcons}SOL<span class="slash">/</span>USDC</span><span class="venue">Solana</span></div>
   <div class="dategroup">
    <label class="studyperiod"><span>Sample</span>
    <select class="period" id="period" aria-label="Data period">
      <option value="study" ${group === "study" ? "selected" : ""}>Nov 14 – Dec 14, 2026</option>
      <option value="check" ${group === "check" ? "selected" : ""}>Oct 15 – Nov 14, 2026</option>
      ${isLive ? '<option value="latest" selected>Latest sample</option>' : ""}
    </select>${icon("down", 13)}</label>
    ${
      isArchive
        ? ""
        : `<div class="datebox">
      <button class="move" data-do="prev" aria-label="Previous hour" ${pos < 1 ? "disabled" : ""}>${icon("left", 15)}</button>
      ${btn("pick", icon("calendar", 15) + date(stamp()) + icon("down", 13), "pick")}
      <button class="move" data-do="next" aria-label="Next hour" ${pos === sample().rows.length - 1 ? "disabled" : ""}>${icon("right", 15)}</button>
    </div>`
    }
   </div>
   <div class="refreshline">${isLive ? btn("reset", "Back to study", "quiet") : ""}
    <button class="box flat" data-do="fresh" aria-label="Check latest hour" title="Check latest hour" ${busy ? "disabled" : ""}>${icon("refresh", 15)} <span>${busy ? "Checking pools…" : "Check latest hour"}</span></button>
   </div>`;
}
const numberWords = [
  "Zero",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
];
function volumeMultiple(x) {
  return x.previous > 0 ? multiple(x.total / x.previous) : "N/A";
}
function headline(row, d = days) {
  const x = describe(row, d);
  const n = Math.floor(x.min);
  const lowN = row.filter((p) => p[d].low).length;
  const ending = lowN === 3 ? "from a quiet hour" : x.count===0?"below the top decile":"across three pools";
  if (n >= 2)
    return [
      n < 11
        ? `${n === 8 ? "An" : "A"} ${numberWords[n].toLowerCase()}fold ${lowN === 3 ? "rebound" : "jump"}`
        : `${n}× the prior volume`,
      ending,
    ];
  const delta = x.previous > 0 ? 100 * (x.total / x.previous - 1) : 0;
  const first =
    Math.abs(delta) < 0.05
      ? "Volume holds steady"
      : `Volume ${delta > 0 ? "rises" : "falls"} ${Math.abs(delta).toFixed(1)}%`;
  return [
    x.previous > 0 ? first : "An hour in focus",
    [
      "below the top decile",
      "with one pool elevated",
      "with two pools elevated",
      "in a busy hour",
    ][x.count],
  ];
}
function insight(row, d = days) {
  const x = describe(row, d),
    low = row.filter((p) => p[d].low);
  const high = ["No pool", "One pool", "Two pools", "All three pools"][x.count];
  const highText = `${high} reached the top 10% of ${x.count < 2 ? "its" : "their"} own ${d}-day history.`;
  const a =
    x.min >= 2
      ? `All three SOL/USDC pools traded at least ${Math.floor(x.min)}× their previous hourly volume.`
      : `Combined volume moved from ${money(x.previous)} to ${money(x.total)} in one hour.`;
  if (low.length === 3 && x.min >= 2) {
    const end = ["None", "One", "Two", "All three"][x.count];
    return `All three pools started in their bottom 10%. Each traded at least ${Math.floor(x.min)}× as much one hour later. <strong>${end} reached the top 10%</strong> over the past ${d===7?"week":"three days"}.`;
  }
  return `${a} ${highText}`;
}
function brief() {
  const t = stamp(),
    r = current(),
    x = describe(r, days);
  return `SOL/USDC on Solana · ${dt(t)}, ${iso(t).slice(0, 4)} · ${clock(t)} UTC\n${names.map((n, k) => n + " " + multiple(r[k].ratio)).join(" · ")} vs. the previous hour. Turnover across three pools moved from ${money(x.previous)} to ${money(x.total)}. ${x.count} of 3 pools exceeded their own ${days}-day 90th percentile. Routed swaps can touch several pools.\nData by CoinGecko API · https://www.coingecko.com/en/api\n${group === "latest" ? "On-demand check" : "Replay"} · ${permalink("inspect")}`;
}
function historySeries(s, n, k = -1) {
  const count = Math.min(n, s.lead[0].length + pos + 1);
  return Array.from({ length: count }, (_, i) => {
    const j = pos - count + 1 + i;
    const vs =
      j < 0
        ? s.lead.map((v) => v[v.length + j])
        : s.rows[j].map((r) => r.amount);
    return { v: k < 0 ? PP.sum(vs) : vs[k], t: s.start + j * HOUR, j };
  });
}
function pathFor(series, X, Y) {
  return series
    .map(
      ({ v }, i) => (i ? "L" : "M") + X(i).toFixed(2) + " " + Y(v).toFixed(2),
    )
    .join(" ");
}
function sparkline(k) {
  const series = historySeries(sample(), 24, k);
  const top = Math.max(1, ...series.map((x) => x.v));
  const y = (v) => 27 - (23 * v) / top;
  const line = pathFor(series, (i) => (i * 94) / 23, y);
  return `<svg class="spark" viewBox="0 0 100 31" width="100" height="31" aria-hidden="true">
  <path d="${line}V29H0Z" fill="#e5eef7"/>
  <path d="${line}" stroke="#376995" stroke-width="1.55" stroke-linejoin="round" fill="none"/>
  <circle cx="94" cy="${y(series.at(-1).v)}" fill="#173f69" r="2.6"/></svg>`;
}
function chartWindow() {
  const available = pos + 1 + sample().lead[0].length;
  return [168, 72, 24].find((n) => available >= n && chartHours >= n) || 24;
}
function histogram() {
  const n = chartWindow();
  return `<figure class="chartpane series">
   <div class="charttitle"><h3>Combined hourly volume</h3>
    <div class="segment timeframes" aria-label="Chart history">${[
      [24, "24H"],
      [72, "3D"],
      [168, "7D"],
    ]
      .map(
        ([val, label]) =>
          `<button data-horizon="${val}" aria-label="Show ${val} hours" class="${n === val ? "active" : ""}" aria-pressed="${n === val}" ${pos + 1 + sample().lead[0].length < val ? 'disabled title="Insufficient history"' : ""}>${label}</button>`,
      )
      .join("")}</div>
   </div>
   <div class="plot" id="seriesPlot"></div>
   <figcaption class="chartmeta"><span>USD · UTC</span><span class="legend"><span><i class="key prior"></i>Previous</span><span><i class="key current"></i>Selected</span></span><span>${source}</span></figcaption>
 </figure>`;
}
function niceStep(v) {
  const scale = Math.pow(10, Math.floor(Math.log10(Math.max(1, v))));
  return (
    ([1, 1.5, 2, 2.5, 3, 4, 5, 6, 7.5, 8, 10].find((z) => z >= v / scale) ||
      10) * scale
  );
}
let observer;
function drawSeries() {
  const node = $("#seriesPlot");
  if (!node) return;
  const s = sample(),
    n = chartWindow(),
    series = historySeries(s, n),
    last = series[n - 1];
  const W = Math.floor(node.clientWidth),
    H = node.clientHeight;
  if (!W || !H) return;
  const small = W < 450,
    left = small ? 38 : 48,
    right = W - (small ? 44 : 57),
    bottom = H - 28,
    top = 20;
  const high = Math.max(...series.map((x) => x.v)),
    step = niceStep((high * 1.03) / 4);
  const X = (i) => left + ((right - left) * i) / (n - 1);
  const Y = (v) => bottom - ((bottom - top) * v) / (step * 4);
  const line = pathFor(series, X, Y);
  const grid = [0, 1, 2, 3, 4]
    .map((i) => {
      const y = Y(step * i);
      return `<path d="M${left} ${y}H${right}" stroke="${i ? "#dce3eb" : "#abbacc"}" stroke-width="1"/>
   <text x="${left - 9}" y="${y + 4}" text-anchor="end">${i ? "$" + +((step * i) / 1e6).toFixed(2) + "M" : "$0"}</text>`;
    })
    .join("");
  const marks = [0, n / 4, n / 2, (3 * n) / 4, n - 1]
    .map((i, j) => {
      if (small && j % 2 === 1) return "";
      const d = series[i].t;
      return `<text x="${X(i)}" y="${H - 6}" text-anchor="middle">${n === 24 ? clock(d) : n === 168 ? dt(d) : dt(d) + " · " + clock(d)}</text>`;
    })
    .join("");
  const valY = Y(last.v),
    col = "#163f71",
    gold = "#a57228";
  const bubbleW = small ? 67 : 79,
    bubbleCenter = Math.min(W - bubbleW / 2 - 1, right + 6);
  const upper = valY > top + 27;
  const labelY = upper ? valY - 32 : valY + 10;
  const previous = series[n - 2];
  node.innerHTML = `<svg width="100%" height="100%" viewBox="0 0 ${W} ${H}" role="img" aria-label="${n} hours of USD pool volume, ending at ${exact(last.v)}">
  <defs><linearGradient id="volumeFill" x1="0" x2="0" y1="0" y2="1" gradientUnits="objectBoundingBox"><stop offset="0%" stop-color="#4384c2" stop-opacity=".27"/><stop offset="100%" stop-color="#7eabdc" stop-opacity=".04"/></linearGradient></defs>
  <g class="ticks">${grid}${marks}</g>
  <path d="${line}V${bottom}H${left}Z" fill="url(#volumeFill)"/>
  <path d="${line}" fill="none" stroke="#215787" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M${right} ${bottom}V${valY}" stroke="#365a86" stroke-dasharray="3 3"/>
  <circle cx="${X(n - 2)}" cy="${Y(previous.v)}" r="3.8" fill="${gold}" stroke="#fff" stroke-width="1.4"/>
  <circle cx="${right}" cy="${valY}" r="4.8" fill="${col}" stroke="#fff" stroke-width="1.7"/>
  <rect x="${bubbleCenter - bubbleW / 2}" y="${labelY}" width="${bubbleW}" height="23" rx="2" fill="${col}"/>
  <text x="${bubbleCenter}" y="${labelY + 15.8}" font-size="${small ? 11 : 12}" font-weight="620" text-anchor="middle" fill="white">${money(last.v)}</text>
  <g class="crosshair" visibility="hidden"><path d="M0 ${top}V${bottom}" stroke="#647994" stroke-dasharray="3 3"/><circle r="5" fill="#e3b975" stroke="#0e2d53" stroke-width="2"/></g></svg>
  <div class="hoverhit" style="left:${left}px;right:${W - right}px;bottom:28px;top:12px" role="slider" tabindex="0" aria-label="Hourly volume. Use arrow keys to explore and Enter to open." aria-valuemin="1" aria-valuemax="${n}" aria-valuenow="${n}" aria-valuetext="${date(last.t)}, ${exact(last.v)}"></div>
  <div class="tooltip" hidden></div>`;
  const target = node.querySelector(".hoverhit"),
    tip = node.querySelector(".tooltip"),
    cross = node.querySelector(".crosshair");
  let ix = n - 1;
  function show(i) {
    ix = Math.min(n - 1, Math.max(0, i));
    const p = series[ix];
    const x = X(ix),
      y = Y(p.v);
    cross.setAttribute("visibility", "visible");
    cross.setAttribute("transform", `translate(${x} 0)`);
    cross.querySelector("circle").setAttribute("cy", y);
    target.setAttribute("aria-valuenow", ix + 1);
    target.setAttribute("aria-valuetext", date(p.t) + ", " + exact(p.v));
    tip.hidden = false;
    tip.innerHTML = `<span>${date(p.t)}</span><strong>${exact(p.v)}</strong><span>${p.j < 0 ? "Reference hour" : p.j === pos ? "Selected hour" : "Open hour ↗"}</span>`;
    tip.style.left = Math.min(W - 94, Math.max(94, x)) + "px";
    tip.style.top = (y < 115 ? y + 13 : y - 97) + "px";
  }
  function clear() {
    cross.setAttribute("visibility", "hidden");
    tip.hidden = true;
  }
  const at = (e) =>
    Math.round(
      ((e.clientX - target.getBoundingClientRect().left) / (right - left)) *
        (n - 1),
    );
  const open = () => {
    if (series[ix].j >= 0) go(series[ix].j);
    else toast("That hour is part of the reference window.");
  };
  target.onpointermove = (e) => show(at(e));
  target.onpointerleave = clear;
  target.onclick = (e) => {
    show(at(e));
    open();
  };
  target.onfocus = () => show(ix);
  target.onblur = clear;
  target.onkeydown = (e) => {
    const jump = {
      ArrowLeft: ix - 1,
      ArrowRight: ix + 1,
      ArrowDown: ix - 1,
      ArrowUp: ix + 1,
      Home: 0,
      End: n - 1,
    };
    if (e.key in jump) {
      e.preventDefault();
      show(jump[e.key]);
    }
    if (e.key === "Enter") open();
    if (e.key === "Escape") clear();
  };
}
function rankText(entry, d) {
  return ((entry.rank * 100) / (24 * d)).toFixed(1) + "%";
}
function poolTable() {
  return `<section class="pooldata">
  <div class="sectionhead"><h2>Pool comparison</h2>${windowSelect()}</div>
  <div class="poolgrid columnhead">
  <span>Solana pool</span><span class="sparkcol">Last 24h</span><span>Prior hour</span><span>Selected hour</span>
  <span>Multiple</span><span>${days}-day P90</span><span class="measurehead">Percentile rank</span><span>Top 10%</span><span></span></div>
  ${current()
    .map(
      (
        p,
        k,
      ) => `<button class="poolgrid poolrow" data-poolinfo="${k}" aria-label="Inspect ${names[k]} volume, ${multiple(p.ratio)}, ${rankText(p[days], days)} rank">
    ${poolName(k)}${sparkline(k)}
    <span class="priorvol muted" title="${exact(p.last)}">${money(p.last)}</span>
    <span class="thisvol" title="${exact(p.amount)}">${money(p.amount)}</span>
    <span class="mult">${multiple(p.ratio)}</span>
    <span class="cutoff" title="${exact(p[days].p90)}">${money(p[days].p90)}</span>
    <span class="measure"><span class="track"><i style="width:${rankText(p[days], days)}" class="${p[days].high ? "high" : ""}"></i></span><span class="percent">${rankText(p[days], days)}</span></span>
    <span class="flag ${p[days].high ? "yes" : ""}">${p[days].high ? "Yes" : "No"}</span>
    ${icon("right", 15)}
  </button>`,
    )
    .join("")}
  <div class="caption"><span><i class="threshold"></i>P90 marks the 90th percentile of each pool’s prior ${days * 24} hours. Select a pool for details.</span>${btn("method", icon("info", 15) + "Methodology", "quiet")}</div></section>`;
}
function metric(name, value, note = "") {
  return `<div><dt>${name}</dt><dd>${value}</dd>${note ? `<small>${note}</small>` : ""}</div>`;
}
function inspection() {
  const r = current(),
    [title, take] = headline(r),
    x = describe(r, days);
  const cases = events(sample(), days, 2),
    fromLow = cases.filter((e) => e.low),
    quiet = fromLow.filter((e) => !e.count);
  const history = group === "latest",
    contrast = days === 7 ? 3 : 7;
  const b = describe(r, contrast).count;
  const label = history
    ? pos === sample().rows.length - 1
      ? "Latest complete hour"
      : "On-demand sample"
    : "Market brief";
  const prior = stamp() - HOUR;
  return `<section class="hero">
  <div class="lead">
    <div class="eyebrow">${label}<span>${dt(stamp())}, ${iso(stamp()).slice(0, 4)}</span></div>
    <h1>${title}<em>${take}</em></h1>
    <p>${insight(r)}</p>
    <div class="actions">${btn("share", icon("share", 16) + "Share chart", "box primary")}${btn("brief", icon("copy", 16) + "Copy brief")}</div>
  </div>
  ${histogram()}
 </section>
 <dl class="metrics">
  ${metric("Prior volume", money(x.previous), clock(prior) + " UTC")}
  ${metric("Selected volume", money(x.total), clock(stamp()) + " UTC")}
  ${metric("Volume multiple", volumeMultiple(x), "Hour over hour")}
  ${metric("Pools above P90", x.count + "<span> / 3</span>", days + "-day lookback")}
 </dl>
 ${poolTable()}
 <div class="split">
  <section class="thought">
    <span class="mono">Event archive</span><h2>${fromLow.length ? `${quiet.length} of ${fromLow.length} jumps stayed below P90` : "Explore other jumps"}</h2>
    <p>${fromLow.length ? `In ${fromLow.length} hours, all three pools at least doubled and one or more started in the bottom 10%. In ${quiet.length} of those hours, none crossed its own ${days}-day threshold.` : "Try a different threshold or sample to see how often fast growth coincided with high turnover."}</p>
    ${btn("explore", "Explore " + cases.length + " events " + icon("arrow"), "quiet")}
  </section>
  <section class="thought">
    <span class="mono">${history ? "Sensitivity check" : "Forecast lab"}</span>
    <h2>${history ? "Does the lookback matter?" : "Could a model see it coming?"}</h2>
    <p>${history ? `Using ${days} days, ${x.count} of 3 pools crossed the cutoff. With ${contrast} days, ${b} did. Switch windows to compare the ranks.` : "Replay this hour with TimesFM and Chronos-Bolt. Each model sees the previous 168 hours. Reveal the actuals and see where the forecasts missed."}</p>
    ${history ? btn("flip", "Switch to " + contrast + " days " + icon("arrow"), "quiet") : btn("thislab", "Replay this hour " + icon("arrow"), "quiet")}
  </section>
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
  return `<div class="cohort"><div class="sectionhead"><strong>${label}</strong><span class="percent">${count} of ${arr.length}<b>${arr.length ? pct(count / arr.length) : "—"}</b></span></div><div class="track"><i style="width:${arr.length ? (count / arr.length) * 100 : 0}%"></i></div></div>`;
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
  return `<section class="panel">
    <div class="sectionhead"><span class="eyebrow">Event study<span>${s.rows.length} measured hours</span></span><div class="row">${windowSelect()}<span class="line"></span>${segment(
      "factor",
      [
        [2, "2×+"],
        [3, "3×+"],
        [5, "5×+"],
      ],
      factor,
    )}</div></div>
    <div class="comparison">
     <div><h1>${matched.length ? core + " jumps" : "No matching hours"}<em>${matched.length ? "fell short of P90" : "Try a lower threshold."}</em></h1>
     <p>In ${matched.length} hours, every pool traded at least ${label} its previous volume. In <strong>${no} of those hours</strong>, none cleared its own ${days}-day P90. All three cleared it ${broad} times.</p>
     <p class="small">${dt(s.start)} – ${dt(s.end - HOUR)}, ${iso(s.end - HOUR).slice(0, 4)} UTC · Each hour counts separately.</p></div>
     <div class="chartpane"><h3>Jumps with no pool above P90</h3><p class="small">Share of qualifying hours, grouped by starting volume</p>
     ${cohortLine("At least one pool in its bottom 10%", base)}${cohortLine("No pool in its bottom 10%", others)}
     <div class="chartmeta">${source}<span>${days}-day lookback</span></div></div></div>
     ${group === "latest" ? "" : `<div class="comparebar"><p>${other === "check" ? "In the earlier period" : "In the later period"}, <strong>${comp.base.filter((x) => !x.count).length} of ${comp.base.length}</strong> jumps from a low base left every pool below the cutoff. The sample is small. A low start can still precede high volume.</p>${btn("other", "Compare period " + icon("arrow"), "quiet")}</div>`}
    </section>
    <section class="panel"><div class="sectionhead"><h2>Event archive</h2>${btn("csv", icon("download", 16) + "Export table")}</div>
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
  const axisMax =
    Math.max(
      1,
      ...selected.map((v) => Math.max(v[model][2], shown ? v.amount : 0)),
    ) * 1.04;
  const inside = selected.filter(
    (x) => x.amount >= x[model][0] && x.amount <= x[model][2],
  ).length;
  return `<section class="panel">
    <div class="sectionhead"><span class="eyebrow">Forecast replay<span>One hour ahead</span></span>${segment(
      "model",
      [
        ["tfm", "TimesFM 2.5"],
        ["bolt", "Chronos-Bolt"],
      ],
      model,
      "dark",
    )}</div>
    <div class="comparison replay">
      <div><h1>${money(estimate)} forecast<em>${shown ? money(total) + " traded" : "How close was it?"}</em></h1>
      <p>${shown ? `${inside} of 3 pools traded within the model’s 80% intervals. Combined volume was ${money(Math.abs(total - estimate))} ${total >= estimate ? "above" : "below"} the sum of the three medians.` : `${methods[model]} used each pool’s previous 168 hours. The forecast adds the three predicted medians. Reveal the actual volume for ${date(stamp())}.`}</p>
      <div class="actions">${btn("reveal", shown ? "Hide actuals" : icon("play", 15) + "Reveal actuals", "box primary")}${btn("inspector", "Inspect hour " + icon("arrow"))}</div></div>
      <div class="chartpane"><div class="charttitle"><h3>Pool forecasts</h3><span class="small">USD · shared scale</span></div>
      ${selected
        .map((r, k) => {
          const [lo, mid, hi] = r[model],
            max = axisMax;
          return `<div class="interval"><div class="sectionhead"><strong>${names[k]}</strong><span>${money(mid)} ${shown ? "<b> / " + money(r.amount) + "</b>" : ""}</span></div>
        <div class="ruler"><i style="left:${(100 * lo) / max}%;width:${(100 * (hi - lo)) / max}%"></i><b style="left:${(100 * mid) / max}%"></b>${shown ? `<small style="left:${(r.amount / max) * 100}%"></small>` : ""}</div>
        <div class="range">P10 – P90 &nbsp; ${money(lo)} – ${money(hi)}</div></div>`;
        })
        .join("")}
      <div class="chartmeta"><div class="legend"><span><i class="key"></i>Median</span>${shown ? '<span><i class="key prior"></i>Actual</span>' : ""}</div>${source}</div></div></div>
    </section>
    <section class="panel">
      <div class="sectionhead"><h2>Forecast accuracy</h2>${segment("score", [[-1, "All pools"], ...names.map((name, k) => [k, name])], pool)}</div>
      <p class="space">${methods[model]} had <strong>${Math.abs(difference).toFixed(1)}% ${difference >= 0 ? "lower" : "higher"} weighted error</strong> than repeating the last value across ${m.n.toLocaleString("en-US")} forecasts. ${dt(sample().start)} – ${dt(sample().end - HOUR)}, 2026.</p>
      <div class="tablebox"><table><thead><tr><th>Forecast method</th><th>WAPE ↓</th><th>Mean absolute error</th><th>80% coverage</th><th>Mean width</th></tr></thead><tbody>
      ${scores.map((x) => `<tr class="${x.key === model ? "focusrow" : ""}"><td>${methods[x.key]}</td><td>${(100 * x.wape).toFixed(2)}%</td><td>${money(x.mae)}</td><td>${x.coverage != null ? pct(x.coverage) : "—"}</td><td>${x.width != null ? money(x.width) : "—"}</td></tr>`).join("")}
      </tbody></table></div>
      <div class="caption"><span>WAPE divides total absolute error by total volume. MAE is mean absolute error. Coverage reports the share inside the 80% range.</span>${btn("method", "Model notes " + icon("info", 14), "quiet")}</div>
    </section>
    <div class="split"><section class="panel thought deep"><span class="mono">Stress test</span><h2>Where did the model miss?</h2><p>Find the hour with the largest absolute error for this model. With all pools selected, errors are added across venues.</p>${btn("miss", "Show largest miss " + icon("arrow"), "quiet")}</section>
    <section class="panel thought"><span class="mono">Robustness</span><h2>Compare the two periods</h2><p>Both models use frozen weights with the same history length. The earlier month gives a separate historical check on the same three pools.</p>${btn("other", "Switch period " + icon("arrow"), "quiet")}</section></div>`;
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
  <p>We compare hourly swap volume in USD across three SOL/USDC pools on Solana. This fixed sample was selected for activity and history. Routed swaps can touch multiple pools. Their sum measures pool turnover, never net money entering Solana.</p>
  ${names.map((n, k) => `<a class="pooladdress" href="${poolLink(k)}" target="_blank" rel="noopener"><b>${n}${k === 1 ? " CLMM" : ""} ↗</b><span class="address">${REPORT.pools[n]}</span></a>`).join("")}
  <h3>High compared with what?</h3>
  <p>The multiple divides the selected hour’s volume by the previous hour’s volume. A zero starting value has no ratio. A pool enters the top 10% when it strictly exceeds the nearest-rank 90th percentile of its own previous 72 or 168 hours. The rank shows the share of those hours strictly below the selected volume. We calculate with unrounded inputs.</p>
  <p>A low base means at least one pool’s previous hour was below its 10th percentile over the window ending just before that previous hour. The window slides separately for each comparison. A low base can coexist with a genuinely busy hour.</p>
  <h3>Reading the chart</h3>
  <p>The line shows total hourly volume over the selected chart range. Gold marks the previous hour and blue marks the selected hour. Chart range changes how much history is visible. The separate lookback control changes the thresholds. Small charts show the last 24 hours for each pool on its own scale.</p>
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
// Renders the selected time and both windows into a standalone, sourced exhibit.
async function share() {
  await Promise.all([
    document.fonts.ready,
    document.fonts.load("500 58px SourceSerif"),
    document.fonts.load("600 20px Inter"),
    $(".wordmark img").decode(),
  ]);
  const r = current(),
    x = describe(r, days),
    series = historySeries(sample(), chartWindow());
  const c = document.createElement("canvas");
  const w = 1600,
    h = 900;
  c.width = w * 1.5;
  c.height = h * 1.5;
  const g = c.getContext("2d");
  g.scale(1.5, 1.5);
  const navy = "#0a2039",
    ink = "#132e4e",
    blue = "#215787",
    soft = "#51677e",
    faint = "#d9e2eb",
    gold = "#b38540";
  function rect(color, x, y, width, height) {
    g.fillStyle = color;
    g.fillRect(x, y, width, height);
  }
  function txt(label, x, y, font, col = ink, align = "left", max = 1460) {
    g.font = font;
    g.fillStyle = col;
    g.textAlign = align;
    g.fillText(label, x, y, max);
  }
  function circle(x, y, r, col) {
    g.fillStyle = col;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }
  const label = "575 18px Inter",
    datum = "555 25px Inter";
  rect("white", 0, 0, w, h);
  rect(navy, 0, 0, w, 93);
  g.drawImage($(".wordmark img"), 52, 20, 52, 52);
  txt("Poolproof", 115, 61, "525 42px SourceSerif", "#fff");
  rect("#7893ac", 343, 32, 1, 31);
  txt("SOLANA    /    SOL–USDC", 371, 54, label, "#e6edf6");
  txt(
    `${dt(stamp()).toUpperCase()}, ${iso(stamp()).slice(0, 4)}     ·     ${clock(stamp())} UTC`,
    1540,
    54,
    label,
    "#f5e0b9",
    "right",
  );
  txt(headline(r).join(" "), 60, 169, "480 58px SourceSerif", navy);
  const count = ["No pool", "One pool", "Two pools", "All three pools"][
    x.count
  ];
  txt(
    `Total volume moved from ${money(x.previous)} to ${money(x.total)}. ${count} exceeded ${x.count > 1 ? "their" : "its"} own ${days}-day 90th percentile.`,
    62,
    215,
    "415 25px Inter",
    soft,
  );
  rect(navy, 60, 248, 1480, 2);
  txt(
    `Combined hourly volume   /   ${series.length} hours`,
    60,
    289,
    "600 22px Inter",
  );
  const left = 142,
    right = 1029,
    bottom = 510,
    top = 318,
    n = series.length;
  const step = niceStep((Math.max(...series.map((p) => p.v)) * 1.03) / 4);
  const X = (i) => left + (i * (right - left)) / (n - 1),
    Y = (v) => bottom - ((bottom - top) * v) / (4 * step);
  for (let i = 0; i <= 4; i++) {
    rect(faint, left, Y(i * step), right - left, 1.5);
    txt(
      i ? "$" + +((step * i) / 1e6).toFixed(2) + "M" : "$0",
      left - 13,
      Y(i * step) + 6,
      "450 17px Inter",
      soft,
      "right",
    );
  }
  const line = pathFor(series, X, Y);
  const grad = g.createLinearGradient(0, top, 0, bottom);
  grad.addColorStop(0, "#c7dbef");
  grad.addColorStop(1, "#f4f8fc");
  g.fillStyle = grad;
  g.fill(new Path2D(line + "V" + bottom + "H" + left + "Z"));
  g.strokeStyle = blue;
  g.lineWidth = 3.5;
  g.lineJoin = "round";
  g.lineCap = "round";
  g.stroke(new Path2D(line));
  [0, n / 4, n / 2, (n * 3) / 4, n - 1].forEach((i) => {
    const t = series[i].t;
    txt(
      n === 24 ? clock(t) : n === 168 ? dt(t) : dt(t) + " · " + clock(t),
      X(i),
      539,
      "455 17px Inter",
      soft,
      "center",
    );
  });
  circle(X(n - 2), Y(series[n - 2].v), 5.5, gold);
  circle(right, Y(series[n - 1].v), 7.4, navy);
  const bubble = Math.max(318, Y(series[n - 1].v) - 29);
  const bx = right + 47;
  rect(navy, bx - 60, bubble - 21, 120, 33);
  txt(
    money(series[n - 1].v),
    bx,
    bubble + 2,
    "600 18px Inter",
    "#fff",
    "center",
    108,
  );
  rect(faint, 1175, 281, 1.5, 254);
  txt("VOLUME MULTIPLE", 1233, 306, label, soft);
  txt(volumeMultiple(x), 1230, 376, "475 68px SourceSerif", navy, "left", 298);
  rect("#b28d53", 1233, 401, 295, 1.5);
  txt("POOLS ABOVE P90", 1233, 444, label, soft);
  txt(x.count + " of 3", 1230, 515, "475 65px SourceSerif", navy);
  rect(navy, 60, 577, 1480, 2);
  rect("#f1f5f9", 60, 579, 1480, 46);
  const cols = [76, 508, 731, 926, 1154, 1520];
  [
    "POOL",
    "PRIOR HOUR",
    "SELECTED HOUR",
    "MULTIPLE",
    days + "-DAY P90",
    "PERCENTILE RANK",
  ].forEach((q, i) => txt(q, cols[i], 608, label, soft, i ? "right" : "left"));
  r.forEach((p, k) => {
    const y = 662 + k * 59;
    [
      names[k],
      money(p.last),
      money(p.amount),
      multiple(p.ratio),
      money(p[days].p90),
    ].forEach((q, i) =>
      txt(
        q,
        cols[i],
        y,
        datum,
        i === 1 ? soft : ink,
        i ? "right" : "left",
        i ? 188 : 276,
      ),
    );
    rect("#e0e9f1", 1216, y - 12, 191, 7);
    rect(blue, 1216, y - 12, (191 * p[days].rank) / (days * 24), 7);
    rect(gold, 1388, y - 22, 2.5, 27);
    txt(rankText(p[days], days), cols[5], y, "510 23px Inter", ink, "right");
    rect(faint, 60, y + 22, 1480, 1.35);
  });
  txt(
    "Data by CoinGecko API   ·   coingecko.com/en/api    /    Three SOL/USDC pools on Solana",
    60,
    858,
    "450 19px Inter",
    soft,
    "left",
    980,
  );
  txt(
    "quantumdotsss.github.io/poolproof",
    1540,
    858,
    "570 19px Inter",
    blue,
    "right",
  );
  modal(
    "Share this market brief",
    `<img class="sharepic" alt="${headline(r).join(" ")}. ${x.count} of three pools above P90."><div class="actions">${btn("png", icon("download") + "Download PNG", "box primary")}${btn("brief", icon("copy") + "Copy brief")}${group !== "latest" ? btn("copylink", icon("link") + "Copy link") : ""}</div>${credit()}`,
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
      chart: chartHours,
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
  chartHours = [24, 72, 168].includes(+p.get("chart")) ? +p.get("chart") : 72;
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

  observer?.disconnect();
  if (page === "inspect") {
    drawSeries();
    observer = new ResizeObserver(() => drawSeries());
    observer.observe($("#seriesPlot"));
  }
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
  if (d.horizon) {
    chartHours = Number(d.horizon);
    render();
    return;
  }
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
    case "thislab":
      go(pos, "lab");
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
document.fonts.ready.then(() => {
  if (page === "inspect") drawSeries();
});
window.addEventListener("hashchange", fromURL);
fromURL();

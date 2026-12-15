# Poolproof

[Open the interactive report](https://quantumdotsss.github.io/poolproof/) · [Event archive](https://quantumdotsss.github.io/poolproof/#archive) · [Forecast replay](https://quantumdotsss.github.io/poolproof/#lab) · [Report a problem](https://github.com/quantumdotsss/poolproof/issues/new)

**Three SOL/USDC pools each traded more than six times the previous hour. Did any make its weekly top 10%?**

At 13:00 UTC on December 10, 2026, the answer was **zero**. Combined turnover jumped from $1.94M to $12.11M. All three pools had started in their own bottom decile. A writer checking a volume alert can see the starting values, change the reference window and export a chart with the source attached.

[Data by CoinGecko API](https://www.coingecko.com/en/api) via GeckoTerminal. Original project built in December 2026 for the Long Tail Analytics, Data & Media track.

[![Poolproof showing three sixfold increases and the three historical ranks](media/inspector.png)](https://quantumdotsss.github.io/poolproof/)

## Try it in a minute

1. Open [the December 10 example](https://quantumdotsss.github.io/poolproof/). Click **Orca** to see the actual cutoff, contract address and source. Switch to **3 days**. Two pools now qualify. Export the chart or copy a sourced brief.
2. In [Event archive](https://quantumdotsss.github.io/poolproof/#archive), select **Low base** and **Compare period**. Try [the exception on December 9](https://quantumdotsss.github.io/poolproof/#inspect?hour=1796842800&days=7). Raydium started low and all three finished high.
3. Open [Forecast lab](https://quantumdotsss.github.io/poolproof/#lab). Press **Reveal actuals**. Every pool exceeded the model's upper forecast bound that hour even though each stayed below its historical P90. The two thresholds answer different questions.
4. Use **Check latest hour** to fetch the last completed UTC hour. This is a new observation. The forecast experiment stays fixed.

## Reading the volume monitor

The line chart adds up hourly USD turnover across the three pools. Gold marks the preceding hour and blue marks the selected hour. Choose **24H**, **3D** or **7D** to change the visible history. Hover over a point to see its value, or focus the chart and use the arrow keys. Press **Enter** to open an eligible hour.

The **Lookback** control in **Pool comparison** changes the sample used to calculate each pool's 90th percentile. This is why the count can change from zero to two while the selected hour stays at $12.11M. Each small chart has its own scale. Use the dollar columns to compare pools.

**Share chart** exports a [publication-ready PNG](docs/preview.png) with the observation time, reference period and data source.

## Run locally

The static site includes both historical periods, model outputs and local fonts. The default view needs no API key, package installation, account or network calls.

```sh
git clone https://github.com/quantumdotsss/poolproof.git
cd poolproof
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open [localhost:8000](http://localhost:8000/). For the calculation and regression tests, use Node.js 22 or later from the repository root.

```sh
node --test tests/*.test.cjs
```

## How Coingecko API is used

The [CoinGecko keyless onchain API](https://docs.coingecko.com/docs/keyless-public-api) provides the underlying pool data. Both the historical collector and the live volume monitor use [hourly OHLCV](https://docs.coingecko.com/demo/reference/pool-ohlcv-contract-address).

```text
GET https://api.geckoterminal.com/api/v2/networks/solana/pools/{pool_address}/ohlcv/hour
aggregate=1&limit=721&currency=usd&include_empty_intervals=true&before_timestamp={exclusive_end_minus_one_second}
```

The sixth value in each candle supplies USD volume. For each pool we validate both token mints, 721 unique consecutive timestamps, the closed-hour boundary and finite nonnegative volumes. The extra lead-in hour lets us measure the previous hour against its own full history. A failed check leaves the last verified view in place. Three requests power a fresh check. The browser reuses a successful result for the rest of the hour and delays retries.

The same series drives all multiples, thresholds, reference distributions, model inputs, realized outcomes and exports. The checked-in [study](docs/study.js) contains derived comparisons, scored observations and forecast quantiles. The raw API responses and model weights stay out of Git.

## How Solana is used

The unit of analysis is a Solana liquidity pool account. We hold the base and quote mints constant across venues. Clicking a row gives the exact address, the GeckoTerminal market and its Solscan account.

| Venue | SOL/USDC pool |
| --- | --- |
| Orca | [Czfq3xZZDmsdGdUyrNLtRhGc47cXcZtLG4crryfu44zE](https://www.geckoterminal.com/solana/pools/Czfq3xZZDmsdGdUyrNLtRhGc47cXcZtLG4crryfu44zE) |
| Raydium CLMM | [3ucNos4NbumPLZNWztqGHNFFgkHeRMBQAVemeeomsUxv](https://www.geckoterminal.com/solana/pools/3ucNos4NbumPLZNWztqGHNFFgkHeRMBQAVemeeomsUxv) |
| Meteora | [5rCf1DM8LjKTw4YqhnoLcngyZYeNnQqztScTogYHAS6](https://www.geckoterminal.com/solana/pools/5rCf1DM8LjKTw4YqhnoLcngyZYeNnQqztScTogYHAS6) |

- Wrapped SOL mint `So11111111111111111111111111111111111111112`
- USDC mint `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v`

These three active pools were selected for data availability and history. Routes can touch more than one pool. Summed turnover cannot establish net inflows, individual traders, causality or a network-wide trend. No wallet connection is needed.

## What the archive shows

[![Event study comparing two groups of starting volumes](media/archive.png)](https://quantumdotsss.github.io/poolproof/#archive)

A jump requires **every** pool to trade at least twice its own preceding volume. A zero denominator has no ratio. Each hour counts separately. The following numbers use a seven-day lookback.

| Period in 2026 | Comparable hours | Jumps | None above P90 | None above P90 given a low start | None above P90 otherwise | All above P90 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Nov 14 to Dec 14 | 552 | 33 | 16 | 13/14 | 3/19 | 11 |
| Oct 15 to Nov 14 | 552 | 40 | 23 | 12/13 | 11/27 | 10 |

[Data by CoinGecko API](https://www.coingecko.com/en/api). Each input period starts at 22:00 UTC and excludes the end date's 22:00 hour. Its first 168 hours supply history. There is one extra input just before each period. Timestamps label the **start** of a bar. The last scored hour starts at 21:00 UTC.

- **High** means the selected volume strictly exceeds its pool's P90 over the previous 168 hours. The percentile display counts the fraction of history strictly below the selected value.
- **Low start** means at least one previous volume is strictly below that pool's P10 over the 168 hours preceding that previous hour. Quantiles use sorted value number `ceil(p × n)`, counting from one. Comparisons precede display rounding.
- **Sensitivity** uses 72 hours on the same evaluation dates. [December 8 at 14:00 UTC](https://quantumdotsss.github.io/poolproof/#inspect?hour=1796738400&days=7) changes from one qualifying pool to three.

We noticed the pattern in the later period and checked the earlier one retrospectively. The groups are small, adjacent hours can be correlated, and the same pools recur. These fractions describe this sample. A low start is a prompt to check, never a reason to discard an alert automatically.

## One-hour forecast benchmark

[![Blind replay with forecast ranges and benchmark results](media/forecast.png)](https://quantumdotsss.github.io/poolproof/#lab)

[TimesFM 2.5](https://huggingface.co/google/timesfm-2.5-200m-pytorch) and [Chronos-Bolt Tiny](https://huggingface.co/amazon/chronos-bolt-tiny) use frozen weights. Each pool's input at target hour t is its 168 observations from t−168 through t−1. No tuning or future covariates. We sort the predicted P10, P50 and P90, floor at zero and round to the nearest dollar. The display sums three medians. Scoring uses individual pool-hours, **1,656 per period per method**, including quiet hours.

| Method | Later WAPE | Earlier WAPE | Later 80% coverage | Earlier 80% coverage |
| --- | ---: | ---: | ---: | ---: |
| TimesFM 2.5 | 37.39% | 37.40% | 80.1% | 83.3% |
| Chronos-Bolt Tiny | 38.31% | 38.28% | 80.4% | 83.6% |
| Previous hour | 45.08% | 44.73% | — | — |
| Median of previous six hours | 47.19% | 53.51% | — | — |
| Same hour a day earlier | 66.90% | 69.20% | — | — |

[Data by CoinGecko API](https://www.coingecko.com/en/api). WAPE is total absolute error divided by total realized volume. It favors larger pools. MAE averages dollar errors. Coverage is the fraction of observations inside each pool's inclusive P10 to P90 interval. The lab shows interval widths and lets you score each pool separately. Historical replay cannot establish future accuracy. This analysis provides no trading recommendation.

## Evidence for an agent

Use [the read-only CLI](src/brief.cjs) from a research agent or shell. It returns JSON with UTC time, pool addresses, volume, historical thresholds, a second lookback, source and scope. Historical results include a replay link. A failed live check exits with a nonzero status. No language model generates the numbers.

```sh
node src/brief.cjs 2026-12-10T13:00:00Z 7
node src/brief.cjs latest 3
```

## Recompute the research

This optional path uses Python 3.11 or 3.12, Node 22 and about 1 GB of model weights plus the Python environment. It needs access to Hugging Face and the onchain API. [Configuration examples](.env.example) list optional shell variables. The collector works keylessly by default. An exported `COINGECKO_DEMO_KEY` switches the collector to the CoinGecko Demo onchain base URL. Never put credentials in browser code.

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
python src/collect.py
python src/forecast.py
node src/pack.cjs
node --test tests/*.test.cjs
```

The collector makes six paced requests for fixed dates. Upstream revisions or history limits can affect later fetches. The packer checks the SHA-256 of the series against the forecast input before writing the report. Pinned model revisions are in [forecast.py](src/forecast.py). For local weights set `POOLPROOF_WEIGHTS` to a directory with `bolt/` and `tfm/`, each containing the pinned config and safetensors file. Hardware and library changes may cause small numerical differences.

## Feedback

Use **Give feedback** in the footer to open a GitHub issue with the hour, period and view filled in. What headline would you write after reading the chart? Which fact would you still need to verify? No feedback is sent until you submit the issue.

The bundled fonts include their [SIL Open Font Licenses](docs/fonts).

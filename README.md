# Artha

NSE / BSE intraday analysis and stock scanner.

Artha watches liquid Indian equities, scores live price action, and shows only the higher-quality BUY / SELL ideas — with an entry, targets, a stop-loss, risk/reward, and a confidence score. If nothing clears the bar, it says **no high-confidence trade right now** instead of forcing a setup.

This is a decision-support tool. It does **not** guarantee a profit. Every number is a calculated estimate with uncertainty. You are responsible for your own orders.

## What you can do

| Page | What it is |
| --- | --- |
| Terminal (`/`) | Market status, index tape, ranked scanner, candlestick chart, and the setup ticket for the selected stock |
| Stock (`/s/RELIANCE`) | The same analysis focused on one symbol |
| Journal (`/journal`) | A local trade journal kept in this browser |
| Backtest (`/backtest`) | Replay the scoring rules on recent candles |
| Risk (`/risk`) | Position size from capital, risk percent, entry, and stop |
| Settings (`/settings`) | Confidence thresholds and how strict the scanner is |

The scanner covers liquid NSE names, led by the NIFTY 50. Illiquid names and wide spreads are left out.

### Reading a setup

A row is a suggestion, not an order.

- **Verdict** — Strong Buy, Buy, Watch, No Trade, Sell, or Strong Sell.
- **Entry** — the price zone the engine wants to see hold or break.
- **Targets** — structure and ATR levels, not a promised exit.
- **Stop** — where the idea is wrong.
- **R:R** — reward divided by risk. Weak ratios are filtered.
- **Confidence** — 0 to 100, with a breakdown: price action, volume, trend, VWAP, momentum, support/resistance, multi-timeframe alignment, and the broader market.

The chart shows session candles plus VWAP and short EMAs. Volume, RSI, and MACD sit in their own panes.

### Market clock (India)

| Phase | Time (IST) |
| --- | --- |
| Pre-market | 9:00–9:15 |
| Regular session | 9:15–15:30 |
| Closed | everything else |

Intraday signals are not invented before there is enough session data. When the market is closed, Artha shows the last session and labels the data source. Quotes from the public feed are **delayed**, not a broker tick.

## Stack

| Layer | Technology |
| --- | --- |
| UI | React 19, TypeScript |
| App framework | TanStack Start, TanStack Router, TanStack Query |
| Styling | Tailwind CSS v4, Radix primitives |
| Charts | TradingView Lightweight Charts |
| Client state | Zustand, persisted in `localStorage` (journal, settings) |
| Build | Vite, Nitro (Vercel-compatible output) |
| Market math | Deterministic engine in `src/lib/market` — candles, VWAP, EMA 9/20/50, RSI, MACD, ATR, ADX, Bollinger, relative volume, candlestick structure |
| Prices | Yahoo Finance chart and quote endpoints, server-side, with caching. A clearly labeled demo session is used only when that feed is unavailable |
| Runtime | Node.js 22 |

The model layer, if used, only explains numbers the engine already computed. It does not invent prices or signals.

Broker adapters (Zerodha Kite, Upstox, Angel One) are intentionally not hard-wired. Swap the data provider in `src/lib/market` without rewriting the screens.

## Run it locally

Requirements: Node.js 22 and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:8080](http://localhost:8080).

Other commands:

```bash
npm run typecheck    # TypeScript
npm run build        # production build
npm run preview      # serve the production build
```

No database account is required for the scanner, journal, or risk calculator. The journal stays in the browser you are using.

## Project map

```text
src/routes/            pages
src/components/terminal/   scanner, chart, setup, journal, backtest, risk
src/lib/market/engine.ts   scoring, patterns, targets, stops, no-trade rules
src/lib/market/indicators.ts
src/lib/market/yahoo.server.ts   delayed quotes and candles
src/lib/market/universe.ts       liquid NSE universe
```

## Disclaimer

For education and decision support only. Trading involves substantial risk, including loss of capital. Past candles and a confidence score are not a forecast that a trade will make money.

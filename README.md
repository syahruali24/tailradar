# TailRadar

**See the long tail of Solana before the crowd does.** TailRadar is a static analytics app that combines CoinGecko market data with GeckoTerminal Solana pool data to surface long-tail tokens, transparent scoring, market narratives, and new-pool liquidity cohorts.

## Run locally

Requirements: Node.js 20 or newer and npm.

1. Clone or download this repository and open its folder.
2. Run `npm install`.
3. Optional: copy `.env.example` to `.env` and provide your own CoinGecko Pro API key as `VITE_COINGECKO_API_KEY`. The app works without a key. Never commit a real key.
4. Run `npm run dev` and open the URL printed by Vite.
5. Run `npm run build` to create `dist/`.
6. Run `npm run preview` to serve the production build locally.

The app is a browser-only static site. It caches successful API responses in memory and local storage for 60 seconds and can use saved responses for up to five minutes after a request fails. Cached responses are identified in the UI. It does not fill missing API fields with sample values.

## Features

- Radar of CoinGecko Solana ecosystem markets, sortable by TailScore, 24h change, volume, and available pool liquidity, with search, liquidity and risk filters.
- Token details with 30-day history when available, a score breakdown, risk flags, a deterministic insight, copy and share link actions.
- CoinGecko category rotation view and GeckoTerminal new-pool age buckets.
- Local watchlist stored in this browser.

## TailScore

TailScore is a discovery heuristic, not investment advice. Each component is visible on a token's detail panel:

- 24h momentum: 0–25 points, calculated as `clamp((24h change + 20) × 0.45, 0, 25)`.
- Volume relative to market cap: 0–25 points, `clamp(volume24h / marketCap × 100, 0, 25)`.
- Liquidity depth: 0–25 points, `clamp(log10(liquidityUsd + 1) × 5, 0, 25)`.
- Pool age discovery: 0–15 points, declining linearly from 15 at pool creation to 0 at 30 days. Missing pool age receives 0 points and is flagged unavailable.
- Penalties: 15 points when known liquidity is below $10,000; 10 when FDV is more than five times market cap; and 15 for an absolute 24h move above 80% when volume/market cap is below 0.1.

Missing metrics contribute zero points and are shown as unavailable. Scores are clamped to 0–100. Pool metadata is best-effort: GeckoTerminal's trending pools do not necessarily include every listed asset.

## How CoinGecko API is used

The public CoinGecko API is the market and category source. An optional Pro key changes the API host and is sent in a request header; no key is required for the default configuration.

- `GET /coins/markets?vs_currency=usd&category=solana-ecosystem&order=market_cap_desc&per_page=250&page=1&sparkline=true&price_change_percentage=1h,24h,7d` supplies radar prices, market caps, FDV, volume, changes, icons, and 7-day sparklines.
- `GET /coins/categories` supplies sector market caps and 24h changes for Narrative Rotation. The app labels these values as 24h; it does not imply a week-on-week calculation.
- `GET /coins/{id}/market_chart?vs_currency=usd&days=30` supplies a token's 30-day chart for assets from the markets endpoint.
- `GET /search/trending` is supported by the public API but is not currently needed by the interface.

CoinGecko market and category data are attributed in the header and beside data panels.

## How Solana is used

The app reads live Solana onchain market and pool information from GeckoTerminal's Solana network endpoints. GeckoTerminal is part of the CoinGecko data ecosystem; CoinGecko market/category data and GeckoTerminal pool data are identified separately in the interface. This is a meaningful Solana data integration and does not require a wallet, login, payment, or transaction.

- `GET /networks/solana/trending_pools?include=base_token` enriches matching ecosystem tokens with pool mint, liquidity, pool creation time, price and volume; it also supports direct token pool chart lookup.
- `GET /networks/solana/new_pools?include=base_token` powers Launchpad Survival. Returned pools are grouped by reported creation time into 0–24h, 1–7d, and 7–30d buckets. The displayed “surviving” share means the returned sample's current reported reserve is at least $10,000. It is explicitly a snapshot of the API sample, not a longitudinal cohort study.
- `GET /networks/solana/tokens/{address}` and `GET /networks/solana/tokens/{address}/pools` provide token and pool lookup for deep-linked Solana mints when available.
- `GET /networks/solana/pools/{address}/ohlcv/day` supplies daily candles when a CoinGecko market chart is not available.

GeckoTerminal values are attributed beside each relevant panel and in token details. Risk flags indicate only the documented data thresholds and do not certify token safety.

## Screenshots

Screenshots will be added after deploy.

## Notes

The public endpoints may rate-limit, omit fields, or be temporarily unavailable. TailRadar reports unavailable values and indicates when it serves cached data. The browser requests market data in one batch and refreshes no more often than every 60 seconds.

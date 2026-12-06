# BUILD BRIEF — TailRadar: Solana Long-Tail Radar

## Context
Entry hackathon "Long Tail: CoinGecko API Hackathon on Solana" (Superteam Earn).
Track: **Analytics, Data & Media**. Deadline submit 15 Dec 2026 23:59 UTC.
Full verified rules: `RESEARCH.md` in this folder — read it first.
Goal: a working static web app (no backend, no login, no wallet, no payment) that a judge can run from the README and that demonstrates original, accurate, shareable insight from live CoinGecko + onchain data.

## Product
**TailRadar** — a radar for long-tail (small-cap, newly traded) Solana tokens.
Tagline: "See the long tail of Solana before the crowd does."

### Features (all must work end-to-end)
1. **Header**: app name "TailRadar", subtitle, "Market & Onchain Data Powered by CoinGecko API" attribution (required on every data surface), last-updated timestamp, manual Refresh button, API status badge (LIVE / CACHED).
2. **Radar table** (main view): long-tail Solana tokens ranked by TailScore. Columns: Rank, Token (icon + name + symbol + short mint address), Price (USD), 24h %, 7d sparkline (SVG), Liquidity (USD), Volume 24h, Market cap / FDV, Pool age, TailScore (0–100, colored badge), Risk flags (icons + tooltip text). Sortable by TailScore, 24h %, Volume 24h, Liquidity. Filters: minimum liquidity selector, "hide high-risk" toggle, text search by symbol/name/mint address. Show top 50 tokens, paginated or "load more".
3. **TailScore (transparent, documented in UI + README)**: composite 0–100 from: 24h momentum (capped contribution), volume/market-cap ratio, liquidity depth, pool-age factor (newer pools score for discovery but carry a risk penalty), minus penalties for: liquidity < $10k, FDV/market-cap ratio > 5, extreme 24h moves without volume support. Show the score breakdown in the token detail view so a judge can see exactly how it is computed. No black box.
4. **Token detail** (click a row → detail panel or dedicated view with deep link `?token=<mint>`): 30-day price chart (SVG line chart, no heavy chart library), key stats, risk panel (liquidity, FDV vs mcap, pool age, known risk flags), and an **auto-written insight paragraph** generated from the numbers by deterministic templates (NOT an LLM call, NOT fabricated data) — e.g. "Volume 24h is X% of market cap, N× the 7-day median; liquidity $Y sits in pool Z on Raydium; price is up A% in 24h with B% in 7 days." Plus a **Copy insight** button (copies the insight text for sharing) and a **Share link** button (copies the deep link).
5. **Narrative rotation panel**: Solana-relevant categories from CoinGecko `/coins/categories` (e.g. Solana Ecosystem, Meme, AI, DePIN, RWA, Gaming), each with market cap + 24h % change, sorted by 24h change; plus an auto-written one-paragraph note naming the leading/lagging sector ("Sector X leads this week's rotation at +Y% ..."). This is the track's own idea #2, implemented live.
6. **Launchpad survival panel**: new Solana pools from GeckoTerminal `new_pools`, bucketed by age (0–24h, 1–7d, 7–30d); each bucket shows pool count and % still holding liquidity above $10k ("surviving"). This is the track's own idea #1, implemented live.
7. **Watchlist**: star/unstar tokens, persisted in localStorage, shown as a separate tab/section.
8. **States**: loading skeletons; error state with retry button; when serving stale/cached data, show a clear "CACHED DATA — last updated HH:MM" badge; empty state when filters match nothing. NEVER display invented prices: if an endpoint fails and no cache exists, say so plainly.

### Data layer (KEYLESS — no API key required; verified live)
- CoinGecko v3 public API `https://api.coingecko.com/api/v3` (demo, no key):
  - `GET /coins/markets?vs_currency=usd&category=solana-ecosystem&order=market_cap_desc&per_page=250&page=1&sparkline=true&price_change_percentage=1h,24h,7d`
  - `GET /coins/categories`
  - `GET /coins/{id}/market_chart?vs_currency=usd&days=30`
  - `GET /search/trending`
- GeckoTerminal `https://api.geckoterminal.com/api/v2` (free, no key):
  - `GET /networks/solana/trending_pools`
  - `GET /networks/solana/new_pools`
  - `GET /networks/solana/tokens/{address}` and `/networks/solana/tokens/{address}/pools`
  - `GET /networks/solana/pools/{address}/ohlcv/day`
- Cache aggressively (in-memory + localStorage, 60s refresh interval, 5-min stale tolerance). Batch: one markets call returns 250 tokens; do not fire one request per token. Respect 429: back off, serve cache, show the cached badge.
- Optional env: `VITE_COINGECKO_API_KEY` — if set, use `https://pro-api.coingecko.com/api/v3` with `x-cg-pro-api-key` header. Default (no key) must work fully. NEVER commit a real key. Provide `.env.example` with the variable name only.

### Stack & constraints
- Vite + React + TypeScript, static site (no server code). `npm run build` MUST pass with zero TypeScript errors. `npm run preview` must serve the app.
- Minimal dependencies: no heavy chart library (custom SVG charts), no wallet SDK, no auth. Styling: plain CSS or Tailwind — your choice, but keep the bundle small and the UI dark, clean, and fast.
- Responsive: desktop-first, still usable on a phone screen.
- Files to create in this folder: `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `src/` (App, components, api client, scoring module, styles), `README.md`, `.env.example`, `.gitignore` (node_modules, dist, .env), `LICENSE` (MIT).
- README must include: setup steps (`npm install`, `npm run dev`, `npm run build`, `npm run preview`), a "How CoinGecko API is used" section (list every endpoint + what it powers), a "How Solana is used" section (onchain data via GeckoTerminal Solana pools + CoinGecko onchain data — no wallet needed), and a note that screenshots will be added after deploy. The README must let a judge run the app from it alone.
- Do NOT create a GitHub repo, do NOT deploy, do NOT submit anything, do NOT touch Superteam Earn, do NOT invent data. All numbers on screen come from the live APIs or clearly-labelled cache.

## Definition of done
- `npm install` succeeds; `npm run build` succeeds with no errors; `npm run preview` serves the app and the page loads with real token data from the keyless APIs.
- Radar table, token detail, narrative rotation, survival panel, watchlist, copy/share all functional.
- No API key anywhere in the repo (grep for it). No console errors on load.
- Write a short BUILD-NOTE.md at the end: what was built, how to run it, what you verified, and anything left unfinished.

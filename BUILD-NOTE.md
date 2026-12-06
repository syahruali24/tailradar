# Build note

Implemented TailRadar as a Vite + React + TypeScript static app. It includes live CoinGecko markets/categories, GeckoTerminal Solana pool enrichment and new-pool cohorts, a transparent TailScore and risk panel, token details and charts, deterministic shareable insights, watchlist persistence, filtering, and cached/error/loading states. Added setup and data-source documentation, MIT license, and environment/git ignore files.

## Run

`npm install` → `npm run dev` for local development. `npm run build` creates the static production site, and `npm run preview` serves that build.

## Verification

- Corrected API envelope access in the detail chart flow: GeckoTerminal pool and OHLCV payloads are read through the wrapper's `data` and the API response's `data`. Explicitly typed OHLCV rows to keep strict TypeScript inference clear.
- Fixed the Vite React plugin configuration to invoke `react()`.
- `npm run build` passes: TypeScript reports zero errors and Vite creates the production build.
- `npm run preview -- --host 127.0.0.1` started successfully; `curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:4173/` returned `200`.
- No API credential is included. `.env.example` contains only the optional variable name and an empty value.

## Remaining

Screenshots are noted in the README for addition after deployment.

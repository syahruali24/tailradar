# Long Tail: CoinGecko API Hackathon on Solana — RESEARCH (verified 6 Des 2026 ~11:30 WIB)

## Sources (primary)
- Track listing (Analytics, Data & Media), Superteam Earn — https://superteam.fun/earn/listing/long-tail-analytics-data-and-media-with-coingecko-data/ (dibaca penuh 6 Des 11:28 WIB)
- Track listing (Trading & Financial Markets) — https://superteam.fun/earn/listing/long-tail-trading-and-financial-markets-with-coingecko-data/
- Long Tail Builder Kit — https://faint-thicket-5vqq.here.now/ (recipe Analytics = "Tokenized stocks on Solana", recipe Trading = "Screener with a decision log")
- Aggregator — https://hack123.henryht.sh/en/h/coingecko-superteam-long-tail-hackathon-2026
- CoinGecko API docs — https://docs.coingecko.com/

## Verified facts
- **Deadline submit: 15 Des 2026 23:59 UTC = 16 Des 2026 06:59 WIB.** Build window 1–15 Des 2026. Hasil 22 Des 2026 12:00 UTC.
- **Hadiah per track:** 1st $3.000 USDC + 1-yr CoinGecko API Lite plan ($5.988); 2nd $2.000 USDC + Lite; 3rd $1.250 USDC + Lite; 4th/5th 1-yr Analyst plan ($1.548, BUKAN cash). Total USDC $25.000 (4 track × 3 pemenang) + track Seeker ke-5 ($6.250 USDC + 8 HP Seeker, ditambah 4 Des). Total pemenang 25 (5/track × 5 track).
- **Track:** 5 — Analytics, Data & Media; AI Agents; Consumer Apps; Trading & Financial Markets; Seeker Mobile Apps (native Android only — bukan untuk kita).
- **Eligibility:** individu/tim worldwide, tunduk pada Superteam Earn terms + CoinGecko regional eligibility. Proyek HARUS dibangun selama hackathon (1–15 Des); proyek lama hanya boleh masuk dengan fitur baru yang jelas dari 1 Des (README harus menjelaskan). Satu proyek, satu track. Data CoinGecko API harus jadi inti produk. Proyek harus pakai Solana: data onchain, atau user connect wallet / sign tx / bayar / pakai program. JANGAN PERNAH commit API key — leaked key atau hasil fabrikasi = diskualifikasi.
- **What to submit:** link live app/demo; repo GitHub publik; video demo ≤3 menit (YouTube/Loom/X, bisa dibuka siapa saja via link); README berisi setup steps + .env.example (tanpa key asli), section "How CoinGecko API is used", section "How Solana is used", 2–4 screenshot/GIF; data CoinGecko harus diatribusikan di semua tempat data tampil (attribution guide).
- **Not considered:** slide/mock-up/video konsep tanpa build yang jalan; menyebut CoinGecko tapi API tidak dipakai bermakna; template/starter/recipe Builder Kit dengan skin baru; leaked key, hasil fabrikasi, satu proyek di beberapa track.
- **Free Analyst plan:** klaim via access form (tally.so) paling lambat **12 Des 2026 23:59 UTC (= 13 Des 06:59 WIB)** — form minta profil Earn; key dikirim via email, 500k calls, 500 RPM, gratis s.d. 31 Des 2026. Key hanya untuk proyek sendiri, jangan dishare/publish.
- **FAQ penting:** "Does it need a backend? No. A static site that calls the API, with caching, is fine." / "If people mainly read what it produces, enter Analytics." / "Can I enter more than one track? Yes, with a different project in each."
- **Build in public:** share progress di X, tag @coingecko_api dan @superteam.

## Analytics track — judging (verbatim dari listing)
- Usefulness: masalah nyata untuk user spesifik. Apakah ada yang mau pakai minggu depan?
- CoinGecko data at work: data menggerakkan produk, dan dipakai dengan baik.
- Execution: jalan end-to-end, juri bisa menjalankannya dari README.
- Solana integration: pemakaian Solana yang bermakna (onchain data, wallet, payment, program, Action/Blink).
- Design and demo: UX jelas + cerita 3 menit yang jelas.
- Lens: "is the insight original and accurate, and would people share it?"
- Ide resmi track: Launchpad survival study; Narrative rotation tracker; Live chart embeds; Treasury company risk tracker; Daily market recap generator.

## Track decision: Analytics, Data & Media
Alasan: (1) Konsep radar + scoring + insight otomatis adalah textbook "the bar is insight — show what the numbers mean, not just the numbers"; lens juri (original, akurat, shareable) persis yang produk ini jual. (2) FAQ: "If people mainly read what it produces, enter Analytics" — user membaca insight radar. (3) Static site eksplisit diperbolehkan (tanpa backend/wallet); integrasi Solana lewat data onchain (GeckoTerminal Solana pools + CoinGecko onchain) sudah memenuhi syarat. (4) Recipe Trading track ADALAH screener — membangun screener di sana berarti head-to-head dengan recipe kit + semua entry screener lain; di Analytics, ide resmi (survival study, narrative rotation) adalah riset, bukan screener — ruang diferensiasi lebih besar. (5) Bukan reskin recipe: recipe Analytics adalah RWA/tokenized stocks; radar long-tail adalah produk berbeda.

## Concept: TailRadar — Solana Long-Tail Radar
Radar token long-tail Solana: discovery (pool baru + trending) → TailScore 0–100 (momentum 24h, volume/mcap, kedalaman likuiditas, umur pool, flag risiko) → insight otomatis per token ("why it's surfacing") → panel Narrative Rotation (pangsa sektor Solana minggu-ke-minggu) → panel Launchpad Survival (pool baru per bucket umur vs likuiditas yang bertahan) → watchlist lokal + share (salin insight + deep link ?token=).
- Tanpa login, tanpa wallet, tanpa pembayaran di dalam app.
- Static web app (Vite + React + TS), build harus lolos, deploy sebagai static site.

## Data architecture (semua TANPA key — terverifikasi live 6 Des 11:28 WIB)
- CoinGecko v3 (api.coingecko.com/api/v3, demo tanpa key): /coins/markets?category=solana-ecosystem&per_page=250&sparkline=true; /coins/categories; /coins/{id}/market_chart (30d); /search/trending. Ping OK: {"gecko_says":"(V3) To the Moon!"}.
- GeckoTerminal (api.geckoterminal.com/api/v2, gratis tanpa key): /networks/solana/trending_pools; /networks/solana/new_pools; /networks/solana/tokens/{address}; /networks/solana/pools/{address}/ohlcv/day. Test trending_pools: HTTP 200, data asli.
- Opsional (bila Syahru klaim Analyst key sebelum 12 Des 23:59 UTC): VITE_COINGECKO_API_KEY via .env — TIDAK wajib, app harus jalan penuh tanpa key. JANGAN hardcode key; .env.example hanya placeholder.
- Rate limit: cache agresif (in-memory + localStorage, refresh 60 dtk), satu panggilan markets = 250 token. Bila API 429: tampilkan data cache dengan badge jelas "cached data" — JANGAN pernah menampilkan data sample seolah-olah live (hasil fabrikasi = diskualifikasi).

## Provider build (skill codex_provider_selection)
- Codex: /usr/bin/codex v0.174.0 (reinstall 6 Des 11:28 WIB via npm install -g @openai/codex — binary lama hilang setelah VM restart; JANGAN pakai /opt/hatch-image/bin/codex v0.164.0-alpha.9 yang rusak).
- Model: gpt-6-luna, akun ChatGPT Go — pass --config model_provider=openai --config model=gpt-6-luna. JANGAN ubah ~/.codex/config.toml (default Groq untuk Dialectica serve).
- gh CLI: login sebagai syahruali24 (terverifikasi 6 Des 11:28 WIB).

## Timeline
- 6–8 Des: build v1 + verifikasi lokal.
- 9–10 Des: polish visual + README + screenshot.
- 11–12 Des: Syahru klaim Analyst key (form, batas 12 Des 23:59 UTC) — opsional, bukan blocker.
- 13–14 Des: deploy static preview + rekam video demo (HP Syahru) + daftar Superteam Earn.
- 15 Des: submit sebelum 23:59 UTC (16 Des 06:59 WIB).

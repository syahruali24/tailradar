# VIDEO DEMO SCRIPT — TailRadar (draft, ≤3 menit)

Target durasi: ~2:40. Bahasa narasi: Inggris (skrip di bawah). Kalau rekam voiceover Inggris terasa berat, opsi: (a) voiceover Bahasa Indonesia dengan teks layar Inggris, atau (b) tanpa voiceover — musik + caption layar mengikuti skrip ini.
Rekam: screen recording HP (aplikasi dibuka di browser) + voiceover. Tidak perlu wajah di kamera.
Link app + repo diisi setelah deploy/push (lihat bagian akhir).

## 0:00–0:15 — Hook (tampilkan radar table yang sudah ke-load)
Narasi: "There are over 51 million onchain tokens. Most people only ever see the top one hundred. TailRadar is a radar for the rest of them — the long tail of Solana."
Aksi layar: scroll pelan radar table; sorot kolom TailScore.

## 0:15–0:50 — Radar table (tampilkan filter + sort)
Narasi: "Every token here is a real Solana token, ranked by a transparent TailScore — momentum, volume against market cap, liquidity depth, and pool age. No black box: click any token and the score breakdown is right there. Filter by minimum liquidity, hide high-risk tokens, or search any mint address."
Aksi layar: klik sort TailScore; aktifkan filter min liquidity; ketik satu simbol di search.

## 0:50–1:20 — Token detail (klik satu token)
Narasi: "Open a token and you get the full picture: a 30-day chart, liquidity and FDV against market cap, pool age, and risk flags. And instead of just numbers, TailRadar writes the insight for you — why this token is surfacing, in plain language. One click copies it, or share the link."
Aksi layar: klik satu baris; tampilkan chart + risk panel + insight; klik Copy insight.

## 1:20–1:50 — Narrative rotation + Launchpad survival
Narasi: "Two more live views. Narrative rotation shows which Solana sectors are gaining share week on week — meme, AI, DePIN, RWA — with the note written automatically. And launchpad survival tracks every new pool: how many still hold real liquidity after a day, a week, a month."
Aksi layar: tampilkan panel Narrative Rotation; lalu panel Launchpad Survival.

## 1:50–2:20 — How the data works (tampilkan footer/atribusi)
Narasi: "All of it is live CoinGecko API data — markets, categories, and charts — plus onchain Solana pools from GeckoTerminal. No API key, no login, no wallet. It is a static site that calls the API with caching, so anyone can run it from the README."
Aksi layar: sorot atribusi "Market & Onchain Data Powered by CoinGecko API"; buka README sebentar (bagian How CoinGecko API is used).

## 2:20–2:40 — Close (tampilkan header + repo)
Narasi: "TailRadar — see the long tail of Solana before the crowd does. Built for the Long Tail hackathon, Analytics, Data and Media track. Links in the description."
Aksi layar: kembali ke header; tampilkan kartu penutup dengan nama app + link repo + link live app.

---
## Yang diisi setelah deploy/push
- Live app URL: https://syahruali24.github.io/tailradar/ (GitHub Pages, branch gh-pages — terverifikasi live 6 Des ~11:47 WIB, index + bundle HTTP 200)
- GitHub repo: https://github.com/syahruali24/tailradar (publik, commit 9389d14)
- Akun X untuk tag di deskripsi video: @alvinramadhan67

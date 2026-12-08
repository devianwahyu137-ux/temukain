# Security Triage & Final Review — Temu Kain Public V2 (R02 → R10)

- **Tanggal Finalisasi (R10):** 2026-12-08
- **Status:** PASS — `0` kerentanan terlapor pada `npm audit --omit=dev --json` dan `npm audit --json`, serta `0` temuan kebocoran pada pemindaian artifak `dist/`.

## 1. Inventaris Versi & Dependensi Aktual

- **Runtime:** Node.js `v26.3.0`, npm `11.16.0`
- **Production Dependency (`package.json`):**
  - `astro`: `^7.4.14` (terpasang di `package-lock.json`: `7.4.14`)
- **Transitive Dependensi Utama Build/Image:**
  - `sharp`: `0.35.6`
  - `zod`: `4.6.7`
- **Dev Dependencies (`package.json`):**
  - `@astrojs/check`: `^0.9.12` (terpasang `0.9.12`)
  - `typescript`: `^5.8.0`
  - `lucide-static`: `^1.89.0` (ISC — ikon SVG build-time)
  - `simple-icons`: `^16.40.0` (CC0-1.0 — ikon SVG build-time; kepatuhan merek dagang masing-masing pemilik)
  - `@fontsource/cormorant-garamond` & `@fontsource/plus-jakarta-sans`: `^5.3.1` (SIL OFL-1.1 — WOFF2 self-hosted di `dist/_astro/`)

## 2. Hasil `npm audit` Aktual (R10)

- `npm audit --omit=dev --json`: `0` advisory (`info: 0, low: 0, moderate: 0, high: 0, critical: 0` dari `186` production dependencies).
- `npm audit --json`: `0` advisory (`info: 0, low: 0, moderate: 0, high: 0, critical: 0` dari `365` total dependencies: `186` prod, `79` dev, `101` optional).
- Catatan riwayat advisory awal R01 (`astro <= 7.4.6` / rantai `esbuild`, `sharp`, `zod`): sudah diselesaikan pada `astro@7.4.14`, `sharp@0.35.6`, dan `zod@4.6.7` tanpa menjalankan `npm audit fix --force`.

## 3. Evaluasi Mode Statis, Risiko Tersisa & Supply-Chain

- **Yang Dikurangi Mode Statis (`output: 'static'`):** Tidak ada runtime Node server publik, tidak ada SSR request parsing, tidak ada sesi login/admin, dan tidak ada akses runtime ke database/repo privat `kainops`.
- **Risiko yang Tetap Ada Meskipun Statis (Tidak Dianggap Bebas Risiko):**
  1. **Build-time & dependency supply chain:** Kerentanan baru di `astro`, `vite`, `sharp`, atau skrip build lokal tetap berdampak saat kompilasi/CI; mitigasi: kunci versi via `package-lock.json` dan ulangi `npm audit --omit=dev --json` sebelum rilis maupun pembaruan berkala.
  2. **Sanitasi data katalog statis:** Data JSON yang diimpor tetap divalidasi ketat di `src/utils/catalog-validator.ts` (allowlist field, blokir nested key privat/kredensial, blokir HTML/`<script>`, blokir URL eksternal & path traversal, blokir ID `TEST-*`/`DEMO-*`) dan hasil build dipindai ulang lewat `node scripts/scan-dist.mjs`.

## 4. Evaluasi Security Headers (`public/_headers`)

```text
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'none'
```

- **Evaluasi & Risiko Sisa Header:**
  - `font-src 'self'` dan `connect-src 'self'` memastikan font WOFF2 serta aset dilayani eksklusif dari origin sendiri dan menolak skrip pelacak eksternal pihak ketiga.
  - `'unsafe-inline'` pada `style-src` dan `script-src` masih dibutuhkan karena Astro menghasilkan `<style>` terlingkup, `<script type="application/ld+json">`, serta inline hydration script kecil (`~1 KB` gzip). Penghapusan `'unsafe-inline'` dapat dipertimbangkan pada iterasi lanjutan bila mengadopsi script hash atau eksternalisasi total modul Astro.
  - `public/_headers` aktif otomatis di hosting Cloudflare Pages/Workers Static Assets setelah deployment produksi; server preview lokal (`astro preview`) tidak meniru enforcement header Cloudflare secara langsung.

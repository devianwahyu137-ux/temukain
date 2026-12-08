# Release Checklist & Handoff — Temu Kain Public V2

- **Status Staging Release Gate (R11):** **PASS** (`npm run check`, `npm run build`, `node scripts/scan-dist.mjs`, `npm test` 63/63, preview HTTP & Chromium QA lolos)
- **Status Production Release Gate (R11):** **NO-GO** — Menunggu verifikasi minimal satu kanal pemesanan (WhatsApp diutamakan), `productionUrl` `https://`, approval owner, serta UAT singkat pada perangkat iOS Safari & Android Chrome fisik.

## 1. Status Blocker & Non-Blocker

Lihat detail di `docs/missing-inputs.md` dan `docs/link-verification.md`:
- **Production Release Blocker:**
  1. Verifikasi aktif WhatsApp (`https://wa.me/628813858262` / `08813858262`) di `src/config/business.ts` (`status: 'verified'`).
  2. Verifikasi `productionUrl` (`https://...`) di `src/config/business.ts` (`status: 'verified'`) — otomatis mencabut `noindex`, mengaktifkan `<link rel="canonical">`, `Allow: /` di `robots.txt`, serta menerbitkan `sitemap.xml`.
  3. UAT singkat perangkat fisik owner + persetujuan eksplisit deploy produksi.
- **Non-Blocker (Aman Tetap Menyusul):**
  - Instagram `@temukain_` (sangat disarankan), Facebook, TikTok, pin Google Maps, foto workshop/produk/referensi jahit, dan ekspor katalog sanitized `kainops` (mode kategori-only V2 diizinkan rilis).

## 2. Arsip Aset Publik & Master

- **Master (Tidak Diubah):**
  - `brand-assets/logo utama.png` (1254 × 1254 px)
  - `brand-assets/logo breakdown 1.png` (1448 × 1086 px)
- **Aset Publik Turunan Proporsional & Font Self-Hosted:**
  - `public/brand/temu-kain-logo-horizontal.{avif,webp,png}` (566 × 118 px)
  - `public/brand/temu-kain-logo.{avif,webp,png}` (600 × 600 px) & `temu-kain-logo-sm.{avif,webp,png}` (240 × 240 px)
  - `public/brand/temu-kain-icon.{avif,webp,png}` (198 × 198 px)
  - `public/favicon.png` (64 × 64 px) & `public/brand/temu-kain-og.png` (1200 × 630 px)
  - `@fontsource/cormorant-garamond` & `@fontsource/plus-jakarta-sans` (WOFF2 dibundel lokal di `dist/_astro/`)

## 3. Checklist Pra-Rilis Owner & QR Final

- [ ] **UAT Perangkat Fisik (iPhone Safari, Android Chrome, & In-App Browser IG/TikTok):**
  - [ ] Buka beranda `/` (scan link preview), pastikan harga (`Rp120.000`, `Rp110.000`, `Rp80.000`, `Rp70.000`, `Rp60.000`, `Rp230.000`) terbaca tanpa geser horizontal.
  - [ ] Buka menu drawer mobile, jelajahi `/koleksi`, `/jahit`, `/tentang`, `/agenda`, dan `/kontak#lokasi`, uji tombol **Salin Alamat** serta tombol **Back/Forward** browser.
  - [ ] Jika katalog produk aktif nanti: uji kolom cari & keyboard virtual di ponsel.
- [ ] Uji nomor WhatsApp `08813858262` dari iPhone & Android, pastikan pesan diterima di HP operasional, lalu ubah `status: 'verified'` di `src/config/business.ts`.
- [ ] Verifikasi profil Instagram `@temukain_` (dan isi Facebook/TikTok/Maps bila siap), lalu ubah statusnya ke `'verified'`.
- [ ] Isi `links.productionUrl` ke domain `https://` final dengan `status: 'verified'`.
- [ ] Jalankan validasi ulang: `npm run check && npm run build && node scripts/scan-dist.mjs && npm test`.
- [ ] Deploy static `./dist` ke hosting yang disetujui (`docs/deploy-guide.md`) dan pastikan HTTPS aktif, `_headers` diterapkan, serta `robots.txt` / `sitemap.xml` / `noindex` sesuai.
- [ ] Jalankan pembuatan & uji QR cetak final (bukan QRIS, quiet zone `>= 4` modul, kontras hitam di atas putih, uji scan fisik di 22 mm kartu nama, A6 display, dan X-banner pada iOS/Android — cakupan R12).

# Temu Kain Public

Website digital storefront dan multilink publik untuk **Temu Kain** (`Batik · Lurik · Jahit`).

Project ini berdiri independen dari aplikasi privat `kainops` (`../TEMU KAIN Internal`), menggunakan pendekatan static website tanpa database, login, atau payment gateway.

## Tech Stack

- **Framework:** Astro (static output) + TypeScript (`strict`)
- **Runtime / Package Manager:** Node.js v26.3.0 / npm (`package-lock.json`)
- **Testing:** Node.js built-in test runner (`node --test`) + `astro check`

## Struktur Direktori

```text
├── brand-assets/        # Aset logo master asli (tidak dimodifikasi, tidak masuk dist/)
├── docs/                # Dokumentasi progress & daftar input yang belum tersedia
├── public/brand/        # Salinan logo teroptimasi proporsional untuk output publik
├── src/
│   ├── config/          # Konfigurasi bisnis terpusat (src/config/business.ts)
│   ├── data/            # Data katalog publik (Task 04 / 08)
│   ├── layouts/         # Layout dasar (Task 02)
│   ├── components/      # Komponen UI (Task 02+)
│   ├── pages/           # Halaman statis Astro
│   └── styles/          # Design tokens & stylesheet (Task 02)
└── tests/               # Unit & sanity tests
```

## Perintah Pengembangan

```bash
npm run dev       # Menjalankan dev server lokal (default port 4321)
npm run start     # Alias astro dev --port 4321
npm run check     # Typecheck Astro & TypeScript
npm run build     # Build static output ke dist/
npm run preview   # Preview hasil build produksi secara lokal
npm test          # Menjalankan test suite di tests/
```

## Identitas Visual & Aset Logo

- **Master Logo:**
  - `brand-assets/logo utama.png` — 1254 × 1254 px (PNG, RGB)
  - `brand-assets/logo breakdown 1.png` — 1448 × 1086 px (PNG, RGB, brand guideline)
- **Salinan Publik:** `public/brand/temu-kain-logo.png` — 600 × 600 px (resize proporsional dari master tanpa redraw, recolor, crop, atau perubahan tipografi).
- **Palet Warna:** Deep Forest `#293E35`, Natural Cotton `#F3EBDD`, Soga Brown `#79563D`, Antique Gold `#B79A67`.
- **Tipografi Target:** Cormorant Garamond (editorial) & Plus Jakarta Sans (isi).

## Panduan Owner Mengaktifkan Tautan Kontak & Media Sosial

1. Buka `src/config/business.ts` pada bagian `links`.
2. Isi `value` dengan URL `https://` resmi yang sudah diuji:
   - WhatsApp: `https://wa.me/628813858262` (format internasional tanpa tanda `+`).
   - Instagram: `https://www.instagram.com/temukain_/`.
   - Facebook / TikTok / Google Maps / `productionUrl`: isi sesuai akun atau pin lokasi resmi.
3. Ubah `status` dari `'pending'` atau `'pending_verification'` menjadi `'verified'` hanya untuk tautan yang sudah dipastikan aktif.
4. Jalankan verifikasi sebelum deployment:
   ```bash
   npm run check && npm run build && npm test
   ```

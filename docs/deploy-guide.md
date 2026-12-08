# Panduan Hosting Gratis, Deployment & QR — Temu Kain Public V2

Status saat ini: **Menunggu verifikasi WhatsApp `08813858262`, penetapan `productionUrl` (`https://`), UAT perangkat fisik owner, dan persetujuan eksplisit deploy** (`docs/public-v2-qa.md`). Jangan menjalankan `git push`, `wrangler deploy`, atau pembelian domain sebelum owner menyetujui.

## 1. Pilihan Hosting Gratis (Statis & Independen)

- **Default:** Cloudflare Workers Static Assets (`wrangler.jsonc`, `assets.directory = "./dist"`, `not_found_handling = "404-page"`, tanpa DB/KV/D1/R2 binding).
- **Alternatif:** Cloudflare Pages (build command: `npm run build`, output directory: `dist`).
- **Pemisahan Preview vs Production:**
  - Preview (`*.workers.dev` / preview deployment) wajib menjaga `links.productionUrl.status` pada `'pending'` di `src/config/business.ts` agar `<meta name="robots" content="noindex, nofollow">` dan `Disallow: /` di `robots.txt` tetap aktif serta `sitemap.xml` tidak terbit.
  - Domain produksi dan sub-domain terpisah dari aplikasi privat (`kainops`); jangan menyisipkan kredensial, token Cloudflare, atau API key ke repository atau dokumen ini.

## 2. Langkah Deployment Preview & Production (Dengan Persetujuan Owner)

1. **Verifikasi Lokal Sebelum Upload:**
   ```bash
   npm run check && npm run build && node scripts/scan-dist.mjs && npm test
   ```
2. **Saat Siap Go-Live Produksi:**
   - Pastikan minimal **WhatsApp** (`08813858262`) sudah berstatus `'verified'` di `src/config/business.ts` (Instagram `@temukain_` sangat disarankan).
   - Isi `links.productionUrl` dengan domain `https://` produksi final dan ubah `status: 'verified'`.
   - Build ulang: `src/pages/robots.txt.ts` dan `src/pages/sitemap.xml.ts` otomatis mengizinkan crawling (`Allow: /` + `Sitemap:`), mengaktifkan `<link rel="canonical">`, mencabut `noindex`, serta mengecualikan `/preview-komponen`.
3. **Verifikasi Pasca-Deploy Produksi:**
   - Pastikan HTTPS valid, ke-6 rute (`/`, `/koleksi`, `/jahit`, `/tentang`, `/agenda`, `/kontak`) + `/robots.txt` + `/sitemap.xml` mengembalikan HTTP `200`, dan rute acak merender `404.html` (`404`).
   - Periksa `Cache-Control`, header keamanan (`public/_headers`), `canonical`, gambar OG `1200×630`, tautan eksternal terverifikasi, serta uji tampilan langsung di iPhone Safari dan Android Chrome.

## 3. QR Code Cetak & Pengalihan Domain (`_redirects`)

- **Sebelum `productionUrl` terverifikasi (Placeholder Saja):**
  ```bash
  node scripts/generate-qr.mjs --placeholder
  ```
  Menghasilkan `qr-output/qr-placeholder.svg` (wireframe tata letak non-scannable bertanda *PLACEHOLDER*, bukan QRIS). Jangan pernah mencetak QR yang mengarah ke URL preview atau domain tebakan.
- **Setelah Domain Produksi Aktif & Lulus Uji:**
  ```bash
  node scripts/generate-qr.mjs
  ```
  - Parameter kampanye opsional tanpa PII diizinkan bila stabil (`utm_source`, `utm_medium`, `utm_campaign`), dan skrip otomatis menolak query lain, nomor telepon, nama, atau email.
  - Cetak SVG/PNG resolusi tinggi berwarna hitam di atas putih (`#000000` / `#FFFFFF`), **quiet zone minimal 4 modul**, tanpa distorsi rasio, tanpa overlay logo di tengah modul, dan diberi keterangan **bukan QRIS**.
  - Lakukan **uji scan digital dan proof cetak** pada iOS & Android untuk ukuran **22 mm (kartu nama)**, **A6 display**, dan **X-banner** sebelum cetak massal.
- **Bila Domain Berubah di Masa Depan:** Pertahankan domain lama selama mungkin dengan aturan redirect `301` pada `public/_redirects` Cloudflare (mis. `https://domain-lama.tld/* https://domain-baru.tld/:splat 301`) agar QR cetak lama tidak mati.

## 4. Kebijakan Analytics & Privasi

- Tidak ada skrip pelacak atau analytics pihak ketiga di V2 tanpa persetujuan eksplisit owner (`_headers` membatasi `connect-src 'self'`).
- Bila analytics ringan disetujui di masa depan, dilarang merekam isi pesan WhatsApp, nama, nomor telepon, atau PII pelanggan.

## 5. Rollback Cepat

- **Cloudflare Workers / Pages:** Gunakan menu *Rollback to previous deployment* pada dashboard Cloudflare atau `npx wrangler rollback`.
- **Konfigurasi/Katalog Lokal:** `git checkout -- src/config/business.ts src/data/catalog.json && npm run check && npm run build && node scripts/scan-dist.mjs && npm test`.

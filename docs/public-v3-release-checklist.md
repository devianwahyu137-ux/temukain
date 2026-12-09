# Checklist Rilis Produksi — Temu Kain Public V3

**Target Origin Saat Ini:** `https://temukain.vercel.app/` *(wajib konfirmasi/keputusan paket komersial sebelum deploy & cetak QR massal)*
**Opsi Hosting Tersedia:** Vercel (`vercel.json` — butuh paket komersial seperti **Pro**) & Cloudflare Workers Static Assets (`wrangler.jsonc` — **Free** mengizinkan penggunaan komersial statis)

---

## 1. Local Implementation Readiness — **GO**

- [x] `src/config/business.ts` terisi tautan resmi `owner_provided` (`whatsapp`, `instagram`, `facebook`, `tiktok`, `googleMaps`, `productionUrl`).
- [x] Google Maps Search & Petunjuk Arah memakai query terverifikasi `Surya Tailor (Temu Kain), Wonosari, Gunungkidul` (+ `Alun-Alun Wonosari, Gunungkidul` untuk CFD) sehingga tidak mengarah ke daftar umum maupun POI gereja tetangga.
- [x] Homepage `/` berfungsi sebagai Editorial Digital Storefront & Multilink (`MultilinkHub`), floating WhatsApp terungkap hanya saat scroll melewati header (bebas tumpukan di atas lipatan & dimatikan di `/kontak`), dan `0px` overflow di `100%` maupun `200%` penskalaan teks (`390×844` & desktop).
- [x] `npm run check` (`0 errors`, `0 warnings`, `1 hint` fallback clipboard).
- [x] `npm run build` (`465ms`, 8 halaman statis, `robots.txt Allow: /`, `sitemap.xml`, tanpa `/preview-komponen`).
- [x] `node scripts/scan-dist.mjs` (`0 findings`) & `npm test` (`68/68` lulus dengan integritas assertion terjaga).
- [x] `npm audit --json` & `npm audit --omit=dev --json` (`0` vulnerabilities).
- [x] Chrome CSP preview (`vercel.json` headers aktif) mencatat `0` pelanggaran CSP & `0` console error pada seluruh rute.
- [x] Dual decode QR SVG (`1024×1024` rendered, quiet zone 5 modul) & PNG (`1248×1248`) di `qr-output/` valid ke `https://temukain.vercel.app/`.

---

## 2. Production Deployment Readiness — **NO-GO (Menunggu Owner)**

- [ ] **Keputusan Kepatuhan Hosting Komersial Owner:** Pastikan akun Vercel untuk `https://temukain.vercel.app/` memakai paket **Pro** (`$20/bln`) untuk bisnis komersial **atau** setujui migrasi output `./dist` ke **Cloudflare Workers Static Assets** (`$0/bln` komersial diizinkan).
- [ ] **Persetujuan Eksplisit Git Push & Deploy:** Tidak ada push ke `origin/main` maupun deployment produksi yang dijalankan tanpa konfirmasi owner.
- [ ] **Verifikasi Live HTTP Pasca-Deploy:**
  - `GET /`, `/koleksi`, `/jahit`, `/kontak`, `/tentang`, `/agenda`, `/robots.txt`, `/sitemap.xml` → `200`.
  - Canonical HTML, `og:image` `1200×630`, dan header keamanan (`CSP`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`) sesuai konfigurasi.
  - `GET /preview-komponen` & rute acak → `404` (`404.html`, `noindex, nofollow`).

---

## 3. Real-World Business & QR-Print Readiness — **NO-GO (Menunggu Deploy & Aksi Owner)**

- [ ] **Klaim & Lengkapi Google Business Profile `Surya Tailor (Temu Kain)`:** Klik `Klaim bisnis ini`, perbarui nomor telepon ke WhatsApp `08813858262`, isi URL situs web, kategori Toko Kain/Batik + Penjahit, jam buka, & foto workshop/kain asli.
- [ ] **UAT Perangkat Nyata Owner (iPhone Safari / WebKit, Android Chrome, Browser IG & TikTok):**
  - [ ] Uji ketuk langsung tombol WhatsApp hingga jendela chat ke `08813858262` terbuka & pesan dapat diterima.
  - [ ] Uji buka `@temukain_` (IG), tautan share Facebook (termasuk di perangkat non-login), `@temu.kain` (TikTok), serta **Cari Lokasi** & **Petunjuk Arah** Google Maps hingga rute tiba tepat di workshop.
  - [ ] Uji **Salin Alamat** & **Salin Nomor** di `/kontak`.
- [ ] **Finalisasi & Uji Cetak QR Fisik (Setelah URL Permanen Disetujui & Live):**
  - [ ] Gunakan QR SVG/PNG hitam-putih high-contrast (minimal 4 modul quiet zone, tanpa logo overlay, bertanda bukan QRIS) yang mengarah ke URL komersial final (`temukain.vercel.app` jika Pro aktif, atau URL final baru bila migrasi).
  - [ ] Uji scan proof cetak (`22 mm` kartu nama, `A6` meja, `X-banner`) dengan kamera iOS & Android nyata sebelum cetak massal.

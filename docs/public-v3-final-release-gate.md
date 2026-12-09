# Final Release Gate Report — Temu Kain Public V3

**Tanggal Audit:** 2026-12-09
**Target Origin Produksi Terkonfigurasi:** `https://temukain.vercel.app/`
**Lingkungan Audit:** Repo lokal `/Users/devianwahyu/Downloads/Temu Kain/Temu Kain Multilink` · Node `v26.3.0` · Chrome DevTools pada preview ber-header `vercel.json` (`http://127.0.0.1:4323`)

---

## 1. Status Release Gate Independen (Tiga Keputusan Terpisah)

| Gate | Status | Ringkasan Bukti & Alasan |
|---|---|---|
| **1. Local Implementation Readiness** | **GO** | Seluruh kode, keamanan statis, build, `68/68` unit test, dual decode QR SVG+PNG, CSP tanpa pelanggaran di Chrome, tautan Google Maps akurat ke *Surya Tailor (Temu Kain)*, scroll-reveal floating WhatsApp, dan `0px` horizontal overflow pada `16px` maupun penskalaan `200%` (`32px`) di desktop dan mobile telah lulus lokal. |
| **2. Production Deployment Readiness** | **NO-GO** *(Conditional on Owner Hosting Decision & Approval)* | Dilarang push/deploy tanpa izin eksplisit owner, **dan** status paket akun Vercel owner untuk `https://temukain.vercel.app/` belum dapat diverifikasi dari workspace (`vercel` CLI / `.vercel` tidak ada). Karena **Vercel Hobby melarang penggunaan komersial**, owner wajib memastikan memakai **Vercel Pro (`$20/seat/bln`)** atau menyetujui migrasi hosting statis gratis komersial (seperti **Cloudflare Workers Static Assets** / `wrangler.jsonc`) sebelum publish produksi. |
| **3. Real-World Business & QR-Print Readiness** | **NO-GO** | **Belum siap untuk cetak QR massal.** Wajib menunggu: (a) keputusan hosting komersial & URL permanen final yang disetujui, (b) live deploy + verifikasi HTTP produksi, (c) UAT langsung pada iPhone Safari, Android Chrome, browser in-app Instagram/TikTok untuk memastikan pesan WA `08813858262`, profil IG/FB/TikTok, & pin Maps berjalan mulus, (d) klaim & pembaruan profil Google Business *Surya Tailor (Temu Kain)*, serta (e) uji scan fisik proof cetak sebelum produksi massal. |

---

## 2. Defek Terkonfirmasi yang Ditemukan & Diperbaiki Saat Final Release Gate

1. **Tautan Google Maps Search & Petunjuk Arah Meleset ke Daftar Umum / Gereja Tetangga (`GBI Miracle Service`):**
   - *Akar Masalah:* Query awal memakai Plus Code & alamat penuh (`2J97+469, Wukirsari, Baleharjo...`) tanpa nama tempat. Pada uji nyata owner & Chrome, Google Maps **Search** membuka daftar hasil di Wukirsari alih-alih kartu bisnis, sedangkan **Directions** memetakan tujuan ke POI terdekat (`GBI (Gereja Bethel Indonesia) Miracle Service Wonosari`).
   - *Perbaikan ([`src/config/business.ts`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/config/business.ts), [`src/utils/links.ts`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/utils/links.ts)):* Menggunakan `WORKSHOP_MAPS_QUERY = "Surya Tailor (Temu Kain), Wonosari, Gunungkidul"` sebagai query Search dan tujuan Directions default (teruji langsung di Chrome membuka kartu **`Surya Tailor (Temu Kain)`** · `Penjahit` dan merutekan **`Lokasi Anda -> Surya Tailor (Temu Kain)`**). Untuk event CFD digunakan `"Alun-Alun Wonosari, Gunungkidul"`. Helper Plus Code (`%2B`) tetap dipertahankan terpisah untuk variasi alamat/copy.
2. **Duplikasi & Penghalangan Visual Floating WhatsApp di Atas Layar Mobile:**
   - *Akar Masalah:* Pada layar mobile/tablet `scrollY = 0`, `.tk-floating-wa` selalu tampak menumpuk kartu `MultilinkHub` (`320px`/`390px`), `/koleksi`, dan tombol WhatsApp pada `/kontak`, padahal `Header` sudah menampilkan pill `Chat`.
   - *Perbaikan ([`src/layouts/BaseLayout.astro`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/layouts/BaseLayout.astro), [`src/pages/kontak.astro`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/pages/kontak.astro)):* Menonaktifkan total tombol mengambang di `/kontak` (`hideFloatingWhatsapp`) dan mengubah perilaku tombol mengambang pada halaman lain agar hanya muncul (`is-visible`) setelah pengunjung menggulir melewati header via `IntersectionObserver`. Terbukti `visibility: hidden` di `scrollY = 0`, muncul mulus setelah scroll, dan tetap memberi jarak bersih `+24.09px` di atas hak cipta footer.
3. **Overflow Horizontal saat Penskalaan Teks 200% (`32px`) di Mobile `390×844`:**
   - *Akar Masalah:* Grid `.tk-category-grid` / `.tk-cat-grid` memakai breakpoint `rem` tetap 2 kolom dan `.tk-cat-entry-price` / `.tk-btn` / `.tk-copy-btn` memicu overflow (`+143px` di `/` & `/koleksi`, `+157px` di `/kontak`) saat root font diperbesar 200%.
   - *Perbaikan ([`ProductCategory.astro`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/components/ProductCategory.astro), [`ButtonLink.astro`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/components/ButtonLink.astro), [`index.astro`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/pages/index.astro), [`koleksi.astro`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/pages/koleksi.astro), [`kontak.astro`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/pages/kontak.astro), [`EventBanner.astro`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/components/EventBanner.astro)):* Memakai `repeat(auto-fit, minmax(min(100%, 10rem), 1fr))` agar grid mempertahankan 2 kolom (`171px 171px`) pada `16px` namun otomatis turun ke 1 kolom pada `32px`, `minmax(0, 1fr)` pada `.tk-grid-2`, serta `flex-wrap: wrap; max-width: 100%; overflow-wrap: anywhere` pada tombol/harga. Re-test Chrome mengonfirmasi **`0px` overflow (`390/390`) pada `/` , `/koleksi/`, `/jahit/`, `/kontak/`, `/tentang/`, dan `/agenda/` di 100% dan 200%**.
4. **Badge Logo di `/tentang` ([`src/pages/tentang.astro`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/pages/tentang.astro)):**
   - Menghapus `harmonize={false}` agar `.tk-logo--harmonize` (`mix-blend-mode: multiply`) aktif; latar krem emblem kini menyatu lebih halus namun masih tampak sebagai lencana membulat hangat karena warna dasar file gambar asli sedikit lebih pekat dari kartu (bukan error layout).
5. **Penguatan Integritas Suite Uji ([`tests/`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/tests)):**
   - Mengaudit seluruh diff `tests/` terhadap `HEAD` (`606745b`) untuk memastikan penyesuaian V2 -> V3 tidak melemahkan penjagaan keamanan/privasi/aturan bisnis. Menambahkan kembali/memperkuat pengujian pada:
     - [`tests/config.test.mjs`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/tests/config.test.mjs): uji batas langsung `isPublicLinkReady()` untuk status `pending`, `pending_verification`, `enabled: false`, `http://`, dan `null`.
     - [`tests/r07-pages.test.mjs`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/tests/r07-pages.test.mjs): mengganti pengecekan `/kontak#lokasi` pada `/tentang` & `/agenda` dengan verifikasi URL Google Maps langsung (`Surya Tailor (Temu Kain)` dan `Alun-Alun Wonosari, Gunungkidul`).
     - [`tests/r10-seo-perf-security.test.mjs`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/tests/r10-seo-perf-security.test.mjs): menolak **semua** `<link href="https?://...">` di luar origin `https://temukain.vercel.app/` (bukan hanya `rel="stylesheet"`).
     - [`tests/r12-deploy-qr.test.mjs`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/tests/r12-deploy-qr.test.mjs): mengembalikan guard anti-URL-asli pada SVG placeholder, uji CLI QR nyata secara non-kondisional di direktori sementara, dan guard anti-instruksi usang pada `docs/deploy-guide.md`.
     - [`tests/v3-storefront-multilink.test.mjs`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/tests/v3-storefront-multilink.test.mjs): memverifikasi anchor floating WA absen dari `/kontak/index.html` serta Search + Directions Maps mengarah tepat ke *Surya Tailor (Temu Kain)*.

---

## 3. Audit Keamanan Dependensi & Kebocoran Repo

- **Mengapa 5 Advisory Baseline Menjadi 0:** Commit `HEAD` (`606745b`) sudah memperbarui rantai build dari `astro@5.x` (R01–Task 10) ke **`astro@7.4.14`** bersama **`sharp@0.35.6`** dan **`zod@4.6.7`** (sejalan dengan `docs/public-v2-security.md`). Tidak ada perubahan `package.json` maupun `package-lock.json` selama V3 (`git diff HEAD -- package.json package-lock.json` kosong).
- **Hasil Audit Terpisah Terbaru:**
  - Full audit (`npm audit --json`): **`0` vulnerabilities** (`365` total deps: `186` prod, `79` dev, `101` optional).
  - Prod audit (`npm audit --omit=dev --json`): **`0` vulnerabilities** (`186` prod deps).
- **Audit Kebocoran & Secrets:**
  - `node scripts/scan-dist.mjs`: **`0 findings`** pada `13` artifak `dist/`.
  - `grep` pada `src/`, `public/`, `scripts/`, `vercel.json`, `wrangler.jsonc`, `qr-output/`, dan `dist/`: nol kredensial API, token Supabase, key privat, PII pelanggan, data HPP/margin, maupun jalur pengguna lokal. *(Catatan transparan: dokumen markdown di `docs/` menyimpan tautan kerja `file:///Users/devianwahyu/...` dan tidak ikut masuk ke build produksi `dist/`.)*

---

## 4. Kepatuhan Hosting Komersial (`vercel.json` vs Alternatif Gratis Komersial)

- **Temuan Kepatuhan Vercel:** Dokumentasi resmi Vercel (*Hobby Plan / Fair Use & Legal Terms*) menyatakan **paket Vercel Hobby terbatas hanya untuk penggunaan personal dan non-komersial**. Situs usaha komersial, pemasaran bisnis, atau aplikasi yang menghasilkan pendapatan (termasuk etalase toko kain & jasa jahit komersial Temu Kain) **wajib menggunakan paket berbayar Vercel Pro (`$20/bln per seat`)** atau Enterprise. Dari lingkungan lokal ini, paket akun aktif untuk `https://temukain.vercel.app/` **tidak dapat diperiksa** (tidak ada `.vercel` maupun `vercel` CLI terotentikasi).

| Kriteria | Vercel Hobby (Gratis) | Vercel Pro (Berbayar) | Cloudflare Workers Static Assets (Gratis) | Netlify Free |
|---|---|---|---|---|
| **Izin Penggunaan Komersial** | **DILARANG** (khusus personal / non-komersial) | **DIIZINKAN** | **DIIZINKAN** | **DIIZINKAN** |
| **Biaya Bulanan** | `$0` (bukan untuk bisnis) | `$20 / seat / bulan` (termasuk `$20` kredit pemakaian) | **`$0 / bulan`** untuk aset statis murni | `$0 / bulan` (Personal berbayar `$9/bln`, Pro `$20/bln`) |
| **Kuota / Batas Resmi** | Hard cap (100 GB transfer, 100 deploy/hari) | 1 TB transfer & 1M CDN requests baseline, 6.000 deploy/hari | **Request & penyimpanan aset statis gratis & tak terbatas** (`<= 20.000` file, maks. `25 MiB`/file) | **300 kredit/bln hard cap** (~15 GB bandwidth atau ~20 prod deploy/bln; situs di-pause saat habis) |
| **Kesesuaian Repo Saat Ini** | — (terkendala syarat komersial) | Siap (`vercel.json`), URL `https://temukain.vercel.app/` langsung tetap | **Siap pakai** ([`wrangler.jsonc`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/wrangler.jsonc) + [`public/_headers`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/public/_headers) sudah tersedia!) | Perlu file header/redirect Netlify tambahan jika dipindah |
| **Dampak ke URL / QR Permanen** | Risiko penonaktifan komersial jika terus dipakai | `https://temukain.vercel.app/` tetap aman | Ganti URL default menjadi `*.workers.dev` atau domain custom sendiri (mis. `temukain.id`) — **QR harus digenerate ulang jika URL berubah** | Ganti ke `*.netlify.app` / domain custom (QR harus digenerate ulang jika URL berubah) |

**Rekomendasi Arsitektur:** Sebelum mencetak QR permanen, owner memutuskan salah satu:
1. Jika ingin **tetap di `https://temukain.vercel.app/`**, pastikan akun Vercel proyek tersebut berada pada paket **Vercel Pro** (atau paket komersial resmi yang berlaku); **atau**
2. Jika ingin **tetap $0/bulan secara legal untuk bisnis**, deploy output statis `./dist` ke **Cloudflare Workers Static Assets** (`npx wrangler deploy` dengan `wrangler.jsonc` & `public/_headers`), perbarui `links.productionUrl` ke domain final pilihan (idealnya domain milik sendiri seperti `.id` / `.com` atau `*.workers.dev`), baru generate QR final.

---

## 5. Ringkasan Panduan Mengisi Google Maps *Surya Tailor (Temu Kain)*

Karena pada tangkapan layar owner listing `Surya Tailor (Temu Kain)` masih menampilkan status **`Klaim bisnis ini`**, gambar ilustrasi biru kosong, serta nomor lama `0818-0263-2974`, berikut langkah yang harus dilakukan **langsung oleh pemilik usaha** (tidak diubah oleh sistem tanpa otorisasi terpisah):
1. Klik **`Klaim bisnis ini`** di halaman Google Maps `Surya Tailor (Temu Kain)` (atau masuk melalui [Google Business Profile](https://business.google.com)) lalu selesaikan metode verifikasi Google yang diminta.
2. Setelah akun terverifikasi sebagai pengelola resmi:
   - Perbarui **nomor telepon** menjadi **`08813858262`** (WhatsApp Business resmi Temu Kain).
   - Tambahkan **kategori sekunder** (selain `Penjahit`): seperti *Toko Batik* / *Toko Kain* agar pencarian `"kain batik wonosari"` atau `"lurik gunungkidul"` ikut mendeteksi lokasi Anda.
   - Isi **Situs web** ke URL produksi final (`https://temukain.vercel.app/` atau URL baru bila migrasi) beserta tautan media sosial.
   - Unggah **foto asli berizin**: foto tampak depan workshop/papan nama dari sisi jalan/Gg. 1, foto area jahit rapi, dan foto kain batik & lurik asli (menggantikan kotak biru default).
   - Lengkapi **jam buka aktual**, **deskripsi singkat usaha**, serta fitur **Produk/Layanan** dengan kisaran layanan jahit & harga kain resmi agar kartu tidak kosong.

---

## 6. Keterbatasan Lokal yang Tidak Dapat Disimulasikan

1. **Automated WebKit Headless:** `playwright` CLI dan `PyObjC WebKit` tidak terpasang, dan kompiler `swiftc` lokal (`Swift 6.3.1`) tidak cocok dengan SDK sistem (`Swift 6.3`), ditambah kapasitas disk sistem yang sangat ketat (`117 MiB` tersedia pada `/System/Volumes/Data`). Verifikasi render Apple WebKit nyata wajib dijalankan lewat **UAT iPhone Safari fisik**.
2. **Header HTTP Produksi Langsung & Lighthouse CLI:** Diuji secara lokal melalui server preview Python yang menerapkan header persis `vercel.json` di `http://127.0.0.1:4323` (`0` pelanggaran CSP), namun header edge aktual di Vercel/Cloudflare dan metrik field nyata (`INP p75`, Lighthouse CLI) baru dapat diukur sesudah URL live di-deploy atas persetujuan Anda.
3. **Verifikasi Akun Pihak Ketiga Nyata:** Sistem tidak mengirim pesan WhatsApp maupun login ke akun IG/FB/TikTok agar tidak menimbulkan interaksi palsu; status akun nyata wajib dicek oleh owner sesuai `docs/public-v3-link-verification.md`.

---

## 7. Langkah Deployment Tepat (Setelah Persetujuan Owner)

- **Opsi A — Lanjut di Vercel (`https://temukain.vercel.app/` dengan Plan Komersial Sesuai Syarat):**
  1. Pastikan akun Vercel pada proyek berada pada plan komersial (`Pro` atau setara).
  2. Jalankan verifikasi pra-push: `npm run check && npm run build && node scripts/scan-dist.mjs && npm test`.
  3. Commit perubahan V3 & Final Gate di `main` (kecuali folder `qr-output/` yang diabaikan `.gitignore`) dan jalankan `git push origin main` setelah disetujui.
  4. Jalankan smoke test HTTP & UAT iPhone Safari / Android Chrome pada `https://temukain.vercel.app/`.
  5. Baru lakukan proof cetak & uji scan QR `qr-output/temu-kain-qr.{svg,png}`.

- **Opsi B — Migrasi Gratis Komersial ke Cloudflare Workers Static Assets:**
  1. Tentukan URL final Cloudflare (`*.workers.dev` atau domain custom) dan perbarui `businessConfig.links.productionUrl` di `src/config/business.ts`.
  2. Jalankan `npm run check && npm run build && node scripts/scan-dist.mjs && npm test`.
  3. Generate ulang QR target baru (`node scripts/generate-qr.mjs`) dan uji dekode ganda.
  4. Deploy folder `./dist` menggunakan `npx wrangler deploy` (konfigurasi [`wrangler.jsonc`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/wrangler.jsonc) & [`public/_headers`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/public/_headers) sudah tersedia).
  5. Jalankan smoke test HTTP, UAT iPhone Safari / Android Chrome, serta uji scan fisik QR sebelum cetak massal.

# Progress Log — Temu Kain Public

## Task 01 — Inisialisasi workspace & audit starter

- **Status:** PASS
- **Tanggal:** 2026-12-08

### Audit Workspace & Aset Brand
- **Workspace root:** `/Users/devianwahyu/Downloads/Temu Kain/Temu Kain Multilink` (terpisah dari sibling `../TEMU KAIN Internal`).
- **Git root:** `/Users/devianwahyu/Downloads/Temu Kain/Temu Kain Multilink` (diinisialisasi lokal dengan `git init`, belum ada remote/push).
- **Starter publik:** Tidak ada starter Astro/web sebelumnya; hanya paket prompt/aturan (`TEMU_KAIN_PUBLIC_RULES.md`, `business-config.example.json`, `README (5).md`, `TemuKain_Public_12_Task_Master.md`, `TemuKain_Public_12_Task_Prompt_Pack/`) dan dua file logo PNG di root.
- **Aset logo yang ditemukan:**
  1. `brand-assets/logo utama.png` (salinan identik dari `logo utama.png`): 1254 × 1254 px, PNG 8-bit RGB, non-interlaced, latar Natural Cotton (`#F3EBDD`).
  2. `brand-assets/logo breakdown 1.png` (salinan identik dari `logo breakdown 1.png`): 1448 × 1086 px, PNG 8-bit RGB, non-interlaced (brand guideline: Logo Utama, Logo Alternatif horizontal, Ikon/Simbol tenun, Tagline *"Dari kain menjadi cerita."*, Sales Line *"Pilih kainnya, kami jahitkan."*, Palet Warna `#293E35` / `#F3EBDD` / `#79563D` / `#B79A67`, Tipografi Cormorant Garamond & Plus Jakarta Sans, Inspirasi Pola).
  3. **Salinan publik teroptimasi:** `public/brand/temu-kain-logo.png` — 600 × 600 px (resize proporsional 1:1 dari `brand-assets/logo utama.png` tanpa redraw, recolor, crop, atau perubahan tipografi).

### Keputusan Teknis
- **Stack:** Astro `^5.7.0` (`output: 'static'`) + TypeScript `^5.8.0` (`strict`) + `@astrojs/check` `^0.9.4`.
- **Runtime & Package Manager:** Node.js `v26.3.0`, `npm` `11.16.0` dengan `package-lock.json`.
- **Testing:** Built-in `node --test` (tanpa menambah dependensi test eksternal).
- **Konfigurasi:** `src/config/business.ts` disusun berdasarkan `business-config.example.json` dengan helper `isPublicLinkReady()`; link `facebook`, `tiktok`, `googleMaps`, `productionUrl`, `catalogExternal`, `tailoringCatalogExternal`, `event.mapsUrl` tetap `null` / `pending`, sedangkan `whatsapp` dan `instagram` berstatus `pending_verification` dan belum dipublikasikan sebagai CTA aktif.
- **Perintah Start & Port:** `npm run dev` atau `npm run start` (`astro dev --port 4321`, port default `4321`).

### File yang Dibuat / Diubah
- `package.json`, `package-lock.json`
- `tsconfig.json`, `astro.config.mjs`, `.gitignore`
- `brand-assets/logo utama.png`, `brand-assets/logo breakdown 1.png`
- `public/brand/temu-kain-logo.png`
- `src/config/business.ts`, `src/pages/index.astro`
- `tests/config.test.mjs`
- `README.md`, `docs/missing-inputs.md`, `docs/progress.md`
- Direktori disiapkan: `src/components/`, `src/layouts/`, `src/styles/`, `src/data/`

### Hasil Pengujian Aktual
- `npm run check` (`astro check`): PASS — 5 files checked, 0 errors, 0 warnings, 0 hints.
- `npm run build` (`astro build`): PASS — static build selesai dalam 824ms, menghasilkan `dist/index.html` dan `dist/brand/temu-kain-logo.png`.
- `npm test` (`node --test tests/*.test.mjs`): PASS — 3/3 tests passed (`example config matches expected pending/null structure`, `brand master assets and proportional public logo exist`, `src/config/business.ts keeps pending links null and non-verified`).

### Blocker / Pending Inputs
- Lihat `docs/missing-inputs.md`: link `facebook`, `tiktok`, `googleMaps`, `productionUrl`, `catalogExternal`, `tailoringCatalogExternal` masih `null`/`pending`; `whatsapp` dan `instagram` berstatus `pending_verification`; font lokal Cormorant Garamond & Plus Jakarta Sans serta foto produk/workshop asli belum tersedia.

### Rollback
- Hapus file/direktori yang dibuat pada Task 01 (`package.json`, `package-lock.json`, `node_modules/`, `tsconfig.json`, `astro.config.mjs`, `.gitignore`, `.astro/`, `dist/`, `.git/`, `src/`, `public/`, `brand-assets/`, `docs/`, `tests/`, `README.md`) tanpa menyentuh file prompt/aturan/aset asli di root.

---

## Task 02 — Design system & komponen dasar

- **Status:** PASS
- **Tanggal:** 2026-12-08

### Audit Logo & Aset Turunan
- Master tetap tidak berubah di `brand-assets/logo utama.png` (1254 × 1254 px) dan `brand-assets/logo breakdown 1.png` (1448 × 1086 px).
- Salinan proporsional baru (resize 1:1 tanpa redraw/recolor/crop):
  - `brand-assets/logo utama.png` → `public/brand/temu-kain-logo-sm.png` (240 × 240 px)
  - `brand-assets/logo utama.png` → `public/favicon.png` (64 × 64 px)
- `public/brand/temu-kain-logo.png` (600 × 600 px) dari Task 01 dipertahankan.

### Keputusan Teknis
- **Tokens (`src/styles/tokens.css`) & Global (`src/styles/global.css`):** Palet Editorial Modern Heritage (`#293E35`, `#F3EBDD`, `#FAF6EE`, `#79563D`, `#B79A67`), Cormorant Garamond untuk heading (`h1–h3`) dan Plus Jakarta Sans untuk isi, dengan fallback sistem (`Georgia, serif` / `-apple-system, sans-serif`) sampai file `.woff2` lokal berlisensi tersedia.
- **Aksesibilitas & Mobile:** Target sentuh minimum `44px` (`--tk-tap-target: 46px`), `:focus-visible` dengan kontras tinggi pada permukaan terang & gelap, `prefers-reduced-motion: reduce`, `safe-area-inset-*`, dan `overflow-x: clip`.
- **Navigasi (`src/config/navigation.ts`):** Rute `Koleksi`, `Jahit`, `Kontak` ditandai `exists: false` sehingga `Header` hanya merender tautan valid (`/`) dan bebas 404.
- **Preview Internal (`src/pages/preview-komponen.astro`):** Dapat diakses saat `npm run dev` di `/preview-komponen`, dan otomatis dihapus dari `dist/` melalui hook `astro:build:done` di `astro.config.mjs` agar tidak ikut terpublikasi.

### File yang Dibuat / Diubah
- `astro.config.mjs`
- `public/favicon.png`, `public/brand/temu-kain-logo-sm.png`
- `src/styles/tokens.css`, `src/styles/global.css`
- `src/config/navigation.ts`
- `src/layouts/BaseLayout.astro`
- `src/components/Logo.astro`, `Header.astro`, `Footer.astro`, `ButtonLink.astro`, `SectionHeading.astro`, `Card.astro`, `StatusText.astro`, `EmptyState.astro`, `MediaImage.astro`
- `src/pages/index.astro`, `src/pages/preview-komponen.astro`
- `tests/design-system.test.mjs`
- `docs/progress.md`

### Hasil Pengujian Aktual
- `npm run check` (`astro check`): PASS — 18 files, 0 errors, 0 warnings, 0 hints.
- `npm run build` (`astro build`): PASS — selesai dalam 848ms; `dist/preview-komponen` terverifikasi tidak ada di output build.
- `npm test` (`node --test tests/*.test.mjs`): PASS — 7/7 tests passed.

### Blocker / Pending
- File font lokal `.woff2` (Cormorant Garamond & Plus Jakarta Sans) belum tersedia; saat ini menggunakan fallback serif/sans lokal agar tidak memanggil CDN pihak ketiga.
- Rute `/koleksi`, `/jahit`, `/kontak` menunggu Task 04, 05, dan 07.

### Rollback
- Kembalikan `astro.config.mjs` dan `src/pages/index.astro` ke versi Task 01 serta hapus `src/styles/`, `src/layouts/`, `src/components/`, `src/config/navigation.ts`, `src/pages/preview-komponen.astro`, `public/favicon.png`, `public/brand/temu-kain-logo-sm.png`, dan `tests/design-system.test.mjs`.

---

## Task 03 — Homepage multilink mobile-first

- **Status:** PASS
- **Tanggal:** 2026-12-08

### Keputusan Teknis
- **Hero & Multilink (`src/pages/index.astro`):** Menggunakan komposisi tipografi Editorial Modern Heritage dengan tekstur garis tenun CSS ringan (`repeating-linear-gradient` tanpa gambar AI/stok palsu). Di mobile (320–430 px), logo, descriptor, tagline, CTA utama, dan daftar tautan cepat berada di atas fold dalam satu kolom; di desktop (`>= 48rem`), tersusun dua kolom editorial dengan ruang kosong proporsional.
- **Tautan & Fallback Kontak:** Karena `whatsapp` dan `instagram` masih `pending_verification` serta `facebook`, `tiktok`, dan `googleMaps` masih `null`/`pending`, tidak ada tautan eksternal belum terverifikasi yang dirender ke publik. CTA utama jatuh kembali ke `#lokasi` dengan catatan teks status verifikasi, dan seluruh tautan multilink mengarah ke section valid di halaman (`#koleksi`, `#jahit`, `#model-jahitan`, `#seragam`, `#agenda`, `#lokasi`) sehingga nol 404.
- **Agenda CFD & Batas Waktu (`src/utils/event.ts`, `src/components/EventBanner.astro`):** Penjadwalan diformat dengan zona waktu `Asia/Jakarta` (`Minggu, 13 Desember 2026 · 06.00–10.00 WIB`) dan dilengkapi pengecekan `Date.now()` di browser terhadap `data-event-end` agar agenda yang lewat otomatis berubah menjadi *Agenda Terdahulu* dan menyembunyikan CTA event tanpa perlu rebuild.
- **Format Harga (`src/utils/format.ts`):** Harga V3 diformat dengan `Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })`; info paket 2 kain (`Rp230.000`) ditampilkan berstatus *Menunggu Ketersediaan* sesuai `bundle.status`.
- **Footer (`src/components/Footer.astro`):** Menampilkan alamat workshop serta tautan kontak hanya jika berstatus `verified`.

### File yang Dibuat / Diubah
- `src/utils/event.ts`
- `src/utils/format.ts`
- `src/components/EventBanner.astro`
- `src/components/Footer.astro`
- `src/pages/index.astro`
- `tests/homepage.test.mjs`
- `docs/progress.md`

### Hasil Pengujian Aktual
- `npm run check` (`astro check`): PASS — 22 files, 0 errors, 0 warnings, 0 hints.
- `npm run build` (`astro build`): PASS — selesai dalam 932ms, static output `/index.html`.
- `npm test` (`node --test tests/*.test.mjs`): PASS — 9/9 tests passed (termasuk validasi batas waktu agenda `Asia/Jakarta`, absennya tautan pending/unverified di `dist/index.html`, dan kecocokan seluruh target anchor `#`).

### Blocker / Pending
- CTA WhatsApp, Instagram, dan Google Maps masih menunggu verifikasi / tautan asli dari owner (`docs/missing-inputs.md`).
- Rute terpisah `/koleksi`, `/jahit`, `/agenda`, `/kontak` akan dibuat pada Task 04–07.

### Rollback
- Kembalikan `src/pages/index.astro` dan `src/components/Footer.astro` ke versi Task 02, serta hapus `src/utils/event.ts`, `src/utils/format.ts`, `src/components/EventBanner.astro`, dan `tests/homepage.test.mjs`.

---

## Task 04 — Katalog produk & pencarian

- **Status:** PASS
- **Tanggal:** 2026-12-08

### Keputusan Teknis
- **Data Katalog Publik (`src/data/catalog.json`, `src/data/catalog.ts`):** `catalog.json` diset ke `schemaVersion: 1`, `updatedAt: null`, dan `items: []` tanpa stok dummy. `catalog.ts` menyediakan skema ketat (`CatalogItem`), panduan 5 kategori dengan harga V3 dari `businessConfig.prices`, filter `getPublishedCatalogItems()`, serta helper `buildWhatsappProductUrl()` dengan `URLSearchParams`.
- **Halaman `/koleksi` (`src/pages/koleksi.astro`, `src/components/ProductCard.astro`):**
  - Menampilkan panduan kategori Batik (`Rp120.000/potong`), Lurik (`Rp110.000/potong`), Kemeja (`Rp80.000/pcs`), Baju (`Rp70.000/pcs`), Koleksi Hemat (`Rp60.000/pcs`), serta info Bundle 2 kain batik bertanda (`Rp230.000/paket`, hemat `Rp10.000`) beserta syarat tanpa promo ganda dan status `Menunggu Ketersediaan`.
  - Karena SKU belum tersedia, menampilkan `EmptyState` (*"Hubungi kami untuk pilihan motif dan ketersediaan"*).
  - `ProductCard.astro` menyembunyikan item `published: false` (melalui filter) dan menonaktifkan pemesanan untuk item `sold_out`.
  - Filter kategori & pencarian nama/motif/kode bekerja via progressive enhancement JS, sementara daftar kategori/produk tetap tampil penuh tanpa JS.
- **Navigasi:** Rute `/koleksi` diaktifkan di `src/config/navigation.ts` dan tautan multilink utama di `src/pages/index.astro`.
- **Fixture Tests (`tests/fixtures/catalog-sample.json`):** Disimpan di luar `public/` dan `dist/` untuk menguji aturan `published`, `sold_out`, dan encoding pesan WA tanpa membocorkan data contoh ke output produksi.

### File yang Dibuat / Diubah
- `src/data/catalog.json`, `src/data/catalog.ts`
- `src/components/ProductCard.astro`
- `src/pages/koleksi.astro`
- `src/config/navigation.ts`, `src/pages/index.astro`
- `tests/fixtures/catalog-sample.json`, `tests/catalog.test.mjs`, `tests/design-system.test.mjs`
- `docs/progress.md`

### Hasil Pengujian Aktual
- `npm run check` (`astro check`): PASS — 26 files, 0 errors, 0 warnings, 0 hints.
- `npm run build` (`astro build`): PASS — selesai dalam 1.04s, menghasilkan `/index.html` dan `/koleksi/index.html`.
- `npm test` (`node --test tests/*.test.mjs`): PASS — 12/12 tests passed.

### Blocker / Pending
- Data SKU aktual (export sanitized dari `kainops`) dan foto produk asli belum tersedia (Task 08).
- Tautan WhatsApp masih berstatus `pending_verification`, sehingga tombol CTA WA per produk belum diaktifkan di halaman publik.

### Rollback
- Kembalikan `src/config/navigation.ts`, `src/pages/index.astro`, dan `tests/design-system.test.mjs` ke versi Task 03, serta hapus `src/data/catalog.json`, `src/data/catalog.ts`, `src/components/ProductCard.astro`, `src/pages/koleksi.astro`, `tests/fixtures/catalog-sample.json`, dan `tests/catalog.test.mjs`.

---

## Task 05 — Layanan jahit & inspirasi model

- **Status:** PASS
- **Tanggal:** 2026-12-08

### Keputusan Teknis
- **Halaman `/jahit` (`src/pages/jahit.astro`, `src/data/tailoring.ts`):**
  - Menyajikan alur 5 langkah (*Pilih Kain → Konsultasi Model → Konfirmasi Harga & Ukuran → Pengerjaan → Pengambilan*) dengan penegasan *"Gratis konsultasi model, bukan gratis jasa jahit"* dan tanpa estimasi biaya atau tenggat yang belum disetujui.
  - Menampilkan 6 kategori referensi (*Kemeja Pria, Blus, Tunik, Gamis, Busana Keluarga, Seragam*) beserta `EmptyState` karena katalog contoh model bergambar belum tersedia (tidak ada portofolio atau gambar rekaan).
  - Menyediakan section khusus `#seragam` untuk layanan kelompok & busana keluarga/couple tanpa form pengukuran badan atau pengumpulan PII di website.
  - Helper `buildWhatsappTailoringUrl()` menyiapkan pesan kontekstual yang dapat diedit pelanggan untuk konsultasi jahit custom, seragam, dan busana keluarga; CTA WA hanya dirender bila `whatsapp` berstatus `verified`.
- **Navigasi:** Mengaktifkan `/jahit` pada `src/config/navigation.ts` serta memperbarui tautan multilink terkait di `src/pages/index.astro` (`/jahit`, `/jahit#model-jahitan`, `/jahit#seragam`).

### File yang Dibuat / Diubah
- `src/data/tailoring.ts`
- `src/pages/jahit.astro`
- `src/config/navigation.ts`, `src/pages/index.astro`
- `tests/tailoring.test.mjs`, `tests/design-system.test.mjs`
- `docs/progress.md`

### Hasil Pengujian Aktual
- `npm run check` (`astro check`): PASS — 29 files, 0 errors, 0 warnings, 0 hints.
- `npm run build` (`astro build`): PASS — selesai dalam 1.03s, menghasilkan `/index.html`, `/koleksi/index.html`, dan `/jahit/index.html`.
- `npm test` (`node --test tests/*.test.mjs`): PASS — 14/14 tests passed.

### Blocker / Pending
- Galeri foto referensi model jahitan (6 kategori) belum tersedia dari owner.
- Tautan WhatsApp masih `pending_verification` sehingga CTA konsultasi WA belum aktif di halaman publik.

### Rollback
- Kembalikan `src/config/navigation.ts`, `src/pages/index.astro`, dan `tests/design-system.test.mjs` ke versi Task 04, serta hapus `src/data/tailoring.ts`, `src/pages/jahit.astro`, dan `tests/tailoring.test.mjs`.

---

## Task 06 — Cerita brand & agenda CFD

- **Status:** PASS
- **Tanggal:** 2026-12-08

### Keputusan Teknis
- **Halaman `/tentang` (`src/pages/tentang.astro`):** Menyajikan narasi faktual Temu Kain sebagai usaha keluarga di Wukirsari, Baleharjo, Wonosari, Gunungkidul tanpa angka tahun rekaan, sertifikasi, testimoni, atau klaim kualitas yang belum terverifikasi, serta menggunakan `EmptyState` karena foto workshop aktual belum tersedia.
- **Daftar Event Terstruktur (`src/data/events.ts`, `src/utils/event.ts`):** `publicEvents` mendefinisikan `id`, `title`, `venue`, `start`, `end`, `timezone`, `status` (`planned | cancelled | completed`), dan `mapUrl` opsional. `getEventPhase()` dan `formatEventSchedule()` menangani fase `upcoming`, `ongoing`, `past`, `cancelled`, dan `invalid` dalam zona `Asia/Jakarta`.
- **Halaman `/agenda` (`src/pages/agenda.astro`) & Shared `EventBanner.astro`:** Berbagi komponen `EventBanner.astro` dengan beranda. Agenda launching *Halo, Wonosari!* (`Minggu, 13 Desember 2026 · 06.00–10.00 WIB` di `CFD Alun-Alun Wonosari`) ditegaskan sebagai jadwal satu kali (tidak auto-repeat) dengan pengecekan build-time dan client-side (`Date.now() > endMs`) untuk menyembunyikan CTA event lewat.
- **Tautan Beranda (`src/pages/index.astro`):** Menghubungkan item multilink `Agenda Terdekat` ke `/agenda` dan menambahkan `Tentang Temu Kain` ke `/tentang`.

### File yang Dibuat / Diubah
- `src/data/events.ts`, `src/utils/event.ts`
- `src/components/EventBanner.astro`
- `src/pages/tentang.astro`, `src/pages/agenda.astro`, `src/pages/index.astro`
- `tests/brand-agenda.test.mjs`
- `docs/progress.md`

### Hasil Pengujian Aktual
- `npm run check` (`astro check`): PASS — 33 files, 0 errors, 0 warnings, 0 hints.
- `npm run build` (`astro build`): PASS — selesai dalam 1.23s, menghasilkan `/index.html`, `/koleksi/index.html`, `/jahit/index.html`, `/tentang/index.html`, dan `/agenda/index.html`.
- `npm test` (`node --test tests/*.test.mjs`): PASS — 17/17 tests passed.

### Blocker / Pending
- Foto workshop aktual (berizin) dan tautan `mapsUrl` CFD belum tersedia.

### Rollback
- Kembalikan `src/utils/event.ts`, `src/components/EventBanner.astro`, dan `src/pages/index.astro` ke versi Task 05, serta hapus `src/data/events.ts`, `src/pages/tentang.astro`, `src/pages/agenda.astro`, dan `tests/brand-agenda.test.mjs`.

---

## Task 07 — WhatsApp, media sosial & Maps

- **Status:** PASS
- **Tanggal:** 2026-12-08

### Keputusan Teknis
- **Validasi URL Platform (`src/utils/links.ts`):** `validatePlatformUrl()` memvalidasi protokol wajib `https://`, host resmi per platform (`wa.me`, `instagram.com`, `facebook.com`, `tiktok.com`, `maps.app.goo.gl`/`google.com/maps`), dan pola path (menolak `javascript:`, `http://`, domain tiruan, serta `+` pada path `wa.me`). `getVerifiedPlatformUrl()` memisahkan status `verified` dari nilai `value`. `buildWhatsappMessageUrl()` melakukan encoding pesan kontekstual melalui `URLSearchParams`.
- **Halaman `/kontak` (`src/pages/kontak.astro`):**
  - Menampilkan alamat workshop sebagai teks (*Wukirsari, Baleharjo, Wonosari, Gunungkidul, DI Yogyakarta*) disertai tombol **Salin Alamat** (`navigator.clipboard.writeText` + fallback `execCommand('copy')` + status `aria-live="polite"`).
  - Tautan WhatsApp kontekstual (produk, jahit custom, seragam/keluarga), media sosial, dan Google Maps hanya dirender bila `status === 'verified'` dan lolos validasi URL. Nomor kandidat `08813858262` yang belum verified hanya ditampilkan di `/preview-komponen` (preview internal, tidak ikut build).
- **Navigasi & Panduan Owner:** Mengaktifkan `/kontak` pada `src/config/navigation.ts` dan tautan multilink `Lokasi Workshop` di `src/pages/index.astro`, serta menambahkan panduan pengisian URL & verifikasi untuk owner di `README.md`.

### File yang Dibuat / Diubah
- `src/utils/links.ts`
- `src/pages/kontak.astro`, `src/pages/preview-komponen.astro`, `src/pages/index.astro`
- `src/config/navigation.ts`
- `README.md`
- `tests/links.test.mjs`, `tests/design-system.test.mjs`
- `docs/progress.md`

### Hasil Pengujian Aktual
- `npm run check` (`astro check`): PASS — 36 files, 0 errors, 0 warnings, 1 deprecation hint pada fallback `document.execCommand('copy')` di `src/pages/kontak.astro`.
- `npm run build` (`astro build`): PASS — selesai dalam 1.11s, menghasilkan `/index.html`, `/koleksi/index.html`, `/jahit/index.html`, `/tentang/index.html`, `/agenda/index.html`, dan `/kontak/index.html`.
- `npm test` (`node --test tests/*.test.mjs`): PASS — 21/21 tests passed.

### Blocker / Pending
- Verifikasi aktivasi WhatsApp (`08813858262`) dan profil Instagram (`@temukain_`) serta URL asli Facebook, TikTok, dan pin Google Maps masih menunggu konfirmasi owner (`docs/missing-inputs.md`).

### Rollback
- Kembalikan `src/config/navigation.ts`, `src/pages/index.astro`, `src/pages/preview-komponen.astro`, `README.md`, dan `tests/design-system.test.mjs` ke versi Task 06, serta hapus `src/utils/links.ts`, `src/pages/kontak.astro`, dan `tests/links.test.mjs`.

---

## Task 08 — Import katalog publik dari aplikasi privat

- **Status:** PASS
- **Tanggal:** 2026-12-08

### Keputusan Teknis
- **Tanpa Akses Privat:** Tidak membaca/mengakses folder `../TEMU KAIN Internal` (`kainops`). Mengimplementasikan kontrak provisional `schemaVersion: 1` dan suite pengujian fixture.
- **Validator Allowlist Ketat (`src/utils/catalog-validator.ts`):**
  - Menolak unknown fields di level root maupun item, menolak nested PII dan field privat (`hpp`, `margin`, `supplier`, `pelanggan`, `customer`, `transaksi`, `hargaMinimum`, `credentials`, `email`, `phone`, `nik`).
  - Memvalidasi enum (`category`, `availability`), tipe, range harga integer positif, panjang string, timestamp ISO8601 + timezone, duplikat `publicId`, path traversal (`..`, `\`, URL eksternal), ekstensi gambar, dan keberadaan file gambar lokal di `public/`.
- **Importer Atomik & Preview (`scripts/import-catalog.mjs`):** Mode default hanya melakukan validasi & preview/diff tanpa mengubah `src/data/catalog.json`; mode `--apply` menulis kanonik JSON via file sementara + `fs.renameSync` (atomic replace) hanya jika validasi lulus. Bila gagal, katalog terakhir yang valid tetap utuh.
- **Proteksi Git & Dokumentasi:** Menambahkan `imports/` dan `*.raw.json` ke `.gitignore` serta mendokumentasikan kontrak dan panduan `sold_out`/rollback di `docs/catalog-contract.md`.

### File yang Dibuat / Diubah
- `src/utils/catalog-validator.ts`
- `scripts/import-catalog.mjs`
- `docs/catalog-contract.md`
- `.gitignore`
- `tests/catalog-import.test.mjs`
- `docs/progress.md`

### Hasil Pengujian Aktual
- `npm run check` (`astro check`): PASS — 39 files, 0 errors, 0 warnings, 1 hint (`document.execCommand` di `src/pages/kontak.astro`).
- `npm run build` (`astro build`): PASS — selesai dalam 1.53s.
- `npm test` (`node --test tests/*.test.mjs`): PASS — 26/26 tests passed (mencakup valid, kosong, duplikat, harga negatif, unknown field, nested PII, path traversal, missing image, status/timestamp invalid, atomic replace preservation, dan scan `dist/`).

### Blocker / Pending
- Contoh export sanitized aktual dari aplikasi privat `kainops` belum diberikan owner; kontrak saat ini bersifat provisional (`docs/catalog-contract.md`).

### Rollback
- Kembalikan `.gitignore` ke versi Task 07, lalu hapus `src/utils/catalog-validator.ts`, `scripts/import-catalog.mjs`, `docs/catalog-contract.md`, dan `tests/catalog-import.test.mjs`.

---

## Task 09 — SEO, Open Graph, aksesibilitas & performa

- **Status:** PASS
- **Tanggal:** 2026-12-08

### Keputusan Teknis
- **OG Image 1200×630 (`public/brand/temu-kain-og.png`):** Dibuat menggunakan Python Pillow dari `brand-assets/logo utama.png` (resize proporsional 480×480 px) di atas latar warna sampel identik `(243, 235, 223)` dengan bingkai hairline Antique Gold `#B79A67`, tanpa redraw atau perubahan proporsi/warna/tipografi logo.
- **Metadata SEO, OG, Canonical & Staging Noindex (`src/utils/seo.ts`, `src/layouts/BaseLayout.astro`, `public/robots.txt`):**
  - Setiap halaman memiliki `<title>` dan `<meta name="description">` unik Bahasa Indonesia, `lang="id"`, Open Graph lengkap (`og:image` 1200×630), dan `twitter:card` `summary_large_image`.
  - Karena `productionUrl` masih `null`/`pending`, seluruh halaman tetap menyertakan `<meta name="robots" content="noindex, nofollow">`, `public/robots.txt` memakai `Disallow: /`, dan `<link rel="canonical">` serta `sitemap.xml` tidak diterbitkan sebelum `productionUrl` berstatus `verified`.
  - JSON-LD `LocalBusiness` hanya memuat fakta terverifikasi (nama, deskripsi, alamat Wonosari, Gunungkidul) tanpa koordinat, jam buka, atau rating/ulasan fiktif.
- **Optimasi Gambar & Semantik (`src/components/Logo.astro`):** Menambahkan `srcset` (`240w`, `600w`), `sizes`, dimensi eksplisit, `fetchpriority="high"` untuk logo hero `eager`, serta menjaga nol skrip pihak ketiga.
- **Audit Tools:** `lighthouse` CLI tidak terpasang di lingkungan lokal (`lighthouse not found`), sehingga verifikasi dilakukan melalui `astro check`, `astro build`, dan suite uji HTML/SEO/aksesibilitas di `tests/seo-a11y.test.mjs` tanpa mengarang skor Lighthouse/INP.

### File yang Dibuat / Diubah
- `public/brand/temu-kain-og.png`, `public/robots.txt`
- `src/utils/seo.ts`
- `src/layouts/BaseLayout.astro`, `src/components/Logo.astro`
- `tests/seo-a11y.test.mjs`
- `docs/progress.md`

### Hasil Pengujian Aktual
- `npm run check` (`astro check`): PASS — 41 files, 0 errors, 0 warnings, 1 hint.
- `npm run build` (`astro build`): PASS — selesai dalam 1.15s.
- `npm test` (`node --test tests/*.test.mjs`): PASS — 28/28 tests passed.

### Blocker / Pending
- `productionUrl` masih `null`/`pending` (canonical URL absolut, `og:image` absolut, dan `sitemap.xml` menunggu Task 11).
- Font lokal berlisensi (Cormorant Garamond & Plus Jakarta Sans) belum tersedia.
- `lighthouse` / `axe` CLI tidak terpasang lokal (audit skor lab menunggu lingkungan dengan Lighthouse).

### Rollback
- Kembalikan `src/layouts/BaseLayout.astro` dan `src/components/Logo.astro` ke versi Task 08, serta hapus `src/utils/seo.ts`, `public/brand/temu-kain-og.png`, `public/robots.txt`, dan `tests/seo-a11y.test.mjs`.

---

## Task 10 — QA mobile, desktop & keamanan

- **Status:** PARTIAL (Otomatis PASS; E2E browser & perangkat fisik belum dijalankan)
- **Tanggal:** 2026-12-08

### Keputusan Teknis
- **Halaman 404 (`src/pages/404.astro`) & Security Headers (`public/_headers`):** Menambahkan halaman 404 dengan layout resmi dan tautan kembali ke `/` serta `/koleksi`, ditambah header keamanan (`CSP`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`) untuk static hosting.
- **Suite QA & Keamanan (`tests/qa-security.test.mjs`):** Memverifikasi seluruh tautan internal di `dist/`, ketiadaan `href="#"` atau `javascript:`, serta ketiadaan dependensi DB/auth/tracker pada `package.json`.
- **Preview & Audit:** Menguji `astro preview` secara lokal (`200` untuk semua 6 halaman publik, `404` untuk rute tidak ada dan `/preview-komponen`) serta menjalankan `npm audit --omit=dev`.
- **Laporan QA:** Disusun lengkap di `docs/qa-report.md` dengan rekomendasi **NO-GO** sampai verifikasi kontak owner dan uji browser/perangkat fisik selesai.

### File yang Dibuat / Diubah
- `src/pages/404.astro`
- `public/_headers`
- `tests/qa-security.test.mjs`
- `docs/qa-report.md`
- `docs/progress.md`

### Hasil Pengujian Aktual
- `npm run check`: PASS — 43 files, 0 errors, 0 warnings, 1 hint.
- `npm run build`: PASS — 1.35s, 8 static routes (dengan `/preview-komponen` dihapus pasca-build).
- `npm test`: PASS — 31/31 tests passed.
- `astro preview --port 4322` + `curl`: PASS — 6 halaman publik `200`, `/nonexistent-404` dan `/preview-komponen` `404`.
- `npm audit --omit=dev`: 5 vulnerabilities pada upstream `astro@5.x` (`esbuild`, `sharp`, `zod`, perbaikan via breaking upgrade `astro@7.4.14`).
- E2E browser Playwright / perangkat fisik: tidak dijalankan (`playwright not found`).

### Blocker / Pending
- Release blockers & uji browser/perangkat fisik tercatat di `docs/qa-report.md`.

### Rollback
- Hapus `src/pages/404.astro`, `public/_headers`, `tests/qa-security.test.mjs`, dan `docs/qa-report.md`.

---

## Task 11 — Hosting gratis & domain

- **Status:** PARTIAL (Konfigurasi & panduan siap; eksekusi deploy/push/DNS menunggu izin owner & QA GO)
- **Tanggal:** 2026-12-08

### Keputusan Teknis
- **Konfigurasi Cloudflare Workers Static Assets (`wrangler.jsonc`):** Menetapkan `assets.directory = "./dist"` dan `not_found_handling = "404-page"` tanpa binding DB/KV/R2 atau fitur berbayar.
- **Panduan Deployment & Rollback (`docs/deploy-guide.md`):** Mendokumentasikan inisialisasi repo Git baru, preview vs production workflow (termasuk kewajiban verifikasi WA/IG dan pengisian `productionUrl` sebelum mencabut `noindex`), pemeriksaan pasca-deploy HTTPS/404/headers, serta prosedur rollback.
- **Tanpa Aksi Eksternal:** Tidak menjalankan `git push`, `wrangler login`, `wrangler deploy`, perubahan DNS, ataupun pembelian domain. `productionUrl` tetap `null`/`pending`.

### File yang Dibuat / Diubah
- `wrangler.jsonc`
- `docs/deploy-guide.md`
- `tests/deploy-config.test.mjs`
- `docs/progress.md`

### Hasil Pengujian Aktual
- `npm run check`: PASS — 44 files, 0 errors, 0 warnings, 1 hint.
- `npm run build`: PASS — 1.24s, static output `./dist`.
- `npm test`: PASS — 33/33 tests passed.

### Blocker / Pending
- Belum ada izin deploy/push dari owner, akun Cloudflare belum diautentikasi, serta release blocker di `docs/qa-report.md` (verifikasi WA/IG dan uji browser/perangkat fisik) masih berstatus **NO-GO**.

### Rollback
- Hapus `wrangler.jsonc`, `docs/deploy-guide.md`, dan `tests/deploy-config.test.mjs`.

---

## Task 12 — QR permanen & handoff maintenance

- **Status:** PARTIAL (Script penjaga QR, panduan owner, dan checklist rilis selesai; pembuatan QR cetak final diblokir sampai `productionUrl` aktif & terverifikasi)
- **Tanggal:** 2026-12-08

### Keputusan Teknis
- **Script Penjaga QR (`scripts/generate-qr.mjs`):** Memvalidasi bahwa `productionUrl` berstatus `verified`, menggunakan `https://`, dan bukan `localhost`, `127.0.0.1`, `example.com`, `placeholder`, maupun subdomain `preview.*`. Menolak pembuatan QR final (exit code 1) selama `productionUrl` masih `null`/`pending`. Saat aktif nanti, menyiapkan `URL.txt` & `manifest.json` di `qr-output/` (standar hitam di atas putih, quiet zone >= 4 modul, tanpa overlay logo, bukan QRIS).
- **Panduan Pemeliharaan Owner (`docs/owner-guide-id.md`):** Panduan Bahasa Indonesia sederhana mencakup edit tautan, aktivasi status, update agenda, impor katalog dari `kainops`, penggantian foto, rebuild/deploy dengan persetujuan, rollback, serta menjaga redirect URL lama bila pindah domain.
- **Release Checklist & Handoff (`docs/release-checklist.md`):** Daftar missing inputs, arsip aset master/publik, checklist uji cetak QR (22 mm kartu nama, A6 display, X-banner) pada iOS/Android fisik, serta status rekomendasi **NO-GO**.

### File yang Dibuat / Diubah
- `scripts/generate-qr.mjs`
- `docs/owner-guide-id.md`
- `docs/release-checklist.md`
- `tests/qr-guard.test.mjs`
- `docs/progress.md`

### Hasil Pengujian Aktual
- `npm run check`: PASS — 46 files, 0 errors, 0 warnings, 1 hint.
- `npm run build`: PASS — 1.43s, 8 static routes (`/preview-komponen` tetap dikecualikan dari `dist/`).
- `npm test`: PASS — 35/35 tests passed.
- `node scripts/generate-qr.mjs`: menolak eksekusi sesuai aturan karena `productionUrl` belum verified.

### Blocker / Pending
- `productionUrl` belum tersedia/terverifikasi (Task 11) sehingga QR cetak final SVG/PNG dan uji scan fisik iOS/Android belum dapat dibuat atau dijalankan.

### Rollback
- Hapus `scripts/generate-qr.mjs`, `docs/owner-guide-id.md`, `docs/release-checklist.md`, dan `tests/qr-guard.test.mjs`.

---

## Task R01 — Audit & Refinement Baseline (Temu Kain Public V2)

- **Status:** PASS (Audit & baseline lengkap tanpa mengubah aplikasi utama)
- **Tanggal:** 2026-12-08

### Ringkasan Audit
- Menjalankan verifikasi penuh (`npm run check`, `npm run build`, `npm test`), audit copywriting/CSS, serta audit browser langsung di `http://localhost:4322` (`1440x900`, `375x812`, `320x640`).
- **Temuan Teknis & Keamanan:** 0 error console/network pada 6 halaman publik, 0 horizontal overflow pada `320px` & `375px` (`docScrollWidth === docClientWidth`), filter/pencarian `/koleksi` dan tombol salin alamat `/kontak` berfungsi. Ditemukan 5 upstream advisories pada `npm audit --omit=dev` (`astro <=7.4.6`).
- **Temuan UI/UX & Copywriting V2:** Ditemukan istilah internal/developer pada teks pelanggan (*"owner"*, *"SKU"*, *"Asia/Jakarta"*, *"tahap verifikasi"*), placeholder search `/koleksi` terpotong di desktop, kotak latar logo hero yang kontras terhadap `#FAF6EE`, grid 5 kategori yang menyisakan 1 kartu yatim di desktop, dan tipografi masih memakai fallback sistem karena font lokal `.woff2` belum tersedia.

### File yang Dibuat / Diubah
- `docs/public-v2-audit.md`
- `docs/public-v2-refinement-plan.md`
- `docs/baseline-screenshots/desktop-home-1440.png`
- `docs/baseline-screenshots/desktop-koleksi-1440.png`
- `docs/baseline-screenshots/mobile-home-375.png`
- `docs/baseline-screenshots/mobile-koleksi-375.png`
- `docs/progress.md`

### Hasil Pengujian Aktual
- `npm run check`: PASS — 46 files, 0 errors, 0 warnings, 1 hint.
- `npm run build`: PASS — 1.50s, 8 static routes.
- `npm test`: PASS — 35/35 tests passed.
- Browser preview (`http://localhost:4322`): 0 console errors pada 6 rute utama; 0 horizontal overflow di `320px` & `375px`; filter/search `/koleksi` dan tombol salin `/kontak` PASS.

---

## Task R02 — Contact Activation, CTA & Social Links (V2)

- **Status:** PASS (Implementasi, security triage, 38/38 test, serta audit browser dev/preview selesai; aktivasi live kanal WA/IG menunggu verifikasi akun oleh owner sesuai `docs/link-verification.md`)
- **Tanggal:** 2026-12-08

### Perubahan Utama & Keputusan Teknis
- **Security Triage (`docs/public-v2-security.md`):** Terverifikasi `astro@7.4.14` dan `@astrojs/check@0.9.12` telah terpasang pada lockfile dengan **0 vulnerabilities** pada `npm audit --omit=dev --json` (186 prod deps) maupun `npm audit --json` (363 total deps). Menambahkan `lucide-static@1.89.0` (`ISC`) dan `simple-icons@16.40.0` (`CC0-1.0`) sebagai `devDependencies` (hanya dirender saat build statis menjadi inline SVG tanpa JS klien tambahan).
- **Registry Kanal Tunggal & Pesan WA (`src/config/business.ts`, `src/utils/links.ts`, `src/data/catalog.ts`, `src/data/tailoring.ts`):**
  - Menyatukan konfigurasi kanal (`whatsapp`, `instagram`, `facebook`, `tiktok`, `googleMaps`) dengan `value`, `status`, `label`, `account`, dan `icon`, serta helper `getChannelRegistry()`, `getActiveSocialChannels()`, `getPrimaryContactCta()`, dan `buildWhatsappContextUrl()` (`umum`, `batik`, `lurik`, `jahit`, `seragam`, `bundle`) memakai `encodeURIComponent`.
  - Kanal pending/unverified tetap tersembunyi di output publik; CTA fallback otomatis mengarah ke `/kontak` (`"Lihat lokasi workshop"`).
- **Komponen Ikon & Sosial (`src/components/BrandIcon.astro`, `src/components/SocialLinks.astro`):**
  - Menggunakan SVG resmi `simple-icons` untuk WhatsApp, Instagram, Facebook, dan TikTok, serta `lucide-static` untuk ikon fungsional (`map-pin`, `calendar`, `arrow-right`, `scissors`, `copy`, `check`).
  - `SocialLinks.astro` mendukung mode ikon (`44x44` px hit target, ikon `22` px, `aria-label` lengkap, kontras terang/gelap) dan mode berlabel (`showAccountLabel` untuk `/kontak`), serta otomatis menyembunyikan seluruh baris bila belum ada kanal terverifikasi.
- **Pembersihan Copywriting Internal:** Menghapus istilah *"verifikasi owner"*, *"tahap verifikasi"*, *"Menunggu Verifikasi"*, *"SKU publik"*, dan *"Asia/Jakarta"* dari `index.astro`, `koleksi.astro`, `jahit.astro`, `agenda.astro`, `kontak.astro`, `Footer.astro`, dan `ProductCard.astro`.
- **Dokumentasi & Checklist Owner:** Membuat `docs/link-verification.md`, `docs/asset-checklist.md`, dan `docs/public-v2-security.md`.

### File yang Dibuat / Diubah
- `package.json`, `package-lock.json` (`lucide-static`, `simple-icons` di `devDependencies`)
- `src/config/business.ts`, `src/utils/links.ts`, `src/data/catalog.ts`, `src/data/tailoring.ts`
- `src/components/BrandIcon.astro`, `src/components/SocialLinks.astro`, `src/components/Footer.astro`, `src/components/ProductCard.astro`
- `src/pages/index.astro`, `src/pages/kontak.astro`, `src/pages/jahit.astro`, `src/pages/koleksi.astro`, `src/pages/agenda.astro`, `src/pages/preview-komponen.astro`
- `tests/r02-contacts.test.mjs`, `tests/tailoring.test.mjs`
- `docs/public-v2-security.md`, `docs/link-verification.md`, `docs/asset-checklist.md`, `docs/progress.md`
- `docs/v2-screenshots/r02/*.png`

### Hasil Pengujian Aktual
- `npm audit --omit=dev --json` & `npm audit --json`: **PASS** — `0` vulnerabilities (363 total packages).
- `npm run check` (`astro check`): **PASS** — 49 files, 0 errors, 0 warnings, 1 hint (`document.execCommand` fallback).
- `npm run build` (`astro build`): **PASS** — 357ms, 8 static routes; `/preview-komponen` otomatis dikeluarkan dari `dist/`.
- `npm test` (`node --test tests/*.test.mjs`): **PASS** — 38/38 tests passed (mencakup seluruh 35 baseline tests + 3 suite R02 baru untuk kombinasi kanal, `encodeURIComponent`, dan sterilisasi copy).
- **Browser Preview (`http://localhost:4321/preview-komponen` & `http://localhost:4322`):**
  - 0 console errors & 0 failed requests pada `/` dan `/kontak` (`1440x900`, `375x812`, `320x640`).
  - Horizontal overflow `0` (`scrollWidth === innerWidth` pada `1440`, `375`, `320`).
  - Hit target `.tk-social-link`: `44x44` px (ikon saja), `133–149 x 50.5` px (mode berlabel); tombol `"Lihat lokasi workshop"` & `"Salin Alamat"` `46` px tinggi.
  - Interaksi `"Lihat lokasi workshop"` menavigasi ke `/kontak`; klik `"Salin Alamat"` menampilkan `"Alamat workshop berhasil disalin."`.
- **Screenshot Tersimpan:** `docs/v2-screenshots/r02/preview-social-icons-1440.png`, `desktop-home-1440.png`, `mobile-home-375.png`, `desktop-kontak-1440.png`, `mobile-kontak-375.png`.

### Risiko, Keterbatasan & Pekerjaan Berikutnya
- WhatsApp (`08813858262`) dan Instagram (`@temukain_`) masih `pending_verification` sampai owner melakukan uji manual sesuai `docs/link-verification.md`.
- Font lokal `.woff2` serta penataan visual editorial V2 (hero layout, card density, grid kategori, dll.) menunggu fase **R03–R07** berikutnya.
- **Rollback:** Kembalikan file `src/` & `package.json` ke kondisi Task R01 via git/patch manual dan hapus `docs/v2-screenshots/r02/`, `docs/link-verification.md`, `docs/asset-checklist.md`, `docs/public-v2-security.md`, serta `tests/r02-contacts.test.mjs`.

---

## Task R03 — Design System, Logo, Copy & Shared Components (V2)

- **Status:** PASS
- **Tanggal:** 2026-12-08

### Perubahan Utama & Keputusan Teknis
- **Tipografi Lokal OFL (`package.json`, `src/layouts/BaseLayout.astro`):** Menginstal `@fontsource/cormorant-garamond` (`5.3.1`, `OFL-1.1`) dan `@fontsource/plus-jakarta-sans` (`5.3.1`, `OFL-1.1`) pada `devDependencies`, lalu membundel subset Latin secara lokal (`Cormorant Garamond` `500`, `500-italic`, `600`; `Plus Jakarta Sans` `400`, `500`, `600`) dengan `font-display: swap` tanpa CDN eksternal.
- **Design Tokens & Layout Utilities (`src/styles/tokens.css`, `src/styles/global.css`):** Menerapkan seluruh token R03 (§4): container max `72rem` (`1152px`), narrow `35rem` (`560px`), reading `64ch`, gutter `16/20/28/40` px, tinggi header `64/68/72/76` px, fluid scale `clamp()` (`H1` 30–54 px, `H2` 26–38 px, `H3` 20–26 px, `Body` 16–17 px), radius `10px`, button min-height `48px` mobile / `46px` desktop, serta utilitas `.tk-strip`, `.tk-divider`, `.tk-prose`, `.tk-grid-auto`, dan `overflow-wrap: anywhere`.
- **Aset Logo Turunan Proporsional & Header/Footer (`public/brand/`, `src/components/Logo.astro`, `src/components/Header.astro`, `src/components/Footer.astro`):**
  - Mengekstrak turunan proporsional tanpa redraw dari `brand-assets/logo breakdown 1.png`: `public/brand/temu-kain-logo-horizontal.png` (`566 × 118` px) untuk Header/Footer dan `public/brand/temu-kain-icon.png` (`198 × 198` px) sebagai ikon merek & sumber `public/favicon.png` (`64 × 64` px).
  - Menyelaraskan latar header & footer ke `--tk-surface` (`#FAF6EE`) agar logo horizontal menyatu mulus tanpa kotak kontras dan tanpa pengulangan wordmark + descriptor.
  - Header mobile satu baris (`65px`) dilengkapi drawer aksesibel (`aria-expanded`, `aria-controls`, tutup otomatis via `Escape`, kembalikan fokus ke tombol menu); header desktop (`73–77px`) menampilkan satu `<nav id="tk-primary-nav">` inline (`Beranda`, `Koleksi`, `Jahit`, `Kontak`) tanpa navigasi duplikat.
- **Komponen Shared & Copywriting:** Menambahkan `Container.astro`, `ProductCategory.astro`, dan `ContactCTA.astro`; menyempurnakan `MediaImage.astro` (dukungan rasio `4/5`, `fetchpriority`, `borderless`) dan `SectionHeading.astro`; membersihkan sisa kalimat teknis (*"belum dipublikasikan"*, *"izin publikasi"*) di `src/pages/jahit.astro` dan `src/pages/tentang.astro`.

### File yang Dibuat / Diubah
- `package.json`, `package-lock.json` (`@fontsource/cormorant-garamond`, `@fontsource/plus-jakarta-sans` di `devDependencies`)
- `public/brand/temu-kain-logo-horizontal.png`, `public/brand/temu-kain-icon.png`, `public/favicon.png`
- `src/styles/tokens.css`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/config/navigation.ts`
- `src/components/Logo.astro`, `Header.astro`, `Footer.astro`, `BrandIcon.astro`, `SectionHeading.astro`, `MediaImage.astro`, `Container.astro`, `ProductCategory.astro`, `ContactCTA.astro`
- `src/pages/jahit.astro`, `src/pages/tentang.astro`, `src/pages/preview-komponen.astro`
- `tests/r03-design-system.test.mjs`, `tests/brand-agenda.test.mjs`
- `docs/asset-checklist.md`, `docs/progress.md`, `docs/v2-screenshots/r03/*.png`

### Hasil Pengujian Aktual
- `npm audit --json`: **PASS** — `0` vulnerabilities (365 total packages).
- `npm run check`: **PASS** — 53 files, 0 errors, 0 warnings, 1 hint (`document.execCommand`).
- `npm run build`: **PASS** — 826ms, 8 static routes (`/preview-komponen` dikeluarkan dari `dist/`).
- `npm test`: **PASS** — 41/41 tests passed.
- **Verifikasi Browser (`http://localhost:4322`):**
  - `document.fonts`: `Cormorant Garamond` (`600`, `500 italic`) & `Plus Jakarta Sans` (`400`, `500`, `600`) berstatus `loaded` via HTTP 200 (`h1` `53.44px` Cormorant Garamond, `body` `17px` Plus Jakarta Sans).
  - Tinggi `<header class="tk-header">`: `320px` → `65px`, `390px` → `65px`, `768px` → `73px`, `1440px` → `77px`; horizontal overflow `0` di semua viewport (`scrollWidth === innerWidth`).
  - Mobile drawer (`390x844`): 6 item (`358x48` px), `aria-expanded` sinkron, `Escape` menutup dan mengembalikan fokus ke tombol menu.
  - 0 console errors & 0 broken images pada seluruh 6 halaman (`/`, `/koleksi`, `/jahit`, `/tentang`, `/agenda`, `/kontak`).
- **Screenshot Tersimpan:** `docs/v2-screenshots/r03/header-320.png`, `header-390.png`, `header-768.png`, `header-1440.png`, `mobile-drawer-390.png`.

### Keterbatasan & Pekerjaan Berikutnya
- Tata letak hero halaman beranda (`index.astro` yang masih memuat panel 7 link + logo kedua) serta halaman `/koleksi` dan `/jahit` akan ditata ulang pada fase **R04–R06** berikutnya.
- **Rollback:** Kembalikan `src/styles/`, `src/components/`, `src/layouts/BaseLayout.astro`, `src/config/navigation.ts`, dan `package.json` ke kondisi R02 serta hapus `Container.astro`, `ProductCategory.astro`, `ContactCTA.astro`, `tests/r03-design-system.test.mjs`, dan `docs/v2-screenshots/r03/`.

---

## Task R04 — Homepage Hybrid Multilink (V2)

- **Status:** PASS
- **Tanggal:** 2026-12-08

### Perubahan Utama & Keputusan Teknis
- **Hero Editorial & Plakat Tenun (`src/pages/index.astro`):**
  - Mengganti panel kartu raksasa berlapis V1 menjadi hero editorial terbuka dua kolom (`48fr : 52fr` di desktop, satu kolom mobile tanpa `100vh`) dengan tombol `ContactCTA` + sekunder `Lihat Koleksi` dan slot `SocialLinks` aktif (otomatis tersembunyi bila belum verified).
  - Menghapus logo kedua dari `<main>` agar tidak berulang dengan logo horizontal di Header.
  - Tanpa foto stok/AI fiktif: menampilkan plakat tipografi bertekstur garis lurik halus Deep Forest + bingkai Antique Gold (`4:3` desktop, strip ringkas di mobile) bertajuk *"Rumah Kain & Jahit Keluarga"*.
- **Urutan Mobile & Quick Links 2×2 / 4×1:**
  - Memangkas panel 7 link vertikal menjadi 4 tautan cepat seimbang (`Batik & Lurik`, `Layanan Jahit`, `Jadwal CFD`, `Lokasi Workshop`) — `1` kolom di `320px`, `2×2` di `360–767px`, `4` kolom di `>= 768px`.
- **Variasi Layout Editorial:**
  - **Agenda Terdekat:** Memperluas `EventBanner.astro` dengan mode `compact` agar tampil sebagai strip ringkas dengan tautan langsung ke `/agenda`.
  - **Preview Koleksi:** Menampilkan 4 kategori utama (`Batik`, `Lurik`, `Kemeja`, `Baju`) menggunakan `ProductCategory.astro` (meratakan judul di atas harga pada mode kartu) disertai catatan ringkas satu baris untuk `Koleksi Hemat` (`Rp60.000`) & `Paket 2 Kain` (`Rp230.000`).
  - **Jasa Jahit, Cerita & Kontak:** Disusun dengan ritme bervariasi (*editorial split* bernomor `01–04`, strip tint `.tk-strip` untuk cerita keluarga, dan baris kontak ringkas `#lokasi` ke `/kontak`), serta mengganti logo footer menjadi `eager` agar langsung ter-render.
- **Perbaikan Bug Visual dari Browser QA:** Menghilangkan double-escape `&amp;` pada judul `"Kain & Busana Siap Pakai"` di `index.astro` dan `preview-komponen.astro`, serta menambahkan regression assertion pada `tests/r04-homepage.test.mjs`.

### File yang Dibuat / Diubah
- `src/pages/index.astro`, `src/pages/preview-komponen.astro`
- `src/components/EventBanner.astro`, `src/components/ProductCategory.astro`, `src/components/Footer.astro`
- `tests/r04-homepage.test.mjs`
- `docs/v2-screenshots/r04/*.png`
- `docs/progress.md`

### Hasil Pengujian Aktual
- `npm run check`: **PASS** — 54 files, 0 errors, 0 warnings, 1 hint (`document.execCommand`).
- `npm run build`: **PASS** — 717ms, 8 static routes (`/preview-komponen` dikecualikan dari `dist/`).
- `npm test`: **PASS** — 42/42 tests passed.
- **Verifikasi Browser (`http://localhost:4322/`):**
  - 0 console errors & 0 warnings pada `/` serta seluruh rute tujuan (`/koleksi`, `/jahit`, `/agenda`, `/kontak`, `/tentang`, semua HTTP `200`).
  - Horizontal overflow `0` pada ketujuh viewport uji (`320x568`, `375x812`, `390x844`, `430x932`, `768x1024`, `1024x768`, `1440x900`).
  - Above-the-fold `390x844`: `h1`, CTA utama, `"Lihat Koleksi"`, plakat, dan baris awal tautan cepat terlihat tanpa tumpang tindih; pada `320x568`, `h1` dan kedua CTA muat di dalam lipatan (`bottom: 501.58 <= 568`).
- **Screenshot Tersimpan:** `docs/v2-screenshots/r04/home-320.png`, `home-375.png`, `home-390.png`, `home-390-full.png`, `home-430.png`, `home-768.png`, `home-1024.png`, `home-1440.png`, `home-1440-full.png`.

### Keterbatasan & Pekerjaan Berikutnya
- Foto editorial milik owner belum tersedia sehingga plakat hero menggunakan desain berbasis tipografi & tekstur garis tenun.
- Penyempurnaan halaman `/koleksi` (state kosong tanpa search palsu, strip Koleksi Hemat, layout kategori) masuk cakupan **R05** berikutnya.
- **Rollback:** Kembalikan `src/pages/index.astro`, `src/components/EventBanner.astro`, `src/components/ProductCategory.astro`, dan `src/components/Footer.astro` ke kondisi R03 serta hapus `tests/r04-homepage.test.mjs` dan `docs/v2-screenshots/r04/`.

---

## Task R05 — Koleksi, Harga & Bundling (V2)

- **Status:** PASS
- **Tanggal:** 2026-12-08

### Perubahan Utama & Keputusan Teknis
- **State A vs State B (`/koleksi`, `src/pages/koleksi.astro`):**
  - **State A (katalog kosong, kondisi saat ini):** Menyembunyikan input `#catalog-search` agar tidak ada pencarian palsu; mempertahankan filter kategori fungsional (`Semua`, `Batik`, `Lurik`, `Kemeja`, `Baju`, `Koleksi Hemat`) yang menyaring kartu kategori yang tampil, serta menampilkan `EmptyState` (*"Hubungi kami untuk pilihan motif dan ketersediaan"*) bersama `ContactCTA`.
  - **State B (siap pakai & diuji via helper/preview):** Grid produk `4:5` (`1` kol @320px, `2` kol @375px+, `3` kol @768px+), pencarian *case-insensitive* (`src/utils/catalog-filter.ts`) untuk nama/motif/warna/kode/bahan dengan placeholder `"Cari motif atau kode"`, tombol `Reset`, status `no-results`, serta label *"Tanyakan ketersediaan"*.
- **4 Kategori Utama + Strip Koleksi Hemat (Tanpa Orphan Card):**
  - Empat kategori utama (`Batik` Rp120.000, `Lurik` Rp110.000, `Kemeja` Rp80.000, `Baju` Rp70.000) membentuk `2×2` pada mobile `>=375px` (`1` kol di `320px`) dan `4` kolom di desktop `>=1024px`. Menyertakan penegasan *One Price* Batik Katun Rp120.000/potong tanpa label *"Mulai dari"*.
  - `Koleksi Hemat` (Rp60.000/pcs) dipisah sebagai strip horizontal (`.tk-hemat-strip`) di bawah 4 kategori agar tidak menyisakan kartu yatim.
- **Campaign Visual Bundle (`Paket 2 Kain Batik Bertanda — Rp 230.000`):** Menampilkan perbandingan jelas *"Hemat Rp 10.000 dari 2 × Rp 120.000 (Rp 240.000)"*, syarat tanpa promo ganda, status *"Tanyakan ketersediaan paket"*, dan tombol aksi kontekstual.
- **Komponen `ProductCard.astro` & Perbaikan Browser QA:**
  - Rasio foto `4:5` (`400×500`), placeholder netral saat foto belum ada, dukungan `color`, wrapping judul panjang, tombol disabled untuk `sold_out`, dan perataan tinggi kartu (`height: 100%`) dengan CTA rata bawah.
  - Memperbaiki bug CSS di mana `.tk-hemat-strip { display: flex }` menimpa atribut HTML `hidden` saat filter kategori dipilih, dengan menambahkan `[hidden] { display: none !important; }` di `src/styles/global.css`.

### File yang Dibuat / Diubah
- `src/utils/catalog-filter.ts`
- `src/data/catalog.ts`, `src/styles/global.css`
- `src/components/ProductCategory.astro`, `src/components/ProductCard.astro`
- `src/pages/koleksi.astro`, `src/pages/preview-komponen.astro`
- `tests/r05-koleksi.test.mjs`
- `docs/v2-screenshots/r05/*.png`
- `docs/progress.md`

### Hasil Pengujian Aktual
- `npm run check`: **PASS** — 56 files, 0 errors, 0 warnings, 1 hint (`document.execCommand`).
- `npm run build`: **PASS** — 691ms, 8 static routes (`/preview-komponen` tidak masuk `dist/`).
- `npm test`: **PASS** — 45/45 tests passed (termasuk 3 suite R05 baru untuk harga V3, State A tanpa search, filter kategori, pencarian case-insensitive, reset, no-results, empty data, sold_out, nama panjang, missing images, dan link produk WA).
- **Verifikasi Browser (`http://localhost:4322/koleksi` & `http://localhost:4321/preview-komponen`):**
  - 0 console errors & 0 broken images di `/koleksi`; `scrollWidth === innerWidth` (`0` overflow) di `320x568`, `375x812`, `390x844`, dan `1440x900`.
  - Filter kategori `"Lurik"`, `"Koleksi Hemat"`, dan `"Semua"` diverifikasi ulang pasca-perbaikan `[hidden]`: saat `"Lurik"` dipilih, `Batik`, `Kemeja`, `Baju`, dan `Koleksi Hemat` benar-benar `display: none` (`offsetParent: null`).
  - Preview `ProductCard` State B (`1440x900`): kedua kartu (`TK-PREV-001` judul panjang & `TK-PREV-002` `Stok Habis`) sejajar sempurna (`height: 723.76px === 723.76px`, tombol CTA rata bawah `861.70px`, `0` overflow).
- **Screenshot Tersimpan:** `docs/v2-screenshots/r05/koleksi-320.png`, `koleksi-390.png`, `koleksi-1440.png`, `koleksi-filter-lurik-1440.png`, `preview-product-cards-1440.png`.

### Keterbatasan & Pekerjaan Berikutnya
- `src/data/catalog.json` masih kosong (`items: []`) dan foto produk asli belum tersedia; uji State B penuh pada `/koleksi` dengan data ekspor aktual menunggu **R09** dan persediaan aset dari owner.
- Penyempurnaan halaman `/jahit` dan struktur data inspirasi model masuk cakupan **R06** berikutnya.
- **Rollback:** Kembalikan `src/data/catalog.ts`, `src/styles/global.css`, `src/components/ProductCategory.astro`, `src/components/ProductCard.astro`, `src/pages/koleksi.astro`, dan `src/pages/preview-komponen.astro` ke versi R04 serta hapus `src/utils/catalog-filter.ts`, `tests/r05-koleksi.test.mjs`, dan `docs/v2-screenshots/r05/`.

---

## Task R06 — Layanan Jahit & Inspirasi Model (PASS)

**Tanggal:** 2026-12-08
**Status:** Selesai — Ditutup (belum ke R07)

### Perubahan Utama & Keputusan Teknis
- **Hero Benefit-First & Dua Jalur Layanan (`src/pages/jahit.astro`, `src/data/tailoring.ts`):**
  - Hero layanan jahit menonjolkan manfaat utama (*"Pilih Kainnya, Kami Jahitkan"* — *"Busana rapi yang pas di badan dan selaras dengan karakter motif batik maupun lurik Anda."*), dipadukan dengan plak tenun/gunting berbasis CSS (*"Pas di Badan, Selaras Kainnya"*) dan `ContactCTA` (`"Konsultasi model"`, otomatis fallback ke `/kontak` saat WhatsApp belum terverifikasi).
  - Menambahkan `tailoringPaths` dengan dua jalur masuk yang jelas: **Pilih Kain + Jahit** (menuju `/koleksi`) dan **Bawa Kain Sendiri** (menuju `/kontak`).
- **Alur Pemesanan Ringkas 4 Langkah (`01`–`04`):**
  - Memadatkan alur pemesanan lama (5 kartu tinggi) menjadi stepper 4 langkah yang ringkas (`01` Pilih Kain, `02` Konsultasi Model & Ukuran, `03` Pengerjaan, `04` Pengambilan) — `1` kolom di mobile dan `4` kolom horizontal di desktop.
  - Menggunakan salinan positif untuk konsultasi dan estimasi: *"Gratis konsultasi model. Biaya jahit disesuaikan dengan kebutuhan Anda; jadwal pengerjaan disepakati bersama sebelum proses jahit dimulai."*
- **6 Kategori dengan Kode Terpisah & Skema `TailoringModel`:**
  - Enam kategori (`Kemeja Pria`, `Blus`, `Tunik`, `Gamis`, `Busana Keluarga`, `Seragam`) kini menggunakan prefix kode model terpisah (`KP`, `BL`, `TN`, `GM`, `BK`, `SR`).
  - Menambahkan tipe `TailoringModel`, daftar `tailoringModels = []`, serta helper `getPublishedTailoringModels()`, `getModelReferenceLabel()` (*"Inspirasi model, bukan hasil jahitan Temu Kain"*), dan `buildWhatsappModelUrl()` yang siap menampung 3–4 model per kategori tanpa merender 18 kartu placeholder kosong saat foto belum tersedia (digantikan `EmptyState` *"Contoh model dapat dilihat saat konsultasi"*).
- **Bagian `#seragam` Tanpa Form/PII:**
  - Bagian khusus `#seragam` (*Seragam Kelompok & Busana Keluarga / Couple*) dipertahankan tanpa `<form>` ukuran tubuh atau input data pelanggan pribadi.

### File yang Dibuat / Diubah
- `src/data/tailoring.ts`
- `src/pages/jahit.astro`
- `tests/tailoring.test.mjs`
- `tests/r06-jahit.test.mjs`
- `docs/v2-screenshots/r06/*.png`
- `docs/progress.md`

### Hasil Pengujian Aktual
- `npm run check`: **PASS** — 57 files, 0 errors, 0 warnings, 1 hint (`document.execCommand` deprecation di `src/pages/kontak.astro:166`).
- `npm run build`: **PASS** — 880ms, 8 page(s) built (`/preview-komponen` tetap tidak masuk output `dist/`).
- `npm test`: **PASS** — 48/48 tests passed (`duration_ms 1019.118125`).
- **Verifikasi Browser (`http://localhost:4322/jahit`):**
  - `0` console errors dan `0` warnings; `10/10` request HTTP `200`; `2` elemen `<img>` (`complete: true`, `naturalWidth: 566`), `0` gambar rusak.
  - Responsif tanpa horizontal overflow: `320×568` (`scrollWidth: 320 <= 320`, `scrollHeight: 4289`), `390×844` (`scrollWidth: 390 <= 390`, `scrollHeight: 3911`), dan `1440×900` (`scrollWidth: 1440 <= 1440`, `scrollHeight: 2526`).
  - Layout terverifikasi: `.tk-stepper` (`1×4` mobile, `4×1` desktop `250px`), `.tk-paths-grid` (`1×2` mobile, `2×1` desktop `524px`), `.tk-cat-grid` (`1×6` mobile, `3×2` desktop `341.33px`).
  - Navigasi CTA terverifikasi: `"Lihat Koleksi Kain"` -> `/koleksi` (HTTP `200`); `"Lihat Lokasi Workshop"` & `"Lihat lokasi workshop"` -> `/kontak` (HTTP `200`).
- **Screenshot Tersimpan:** `docs/v2-screenshots/r06/jahit-320.png`, `jahit-390.png`, `jahit-390-full.png`, `jahit-1440.png`, `jahit-1440-full.png`.

### Keterbatasan & Pekerjaan Berikutnya
- `tailoringModels` masih kosong (`[]`) karena foto referensi/hasil jahit yang disetujui belum tersedia; rendering daftar foto `TailoringModel` di halaman `/jahit` menunggu suplai aset foto berlabel, dan sementara hanya divalidasi pada level helper unit test.
- Nomor WhatsApp, Instagram, TikTok, Facebook, serta tautan Google Maps di `src/config/business.ts` masih `pending_verification`/`null`, sehingga `ContactCTA` masih memakai fallback *"Lihat lokasi workshop"* ke `/kontak`.
- Penyelarasan halaman `/tentang`, `/agenda`, dan `/kontak` (serta Google Maps) menjadi cakupan task berikutnya sesuai rencana refinement.
- **Rollback:** Kembalikan `src/data/tailoring.ts`, `src/pages/jahit.astro`, dan `tests/tailoring.test.mjs` ke versi R05 serta hapus `tests/r06-jahit.test.mjs` dan `docs/v2-screenshots/r06/`.

---

## Task R07 — Tentang, Agenda, Kontak & Footer (PASS)

**Tanggal:** 2026-12-08
**Status:** Selesai — Ditutup (belum ke R08)

### Perubahan Utama & Keputusan Teknis
- **Halaman `/tentang` ([`src/pages/tentang.astro`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/pages/tentang.astro)):**
  - Mengubah tata letak kotak `<Card>` + `<EmptyState>` menjadi komposisi editorial tiga bagian: pembuka kisah keluarga di Wukirsari, Baleharjo, Wonosari dengan plak emblem merek (`loading="eager"`, `harmonize={false}`, latar `#f4ece1` menyatu dengan berkas logo asli tanpa patch kotak), dua pilar editorial (*Pengembangan Koleksi Kain* & *Layanan Jahit & Konsultasi Terbuka* tanpa klaim tahun/jumlah pekerja/statistik fiktif), serta strip `"Dokumentasi workshop kami"` (`#workshop`) dengan tautan ke `/koleksi`, `/jahit`, `/agenda`, dan `/kontak#lokasi`.
- **Logika & Tampilan Agenda ([`src/utils/event.ts`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/utils/event.ts), [`src/components/EventBanner.astro`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/components/EventBanner.astro), [`src/pages/agenda.astro`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/pages/agenda.astro)):**
  - Mempertahankan jadwal satu kali **13 Desember 2026, 06.00–10.00 WIB** (`+07:00`) tanpa generator minggu berikutnya.
  - Menambahkan `resolveEventBannerDisplay` yang dipakai saat SSR build maupun `<script>` client sehingga status dan catatan banner otomatis menyesuaikan timestamp ke `Agenda Terencana`, `Berlangsung Hari Ini`, `Agenda Terdahulu` (tanpa klaim acara berhasil dilaksanakan + menyembunyikan `[data-event-cta]`), atau `Dibatalkan`.
  - Fallback no-JS menampilkan label `"Agenda Terencana"` disertai tanggal, jam WIB eksplisit, dan catatan status berbasis WIB (tidak mengeklaim *upcoming* selamanya).
  - Validasi CTA Google Maps Agenda kini memakai `validatePlatformUrl('googleMaps', event?.mapUrl)`.
- **Halaman `/kontak` & Footer ([`src/pages/kontak.astro`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/pages/kontak.astro), [`src/components/Footer.astro`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/components/Footer.astro)):**
  - Mempertahankan judul `"Mari terhubung."`, menambahkan anchor `#lokasi` (lokasi workshop) dan `#sosial`, menampilkan tombol besar `"Chat WhatsApp (...)"` + topik kontekstual bila WhatsApp terverifikasi, menyesuaikan salinan status sosial parsial maupun kunjungan langsung tanpa kartu `"menunggu verifikasi"`, dan tanpa iframe peta fiktif.
  - Clipboard salin alamat: mensyaratkan `window.isSecureContext && navigator.clipboard?.writeText`, mempertahankan fallback `execCommand` teruji (membungkus `LegacyCopyDocument` agar aman terhadap type check sementara hint TS `execCommand` tetap terdokumentasi 1 buah), dan bila penyalinan gagal akan menyeleksi teks `#alamat-workshop` secara visual + mengisi live region `[data-copy-feedback]` (`role="status" aria-live="polite"`).
  - Footer: menambahkan `aria-current="page"` pada tautan aktif, padding bawah aman terhadap safe-area (`env(safe-area-inset-bottom)`), dan tahun copyright `Math.max(2026, currentYear)`.

### File yang Dibuat / Diubah
- `src/utils/event.ts`, `src/components/EventBanner.astro`, `src/components/Footer.astro`
- `src/pages/tentang.astro`, `src/pages/agenda.astro`, `src/pages/kontak.astro`
- `tests/r07-pages.test.mjs`
- `docs/v2-screenshots/r07/*.png`
- `docs/progress.md`

### Hasil Pengujian Aktual
- `npm run check`: **PASS** — 58 files, 0 errors, 0 warnings, 1 hint (`ts(6387)` pada fallback `execCommand` di `src/pages/kontak.astro:204`).
- `npm run build`: **PASS** — 675ms, 8 page(s) built (`/preview-komponen` tidak masuk `dist/`).
- `npm test`: **PASS** — 52/52 tests passed (`duration_ms 1009.874709`), termasuk pengujian boundary `upcoming`/`ongoing`/`past`/`cancelled`/`invalid`, `/tentang`, `/agenda`, `/kontak`, partial social states, anchor, dan Footer.
- **Verifikasi Browser (`http://localhost:4322` pada `/tentang`, `/agenda`, `/kontak`, preview server dihentikan):**
  - **Console & Network:** `0` errors, `0` warnings, `0` DevTools `[issue]` (setelah perbaikan `eager` pada logo `/tentang`), `100%` request HTTP `200`, `0` gambar rusak.
  - **Responsive tanpa overflow (`scrollWidth === innerWidth`):**
    - `/tentang`: `320×568` (`scrollHeight: 2470`), `390×844` (`scrollHeight: 2179`), `1440×900` (`scrollHeight: 1350`).
    - `/agenda`: `320×568` (`scrollHeight: 1666`), `390×844` (`scrollHeight: 1519`), `1440×900` (`scrollHeight: 1118`).
    - `/kontak`: `320×568` (`scrollHeight: 1534`), `390×844` (`scrollHeight: 1330`), `1440×900` (`scrollHeight: 900`).
  - **Footer:** terlihat utuh di seluruh halaman, seluruhtautan `>= 44px` (`height: 44px`, `0` di bawah 44px).
  - **Interaktif:**
    - `/kontak#lokasi` (`390×844`) menggulir tepat ke `#lokasi` (`top: -0.22`).
    - Klik `"Salin Alamat"` normal: live region `"Alamat workshop berhasil disalin."`.
    - Simulasi gagal clipboard (`navigator.clipboard.writeText` reject + `execCommand` `false`): `#alamat-workshop` terseleksi penuh dan live region menampilkan `"Alamat workshop sudah dipilih — salin manual: Wukirsari, Baleharjo, Wonosari, Gunungkidul, DI Yogyakarta"`.
    - Menu drawer `[data-menu-toggle]` buka/tutup via `Escape` berjalan di `/tentang` & `/agenda` (`390×844`), seluruh tautan ke `/koleksi`, `/jahit`, `/kontak#lokasi` bernilai HTTP `200`.
- **Screenshot Tersimpan:** `docs/v2-screenshots/r07/` (`tentang-{320,390,390-full,1440,1440-full}.png`, `agenda-{320,390,390-full,1440,1440-full}.png`, `kontak-{320,390,390-full,1440,1440-full}.png`, dan `kontak-copy-fallback-390.png`).

### Keterbatasan & Pekerjaan Berikutnya
- Foto workshop asli serta verifikasi aktif nomor WhatsApp, Instagram, Facebook, TikTok, dan tautan Google Maps (`src/config/business.ts`) masih menunggu input/konfirmasi pemilik.
- Mobile polish lanjutan di matriks ukuran lengkap & audit aksesibilitas lintas engine masuk cakupan **R08** berikutnya.
- **Rollback:** Kembalikan `src/utils/event.ts`, `src/components/EventBanner.astro`, `src/components/Footer.astro`, `src/pages/tentang.astro`, `src/pages/agenda.astro`, dan `src/pages/kontak.astro` ke versi R06 serta hapus `tests/r07-pages.test.mjs` dan `docs/v2-screenshots/r07/`.

---

## Task R08 — Mobile UX & Accessibility (PASS — Conditional Real Device UAT)

**Tanggal:** 2026-12-08
**Status:** Selesai — Lulus verifikasi desktop/mobile Chromium & uji terautomasi; menunggu UAT singkat perangkat fisik owner sebelum rilis (belum ke R09)

### Perubahan Utama & Keputusan Teknis
- **Kontras WCAG AA & Non-Text UI ([`src/styles/tokens.css`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/styles/tokens.css), [`src/pages/index.astro`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/pages/index.astro), [`src/pages/koleksi.astro`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/pages/koleksi.astro)):**
  - Menaikkan `--tk-border-strong` dari `rgba(41, 62, 53, 0.34)` (`1.89:1`) ke `rgba(41, 62, 53, 0.56)` (`3.11:1` di `--tk-surface`, `3.01:1` di `--tk-bg`) sehingga batas tombol sekunder, input, filter chip, toggle menu, dan tombol salin memenuhi rasio komponen UI WCAG `>= 3.0:1`.
  - Menambahkan token `--tk-gold-on-dark: #d8c196` (`6.53:1` di `--tk-forest`) untuk menggantikan `--tk-gold` (`4.27:1`) pada teks kecil di atas permukaan gelap (`.tk-plaque-kicker` di Beranda dan `.tk-bundle-saving` di `/koleksi`).
- **Resolusi `aria-labelledby` & Live Status ([`src/components/SectionHeading.astro`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/components/SectionHeading.astro), `index.astro`, `jahit.astro`, `tentang.astro`, `koleksi.astro`):**
  - Menambahkan prop `id?: string` pada `SectionHeading.astro` dan memasangkan ID heading yang sebelumnya hilang (`koleksi-heading`, `jahit-heading`, `lokasi-heading`, `alur-heading`, `model-heading`, `tentang-hero-title`, serta memindah `pilar-koleksi-heading`) agar **100%** `aria-labelledby` di seluruh HTML build mengarah ke ID valid.
  - Menambahkan `role="status" aria-live="polite"` pada `[data-filter-empty]` di `/koleksi`.
- **Skip Link, Drawer Lanskap & Target Sentuh Footer ([`src/layouts/BaseLayout.astro`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/layouts/BaseLayout.astro), [`src/styles/global.css`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/styles/global.css), [`src/components/Header.astro`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/components/Header.astro), [`src/components/Footer.astro`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/components/Footer.astro)):**
  - Menambahkan `tabindex="-1"` pada `<main id="main-content">` (`#main-content:focus { outline: none; }`) serta `[id] { scroll-margin-top: var(--tk-space-5); }`.
  - Menambahkan `max-height: calc(100dvh - var(--tk-header-height)); overflow-y: auto; overscroll-behavior: contain;` pada `.tk-nav` mobile drawer agar tidak terpotong di lanskap/zoom 200%, serta listener `window.matchMedia('(min-width: 48rem)')` untuk menutup drawer otomatis saat transisi orientasi/breakpoint.
  - Memperbaiki `.tk-footer-link` dengan `min-width: var(--tk-tap-min)` (`44px`) dan `padding-inline: var(--tk-space-1)` setelah audit menemukan tautan `"Jahit"` sebelumnya selebar `30.4 × 44px`; kini seluruh 6 tautan footer lolos `>= 44×44px` (`Jahit: 44.0 × 44px`).

### File yang Dibuat / Diubah
- `src/styles/tokens.css`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`
- `src/components/SectionHeading.astro`, `src/components/Header.astro`, `src/components/Footer.astro`
- `src/pages/index.astro`, `src/pages/koleksi.astro`, `src/pages/jahit.astro`, `src/pages/tentang.astro`
- `tests/r08-mobile-a11y.test.mjs`
- `docs/v2-screenshots/r08/*.png` (`before-*` & `after-*`, 37 file)
- `docs/progress.md`

### Hasil Pengujian Aktual
- `npm run check`: **PASS** — 59 files, 0 errors, 0 warnings, 1 hint (`ts(6387)` pada fallback `execCommand` di `src/pages/kontak.astro:204`).
- `npm run build`: **PASS** — 783ms, 8 page(s) built (`/preview-komponen` dikeluarkan dari `dist/`).
- `npm test`: **PASS** — 55/55 tests passed (`duration_ms 1301.93125`), termasuk test rasio kontras WCAG R08, validasi seluruh `aria-labelledby` di `dist/**/*.html`, serta guard layout/drawer/reduced-motion/tap-target.
- **Audit Browser Production Preview (`http://localhost:4322`, preview server dihentikan):**
  - **Matriks 10 Viewport × 6 Rute (`/`, `/koleksi`, `/jahit`, `/tentang`, `/agenda`, `/kontak`):** `320×568`, `360×800`, `375×812`, `390×844`, `414×896`, `430×932`, `768×1024`, `1024×768`, `1440×900`, dan lanskap `844×390` — **100% `scrollWidth === innerWidth` (`0` horizontal overflow)**.
  - **Overflow Check Tanpa Masking CSS (`body.style.overflowX = 'visible'` pada `320×568`, `390×844`, `844×390`):** **0** overflow dan **0** bounding box bertumpuk.
  - **Console & 404:** `0` console errors/warnings pada ke-6 rute utama; `/nonexistent-404` mengembalikan status `404` dengan halaman `404.html` kustom tanpa overflow.
  - **Touch Targets & Footer:** Tidak ada elemen `fixed`/`sticky` yang menutupi footer atau form; pasca-perbaikan `Footer.astro`, ke-6 tautan `.tk-footer-link` memenuhi `>= 44×44px` (`Jahit: 44.0×44px`) di `320`, `390`, dan `1440` (pengecualian wajar hanya link inline prosa `.tk-inline-link` pada footer catatan koleksi `/`).
  - **Keyboard, Zoom 200%, Reduced Motion, History:**
    - `Tab` pertama fokus ke `.tk-skip-link` -> `Enter` memindahkan fokus ke `#main-content` -> `Tab` lanjut ke kontrol di `<main>`.
    - Drawer mobile pada `390×420` (simulasi tinggi minimal lanskap/keyboard virtual) terbuka penuh (`336px <= 356px max-height`), tutup via `Escape` mengembalikan fokus ke toggle, dan rotasi `390×844 -> 844×390` otomatis mereset `aria-expanded="false"`.
    - Simulasi zoom 200% (`style.zoom = '2'` & `720×450`) pada `/`, `/koleksi`, `/kontak`: `scrollWidth === clientWidth`, `0` kontrol terpotong.
    - `prefers-reduced-motion: reduce`: `transitionDuration` pada `.tk-btn` dan `.tk-nav-link` turun dari `0.16s` ke `1e-05s` (`<= 0.01ms`).
    - Navigasi `history.back()` / `history.forward()` antar `/`, `/koleksi` (filter), dan `/kontak#lokasi` berjalan dengan `0` console error.
- **Screenshot Before/After (`docs/v2-screenshots/r08/`):** 4 gambar `before-*` dari baseline serta 33 gambar `after-*` (`320`, `390` above-fold & full, `1440` above-fold & full untuk ke-6 rute, `after-home-landscape-844x390.png`, `after-kontak-landscape-844x390.png`, dan `after-home-drawer-390x420.png`).

### Keterbatasan, UAT Owner & Pekerjaan Berikutnya
- **Engine & Perangkat Fisik:** Playwright WebKit dan Firefox tidak terpasang di environment ini, sehingga pengujian langsung dilakukan pada Chromium (`http://localhost:4322`), sedangkan Safari iOS fisik, Android Chrome fisik, dan browser bawaan Instagram/TikTok memerlukan **UAT singkat oleh owner**:
  - [ ] Buka seluruh rute di **iPhone Safari** & **Android Chrome** (potret, lanskap, dan zoom browser): pastikan teks terbaca, tidak ada geser kanan-kiri, menu mobile lancar, dan keyboard virtual saat mengetik search (bila katalog aktif) tidak menutupi hasil/tombol.
  - [ ] Cek akses dari browser **Instagram/TikTok** serta tombol salin alamat di `/kontak`.
- Integrasi JSON katalog publik & guard privasi masuk cakupan **R09** berikutnya.
- **Rollback:** Kembalikan `src/styles/tokens.css`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/components/SectionHeading.astro`, `src/components/Header.astro`, `src/components/Footer.astro`, `src/pages/index.astro`, `src/pages/koleksi.astro`, `src/pages/jahit.astro`, `src/pages/tentang.astro` ke versi R07 serta hapus `tests/r08-mobile-a11y.test.mjs` dan `docs/v2-screenshots/r08/`.

---

## Task R09 — Public Catalogue Integration & Privacy (PARTIAL — Menunggu Ekspor Aktual)

**Tanggal:** 2026-12-08
**Status:** PARTIAL — Seluruh pipeline validasi, sanitasi, scanner `dist/`, fixture `TEST-*`, dan pengujian terautomasi berstatus **PASS**; status keseluruhan tetap **PARTIAL** karena file ekspor tervalidasi aktual dari `kainops` belum tersedia untuk integrasi produksi (belum ke R10)

### Perubahan Utama & Keputusan Teknis
- **Hardening Validator Katalog ([`src/utils/catalog-validator.ts`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/utils/catalog-validator.ts), [`src/data/catalog.ts`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/data/catalog.ts), [`src/pages/koleksi.astro`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/pages/koleksi.astro)):**
  - Mempertahankan kontrak existing (`schemaVersion: 1`, `updatedAt`, `items`) sekaligus mendukung field opsional `publishedAt` (ISO8601 + timezone atau `null`, dipakai bersama `getCatalogTimestamp` di `/koleksi`).
  - Memperluas penolakan field privat/kredensial hingga nested object & array (`hpp`, `minPrice`, `hargaMinimum`, `margin`, `supplier`, `pelanggan`, `customer`, `transaksi`, `token`, `credential`, `credentials`, `secret`, `apiKey`, `privateKey`, `serviceKey`, `supabase`, `email`, `phone`, `telepon`, `nik`, `cost`, `modal`, `profit`, `laba`) tanpa mencetak nilai sensitif dalam pesan error.
  - Menegakkan kebijakan harga kategori V3 (`batik: 120000`, `lurik: 110000`, `kemeja: 80000`, `baju: 70000`, `hemat: 60000`) serta aturan `bundleEligible` (hanya `true` untuk kategori `batik`).
  - Menolak markup HTML/`<script>` di field teks, path traversal tersandi (`%2e%2e`, `..`, `\`, `?`, `#`), URL eksternal pada `imagePaths`, serta membatasi gambar di `/images/` atau `/brand/`.
  - Menambahkan perlindungan penolakan data uji/demo (`TEST-*`, `DEMO-*`, `MOCK-*`, `DUMMY-*`, `SAMPLE-*`, maupun teks `dummy`/`placeholder`) saat impor produksi default (`allowTestData: false`).
- **Perbaikan Importer & Scanner `dist/` + Exclude Git ([`scripts/import-catalog.mjs`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/scripts/import-catalog.mjs), [`scripts/scan-dist.mjs`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/scripts/scan-dist.mjs), [`.gitignore`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/.gitignore)):**
  - Memperbaiki bug CLI entrypoint (`fileURLToPath(import.meta.url) === path.resolve(process.argv[1])`) agar skrip CLI berjalan benar di direktori berspasi (`Temu Kain Multilink`), dan melengkapi ringkasan diff `addedIds`/`removedIds` sambil tetap menjaga `src/data/catalog.json` lama utuh bila impor gagal atau hanya dry-run.
  - Menambahkan `scripts/scan-dist.mjs` untuk memindai seluruh output `dist/` terhadap kebocoran referensi `kainops`/`supabase`, kredensial/token JWT/PEM, field privat JSON, serta ID `TEST-*`/`DEMO-*`/sampel tanpa mencetak nilai rahasianya.
  - Menambahkan pola `*.sql`, `*.sqlite`, `*.sqlite3`, `*.dump` ke `.gitignore` (melengkapi `imports/`, `.env`, `*.raw.json`).
- **Fixture Sintetis Khusus Test, Dokumentasi Alur & Pengujian ([`tests/fixtures/catalog-r09-synthetic.json`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/tests/fixtures/catalog-r09-synthetic.json), [`tests/r09-catalog-privacy.test.mjs`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/tests/r09-catalog-privacy.test.mjs), [`docs/catalog-contract.md`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/docs/catalog-contract.md)):**
  - Membuat fixture sintetis dengan ID `TEST-*` (`TEST-BTK-001`..`TEST-HID-004`) khusus untuk uji skema tanpa memasukkannya ke `src/data/catalog.json` atau `dist/`.
  - Memperbarui `docs/catalog-contract.md` dengan 6 langkah resmi: **Impor Manual -> Preview -> Approval Owner -> Build & Scan -> Publish -> Rollback**.

### File yang Dibuat / Diubah
- `src/data/catalog.ts`, `src/utils/catalog-validator.ts`, `src/pages/koleksi.astro`
- `scripts/import-catalog.mjs`, `scripts/scan-dist.mjs`, `.gitignore`
- `tests/fixtures/catalog-r09-synthetic.json`, `tests/r09-catalog-privacy.test.mjs`
- `docs/catalog-contract.md`, `docs/progress.md`

### Hasil Pengujian Aktual
- `npm run check`: **PASS** — 61 files, 0 errors, 0 warnings, 1 hint (`ts(6387)` `execCommand` di `src/pages/kontak.astro:204`).
- `npm run build`: **PASS** — 1.28s, 8 page(s) built (`/preview-komponen` dikeluarkan dari `dist/`, `src/data/catalog.json` tetap `items: []`).
- `node scripts/scan-dist.mjs`: **PASS** — `Scanned 13 dist artifacts. Artifact privacy/security scan PASSED (0 findings).`
- `npm test`: **PASS** — 59/59 tests passed (`duration_ms 2225.078833`), termasuk pengujian empty/malformed/duplicate/private nested fields/unsafe URL/HTML XSS/demo IDs/valid schema/dry-run/atomic preserve/CLI execution/dist privacy scan.
- **Uji CLI Langsung:** `node scripts/import-catalog.mjs tests/fixtures/catalog-r09-synthetic.json` keluar dengan status `1` dan pesan `Import rejected. Existing catalog preserved.` (menolak seluruh ID `TEST-*`).

### Blocker, Keterbatasan & Pekerjaan Berikutnya
- **Blocker Integrasi Produksi (Alasan Status PARTIAL):** Belum ada file ekspor sanitized aktual dari project privat `kainops` dan belum ada foto produk asli di `public/images/`, sehingga katalog aktif tetap dalam State A (`items: []`) dan project privat tidak diakses maupun dimodifikasi.
- **Catatan Audit Teknis Kecil:** Pola CLI guard lama `import.meta.url === \`file://${process.argv[1]}\`` masih ada di `scripts/generate-qr.mjs` (tidak disentuh pada R09 karena di luar scope katalog, akan ditangani pada R12).
- Pembuatan & audit SEO/aset/performa serta review advisory dependensi masuk cakupan **R10** berikutnya.
- **Rollback:** Kembalikan `src/data/catalog.ts`, `src/utils/catalog-validator.ts`, `src/pages/koleksi.astro`, `scripts/import-catalog.mjs`, `.gitignore`, dan `docs/catalog-contract.md` ke versi R08 serta hapus `scripts/scan-dist.mjs`, `tests/fixtures/catalog-r09-synthetic.json`, dan `tests/r09-catalog-privacy.test.mjs`.

---

## Task R10 — SEO, Performance & Security (PASS)

**Tanggal:** 2026-12-08
**Status:** Selesai — Lulus pemeriksaan SEO, pipeline gambar, budget transfer aset, security headers, dan `npm audit` (belum ke R11)

### Perubahan Utama & Keputusan Teknis
- **Pipeline Gambar AVIF / WebP + Fallback PNG ([`src/components/Logo.astro`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/components/Logo.astro), [`src/components/MediaImage.astro`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/components/MediaImage.astro), [`docs/asset-checklist.md`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/docs/asset-checklist.md)):**
  - Membuat turunan proporsional `.webp` dan `.avif` dari aset PNG di `public/brand/` tanpa memodifikasi master `brand-assets/` maupun menggambar ulang logo:
    - `temu-kain-logo-horizontal.png`: `80,185 B` -> `.webp` `12,558 B`, `.avif` **`9,886 B`** (`~87.7%` lebih ringan).
    - `temu-kain-logo.png`: `346,710 B` -> `.webp` `18,366 B`, `.avif` **`12,588 B`** (`~96.4%` lebih ringan).
    - `temu-kain-logo-sm.png`: `58,622 B` -> `.webp` `6,314 B`, `.avif` `4,620 B`; `temu-kain-icon.png`: `32,570 B` -> `.webp` `5,552 B`, `.avif` `4,139 B`.
  - Membungkus `Logo.astro` dan `MediaImage.astro` (opsional `avifSrc`/`webpSrc`) dengan `<picture>` + `type="image/avif"` + `type="image/webp"` dan `<img>` fallback PNG; logo header memakai `eager`, sementara logo footer dan `MediaImage` default memakai `lazy` tanpa preload berlebih.
- **SEO Dinamis Berdasarkan `productionUrl` ([`src/utils/seo.ts`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/utils/seo.ts), [`src/pages/robots.txt.ts`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/pages/robots.txt.ts), [`src/pages/sitemap.xml.ts`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/pages/sitemap.xml.ts), [`astro.config.mjs`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/astro.config.mjs)):**
  - Mengganti `public/robots.txt` statis dengan endpoint `robots.txt.ts` dan `sitemap.xml.ts`: pada staging (`productionUrl` masih `pending`), `robots.txt` mengeluarkan `Disallow: /`, halaman memakai `noindex, nofollow`, canonical disembunyikan, dan `dist/sitemap.xml` dihapus saat build; saat `productionUrl` `https://` terverifikasi, `robots.txt` otomatis mengizinkan crawl + `Sitemap:` dan `sitemap.xml` menerbitkan 6 rute publik (tanpa `/preview-komponen` / `404`).
- **Keamanan Dependensi & Headers ([`public/_headers`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/public/_headers), [`docs/public-v2-security.md`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/docs/public-v2-security.md)):**
  - Memperketat CSP pada `public/_headers` dengan menambahkan `font-src 'self'; connect-src 'self';` serta memfinalisasi inventaris & risk triage R10 di `docs/public-v2-security.md`.

### Hasil Pengujian Aktual
- `npm run check`: **PASS** — 64 files, 0 errors, 0 warnings, 1 hint (`execCommand` fallback di `src/pages/kontak.astro:204`).
- `npm run build`: **PASS** — 745ms, 8 halaman publik + `robots.txt` (staging `Disallow: /`), `/preview-komponen` dan `sitemap.xml` dikeluarkan dari `dist/`.
- `node scripts/scan-dist.mjs`: **PASS** — 13 artifak `dist/` dipindai, `0` findings.
- `npm test`: **PASS** — 62/62 tests passed (`duration_ms 1687.07075`).
- `npm audit --omit=dev --json` & `npm audit --json`: **PASS** — `0` vulnerabilities (`186` prod deps / `365` total deps; `astro@7.4.14`, `sharp@0.35.6`, `zod@4.6.7`, `@astrojs/check@0.9.12`).
- **Audit Budget & Lab Performa (`http://localhost:4322/`, Chrome `158.0.0.0`, `390×844` `DPR=2` mobile, preview server dihentikan):**
  - **Budget Aset Statis Beranda (`dist/`):** HTML gzip `6,058 B`, CSS gzip `4,521 B`, inline JS gzip **`1,087 B`** (`<= 50 KB`), header logo AVIF **`9,886 B`** (`<= 180 KB`), 6 font `.woff2` `106,948 B`, favicon `5,373 B` -> estimasi transfer awal **`132,786 B` (`~129.7 KiB`, jauh di bawah batas `600 KB`)**.
  - **3 Pengukuran Konsisten Reload Bebas Cache (`ignoreCache: true`):**
    - Run 1 / 2 / 3 `FCP`: `104 / 96 / 84 ms` (**median `96 ms`**)
    - Run 1 / 2 / 3 `LCP`: `104 / 96 / 84 ms` (**median `96 ms`**; dengan instrumentation CDP trace `1,133 ms`, `TTFB 17 ms`, `RenderBlocking savings: 0 ms` — masih di bawah target lab `<= 2.5 s`)
    - Run 1 / 2 / 3 `CLS`: `0 / 0 / 0` (**median `0`**, di bawah `<= 0.1`)
    - Median `domComplete`: **`46.90 ms`**; total network transfer terukur: **`107,101 B` (`~104.6 KiB`)** across 9 resources, memuat `temu-kain-logo-horizontal.avif`.
  - **Chrome DevTools Mobile `lighthouse_audit` (`mode: navigation`):** **Accessibility `100`**, **Best Practices `100`**, **Agentic Browsing `100`**, **SEO `66`** (51 lolos, 1 gagal yang diharapkan di staging: `is-crawlable` karena `<meta name="robots" content="noindex, nofollow" />`). Skor **Performance** tidak disertakan oleh tool `lighthouse_audit` bawaan dan `lighthouse` CLI tidak terpasang, sementara **INP** merupakan metrik *field* p75 (tidak direkayasa tanpa trafik nyata).
- **Screenshot Tersimpan:** [`docs/v2-screenshots/r10/home-avif-390.png`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/docs/v2-screenshots/r10/home-avif-390.png), [`tentang-avif-1440.png`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/docs/v2-screenshots/r10/tentang-avif-1440.png).

### Keterbatasan & Pekerjaan Berikutnya
- Skor angka Lighthouse Performance penuh (0–100) belum tersedia karena CLI `lighthouse` tidak terpasang dan tool `lighthouse_audit` DevTools mengecualikan kategori Performance; metrik field Web Vitals (khususnya `INP <= 200ms`) menunggu trafik pengguna setelah rilis produksi.
- Regresi akhir seluruh rute & *release gate* masuk cakupan **R11** berikutnya.
- **Rollback:** Kembalikan `src/components/Logo.astro`, `src/components/MediaImage.astro`, `src/utils/seo.ts`, `astro.config.mjs`, `public/_headers`, `docs/asset-checklist.md`, dan `docs/public-v2-security.md` ke versi R09, pulihkan `public/robots.txt`, serta hapus `src/pages/robots.txt.ts`, `src/pages/sitemap.xml.ts`, `public/brand/*.{avif,webp}`, `tests/r10-seo-perf-security.test.mjs`, dan `docs/v2-screenshots/r10/`.

---

## Task R11 — Final Regression & Release Gate (PASS Staging / Conditional NO-GO Production)

**Tanggal:** 2026-12-09
**Status:** Selesai — **PASS untuk staging**; status rilis produksi **NO-GO / Conditional** menunggu verifikasi WA/IG, `productionUrl`, UAT perangkat fisik owner, dan persetujuan deploy

### Perubahan Utama & Keputusan Teknis
- **Final Release-Gate Regression Test ([`tests/r11-release-gate.test.mjs`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/tests/r11-release-gate.test.mjs)):**
  - Memverifikasi artifak `dist/` akhir: ketiadaan `/preview-komponen` dan `sitemap.xml` saat staging, keberadaan `robots.txt` (`Disallow: /`), `404.html`, `_headers`, `noindex` staging di ke-6 halaman, hilangnya tautan pending & referensi internal (`wa.me`, `instagram.com`, `supabase`, `kainops`, fixture/demo ID), serta keketatan harga V3 (`120000`, `110000`, `80000`, `70000`, `60000`, bundle `230000` hemat `10000`).
- **Laporan QA Final & Pembaruan Checklist Rilis ([`docs/public-v2-qa.md`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/docs/public-v2-qa.md), [`docs/release-checklist.md`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/docs/release-checklist.md)):**
  - Menyusun matriks **PASS / PARTIAL / SKIPPED / CONDITIONAL** menyeluruh sesuai bukti aktual R02–R11 beserta jalur screenshot bukti dan langkah UAT singkat owner pada iPhone Safari, Android Chrome, serta in-app browser IG/TikTok.
  - Memperbarui `docs/release-checklist.md` agar sinkron dengan mekanisme `productionUrl` dinamis (`robots.txt.ts` & `sitemap.xml.ts`), font `.woff2` self-hosted, dan aset AVIF/WebP V2.

### File yang Dibuat / Diubah
- `tests/r11-release-gate.test.mjs`
- `docs/public-v2-qa.md`, `docs/release-checklist.md`, `docs/progress.md`

### Hasil Pengujian Aktual (R11)
- `npm run check`: **PASS** — 65 files, 0 errors, 0 warnings, 1 hint (`ts(6387)` `execCommand` di `src/pages/kontak.astro:204`).
- `npm run build`: **PASS** — 762ms, 8 page(s) built + `robots.txt` (`preview-komponen` & pending `sitemap.xml` dikeluarkan dari `dist/`).
- `node scripts/scan-dist.mjs`: **PASS** — `Scanned 13 dist artifacts. Artifact privacy/security scan PASSED (0 findings).`
- `npm test`: **PASS** — 63/63 tests passed (`duration_ms 1764.727375`).
- `npm audit --omit=dev --json`: **PASS** — `0` vulnerabilities (`186` prod / `365` total deps).
- **Verifikasi HTTP Production Preview (`npx astro preview --port 4322`, dihentikan setelah cek):**
  - HTTP `200`: `/`, `/koleksi`, `/jahit`, `/tentang`, `/agenda`, `/kontak`, `/robots.txt`, `/brand/temu-kain-logo-horizontal.avif`, `/brand/temu-kain-og.png`, `/favicon.png`.
  - HTTP `404`: `/sitemap.xml`, `/preview-komponen`, `/nonexistent-404`.
- **Hasil Browser Chromium, Matriks Responsif & Performa (R08 & R10):** Tidak ada perubahan kode UI pasca-verifikasi R10 (`FCP/LCP` median `96 ms`, `CLS 0`, `Accessibility 100`, `Best Practices 100`, `0` overflow di 10 viewport × 6 rute); selengkapnya tercatat di `docs/public-v2-qa.md`.

### Release Gate, UAT & Pekerjaan Berikutnya
- **Staging Release Gate:** **PASS** (siap di-review owner di preview lokal/staging).
- **Production Release Gate:** **NO-GO** (menunggu verifikasi WhatsApp `08813858262`, `productionUrl` `https://`, UAT singkat iPhone Safari / Android Chrome / IG-TikTok, serta persetujuan eksplisit deploy untuk **R12**).

---

## Task R12 — Deployment, QR & Maintenance (PARTIAL — Kesiapan Lengkap, Live Deploy & QR Final Menunggu Approval Owner)

**Tanggal:** 2026-12-09
**Status:** PARTIAL — Kesiapan infrastruktur statis (`wrangler.jsonc`), skrip guard/placeholder QR, pemisahan preview vs produksi, dokumentasi redirect/analytics/rollback, serta `66/66` uji lulus **PASS**; eksekusi deploy live dan generate QR cetak scannable final tetap **BLOCKED** sampai verifikasi WhatsApp, penetapan `productionUrl`, UAT perangkat fisik, dan persetujuan eksplisit owner

### Perubahan Utama & Keputusan Teknis
- **Perbaikan Guard CLI & Validasi URL/UTM QR ([`scripts/generate-qr.mjs`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/scripts/generate-qr.mjs), [`.gitignore`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/.gitignore)):**
  - Memperbaiki deteksi entrypoint CLI (`fileURLToPath(import.meta.url) === path.resolve(process.argv[1])`) agar eksekusi CLI pada direktori berspasi benar-benar menegakkan blokir (`exit=1`) saat `productionUrl` belum terverifikasi.
  - Memperluas blokir host preview/staging/tunnel (`staging.*`, `-preview.*`, `trycloudflare.com`, `ngrok*`), serta menyaring parameter query agar hanya menerima UTM stabil tanpa PII (`utm_source`, `utm_medium`, `utm_campaign`) dan menolak email maupun deret digit nomor telepon/PII.
  - Menambahkan mode placeholder wireframe aman (`buildQrPlaceholderSvg()` & `--placeholder`) bertanda *PLACEHOLDER QR V2 — Quiet zone min. 4 modul — Bukan QRIS · Belum URL Live* sambil menjaga folder `qr-output/` masuk `.gitignore` dan tidak pernah menyentuh `dist/`.
- **Pembaruan Dokumentasi Deployment, Redirect, Analytics & Pemeliharaan ([`docs/deploy-guide.md`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/docs/deploy-guide.md), [`docs/owner-guide-id.md`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/docs/owner-guide-id.md)):**
  - Menyelaraskan alur preview vs produksi dengan V2: `docs/public-v2-qa.md`, `node scripts/scan-dist.mjs`, aktivasi `robots.txt.ts` & `sitemap.xml.ts` otomatis melalui `productionUrl`, aturan redirect `301` pada `public/_redirects` saat domain berubah, serta kebijakan ketat tanpa analytics pihak ketiga yang belum disetujui.
- **Uji Automasi R12 ([`tests/r12-deploy-qr.test.mjs`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/tests/r12-deploy-qr.test.mjs)):**
  - Menguji penolakan domain staging/tunnel & parameter PII, dukungan UTM bersih pada domain `https://` terverifikasi, perilaku CLI blokir (`exit=1`) vs pembuatan wireframe placeholder di direktori sementara, konsistensi `docs/deploy-guide.md`, serta memastikan `qr-output/` absen dari workspace/`dist/`.

### File yang Dibuat / Diubah
- `scripts/generate-qr.mjs`, `.gitignore`
- `docs/deploy-guide.md`, `docs/owner-guide-id.md`
- `tests/r12-deploy-qr.test.mjs`
- `docs/progress.md`

### Hasil Pengujian Aktual (R12)
- `npm run check`: **PASS** — 66 files, 0 errors, 0 warnings, 1 hint (`execCommand` fallback di `src/pages/kontak.astro:204`).
- `npm run build`: **PASS** — 882ms, 8 page(s) built + `robots.txt` (`/preview-komponen` & pending `sitemap.xml` tidak masuk `dist/`).
- `node scripts/scan-dist.mjs`: **PASS** — `Scanned 13 dist artifacts. Artifact privacy/security scan PASSED (0 findings).`
- `npm test`: **PASS** — 66/66 tests passed (`duration_ms 2113.779042`).
- **Uji CLI QR Guard Langsung:** `node scripts/generate-qr.mjs` keluar `exit=1` dengan pesan `QR generation blocked: productionUrl is not verified in src/config/business.ts. Refusing to generate final QR.`

### Blocker Produksi & Ringkasan Kesiapan Akhir V2
- **Yang Sudah Siap:** Arsitektur statis independen Cloudflare (`wrangler.jsonc`), 6 halaman editorial + 404, harga V3 & aturan promo, agenda sekali jalan WIB dengan kadaluarsa klien, pipeline katalog sanitized + scan privasi, SEO & header CSP V2, `66/66` test lolos.
- **P0 Blocker Menuju Produksi & Cetak QR Final:**
  1. Verifikasi aktif WhatsApp (`08813858262`) menjadi `'verified'` di `src/config/business.ts` (Instagram `@temukain_` sangat disarankan).
  2. Penetapan `links.productionUrl` `https://` (`'verified'`) serta persetujuan eksplisit deploy Cloudflare dari owner (`wrangler` CLI belum terpasang di mesin lokal atau dapat via dashboard/Cloudflare Git integration).
  3. UAT perangkat fisik owner (iPhone Safari, Android Chrome, browser IG/TikTok) dan uji scan cetak QR fisik (22 mm, A6, X-banner) setelah URL live aktif.
- **P1/P2 Non-Blocker:** Ekspor katalog produk sanitized dari `kainops` + foto asli (`public/images/`), foto workshop asli (`/tentang` & `/jahit`), referensi model jahit berlabel, Facebook/TikTok/pin Google Maps, serta skor Lighthouse CLI penuh sesudah URL produksi live.
- **Rollback:** Kembalikan `scripts/generate-qr.mjs`, `.gitignore`, `docs/deploy-guide.md`, dan `docs/owner-guide-id.md` ke versi R11 serta hapus `tests/r12-deploy-qr.test.mjs`.


---

## Temu Kain Public V3 — Editorial Digital Storefront & Multilink (READY FOR OWNER APPROVAL)

**Tanggal:** 2026-12-09
**Status:** Selesai di workspace lokal — Seluruh implementasi V3, build produksi `https://temukain.vercel.app/`, QR SVG+PNG terdekode, unit/regression tests (`68/68`), audit keamanan, dan browser QA matriks 102 viewport **PASS**; siap review owner sebelum `git push` / deploy Vercel atau Cloudflare.

### Perubahan Utama V3
- **Aktivasi Tautan Resmi & Identitas Lokasi (`src/config/business.ts`, `src/utils/links.ts`, `src/utils/seo.ts`, `src/utils/event.ts`):**
  - Mengintegrasikan seluruh saluran `owner_provided` dengan metadata `enabled`, `lastTested: null`, & `verificationNote`: Website `https://temukain.vercel.app/`, WhatsApp `08813858262` (`https://wa.me/628813858262` + 8 pesan kontekstual `umum`, `batik`, `lurik`, `pakaian`, `kemeja`, `jahit`, `bundle`, `seragam`), Instagram `@temukain_`, Facebook (`share/1EQMEVCksc/?mibextid=wwXIfr`), TikTok `@temu.kain`, dan Google Maps `Surya Tailor (Temu Kain)` + Plus Code `2J97+469` (`%2B`).
  - Mengaktifkan canonical produksi, `og:image` absolut, `robots.txt` (`Allow: /`), dan `sitemap.xml` (6 halaman publik; `404.html` tetap `noindex, nofollow`; `/preview-komponen` dikecualikan dari `dist/`).
  - Memperhalus copywriting agenda & UI agar 100% berbahasa pelanggan Indonesia tanpa catatan teknis internal jadwal.
- **Navigasi, Komponen & MultilinkHub (`src/components/*`, `src/layouts/BaseLayout.astro`):**
  - `Header.astro`: Breakpoint collapse drawer di `< 56rem` (`896px`) agar aman di iPad Portrait (`768–834px`) dan Split View (`500/600px`), ditambah pill `Chat` WhatsApp dan dropdown `"Lainnya"` (`Tentang`, `Agenda`) di desktop.
  - `MultilinkHub.astro`, `MapsLink.astro`, `WhatsAppCTA.astro`, `QuickLinks.astro`, `SocialLinks.astro`, `BrandIcon.astro`: Mengganti kartu dekoratif hero beranda menjadi hub multilink lengkap berikon resmi (`simple-icons` & `lucide-static`), lengkap dengan kartu akses cepat dan tautan salin alamat.
  - `BaseLayout.astro` & `Footer.astro`: Menambahkan tombol mengambang `.tk-floating-wa` aman-notch untuk layar `< 64rem` dengan ruang bawah footer `>= 5.5rem` agar hak cipta tidak pernah tertumpuk.
- **Halaman & Konfigurasi Hosting + QR (`src/pages/*`, `vercel.json`, `scripts/generate-qr.mjs`):**
  - Menyempurnakan `/`, `/koleksi` (grid 4 kolom desktop & harga V3 + promo Paket 2 Kain Batik Rp 230.000), `/jahit` (`KP-01`–`SR-01`), `/kontak` (listing Google Maps, salin nomor/alamat `aria-live`), `/tentang`, dan `/agenda`, serta memperbaiki `&amp;amp;` di heading workshop `/`.
  - Menambahkan `vercel.json` dan memperbarui `scripts/generate-qr.mjs` dengan generator `CoreImage` + verifikasi dekode otomatis ke `qr-output/temu-kain-qr.{svg,png}` untuk `https://temukain.vercel.app/` (terdekode bersih, tidak ikut ter-deploy ke `public/`/`dist/`).

### File Dokumentasi V3 Baru
- `docs/public-v3-implementation-report.md`
- `docs/public-v3-qa.md`
- `docs/public-v3-responsive-audit.md`
- `docs/public-v3-link-verification.md`
- `docs/public-v3-release-checklist.md`
- `docs/public-v3-missing-assets.md`
- `docs/public-v3-screenshots/` (17 tangkapan layar terverifikasi)


---

## Final Release Gate — Temu Kain Public V3 (Local: GO | Prod Deploy: NO-GO | QR Print: NO-GO)

**Tanggal:** 2026-12-09
**Ringkasan Keputusan (`docs/public-v3-final-release-gate.md`):**
- **Local implementation readiness:** **GO**
- **Production deployment readiness:** **NO-GO** (menunggu persetujuan owner & konfirmasi paket komersial Vercel Pro `$20/seat/bln` vs migrasi gratis komersial ke Cloudflare Workers Static Assets `wrangler.jsonc`)
- **Real-world business & QR-print readiness:** **NO-GO** (menunggu URL komersial permanen disetujui & live, UAT fisik iPhone Safari/Android Chrome/in-app browser, klaim `Klaim bisnis ini` pada Google Business Profile *Surya Tailor (Temu Kain)*, serta proof scan QR cetak)

### Perbaikan Konkret pada Final Release Gate
1. **Google Maps Search & Directions Nyasar ke GBI / Daftar Umum:** Memperbarui query Maps default di `src/config/business.ts` dan `src/utils/links.ts` menjadi `"Surya Tailor (Temu Kain), Wonosari, Gunungkidul"` (serta `"Alun-Alun Wonosari, Gunungkidul"` untuk acara CFD). Teruji langsung di Chrome membuka place card tunggal *Surya Tailor (Temu Kain)* dan rute menuju workshop (tidak lagi ke gereja GBI).
2. **Duplikasi & Overlap Floating WhatsApp Mobile:** Menonaktifkan total `.tk-floating-wa` di `/kontak` (`hideFloatingWhatsapp`) dan mengubahnya menjadi scroll-reveal via `IntersectionObserver` di `src/layouts/BaseLayout.astro` (tersembunyi di `y = 0`, tampil setelah scroll melewati header, `+24.09px` di atas hak cipta footer).
3. **Reflow Penskalaan Teks 200% (`32px`) pada `390×844`:** Mengganti grid 2-kolom statis pada `/`, `/koleksi`, dan `/kontak` dengan `auto-fit` `minmax(min(100%, 10rem), 1fr)` / `minmax(0, 1fr)` serta membungkus label tombol/harga (`flex-wrap`, `overflow-wrap: anywhere`), menurunkan overflow `200%` di `390×844` dari `+143px`/`+157px` menjadi **`0px`** di ke-6 halaman (`/` masih tetap 2 kolom `171px` di `16px`).
4. **Badge Logo `/tentang` & Integritas Test:** Menghapus `harmonize={false}` di `src/pages/tentang.astro` serta memperkuat assertion pada `tests/config.test.mjs`, `r07-pages.test.mjs`, `r10-seo-perf-security.test.mjs`, `r12-deploy-qr.test.mjs`, dan `v3-storefront-multilink.test.mjs`.
5. **Verifikasi Keamanan, CSP & QR Dual Decode:**
   - `npm audit --json` & `npm audit --omit=dev --json`: **`0` vulnerabilities** (`186` prod / `365` total; upgrade `astro@7.4.14`, `sharp@0.35.6`, `zod@4.6.7` sudah sejak `HEAD`).
   - Preview lokal ber-header `vercel.json` (`127.0.0.1:4323`): **`0` pelanggaran CSP**, **`0` console error**, `/preview-komponen` **HTTP `404`**.
   - Dual decode QR CoreImage pada `temu-kain-qr.png` (`1248×1248`) dan `temu-kain-qr.svg` (QuickLook `1024×1024`, `39×39` viewBox, quiet zone `5` modul): keduanya terdekode valid `https://temukain.vercel.app/`.
   - WebKit headless tidak dapat dijalankan lokal (`playwright`/`PyObjC WebKit` tidak terpasang, Swift compiler/SDK mismatch `6.3.1` vs `6.3`, disk tersisa `117 MiB`); diwajibkan UAT iPhone Safari fisik owner.

# Audit Baseline Temu Kain Public (V1 → V2)

- **Tanggal Audit:** 2026-12-08
- **Target V2:** Editorial Digital Storefront + Multilink
- **Sumber Verifikasi:** Inspeksi source code, `npm run check`, `npm run build`, `npm test`, server `astro preview --port 4322`, serta audit browser Chromium pada viewport `1440x900`, `375x812`, dan `320x640`.

---

## 1. Ringkasan Eksekutif

Secara fungsional, teknis, dan keamanan, fondasi V1 sudah kuat: build statis Astro bersih tanpa error, 35/35 test lolos, tidak ada kebocoran data privat `kainops`, dan tidak ada horizontal overflow di `320px`/`375px`. Namun dari perspektif **UI/UX, Brand Strategy, dan Digital Marketing**, tampilan V1 masih terasa seperti halaman informasi administratif/sistem—ditandai oleh pengulangan kartu kotak-dalam-kotak, penggunaan istilah internal/developer di teks pelanggan (*"owner"*, *"SKU"*, *"Asia/Jakarta"*, *"tahap verifikasi"*), pemakaian font fallback sistem (`Georgia` + `system-ui`), serta elemen logo kotak yang kontras terhadap latar kartu hero.

---

## 2. Temuan Terkonfirmasi vs Asumsi

### A. Temuan Terkonfirmasi (Diamati Langsung)

#### P0 (Prioritas Kritis — Blocker Rilis / Kepercayaan Pelanggan)
1. **Saluran kontak utama (WhatsApp & Instagram) belum berstatus `verified`** (`src/config/business.ts`):
   - `whatsapp` dan `instagram` masih `pending_verification`; `facebook`, `tiktok`, `googleMaps`, `productionUrl` masih `null`/`pending`. Akibatnya seluruh CTA konsultasi WA tersembunyi, dan hero CTA jatuh ke `"Lihat Alamat & Info Workshop"` yang kurang mendorong konversi.
2. **Audit dependensi produksi `npm audit --omit=dev`** (diamati di terminal):
   - Ditemukan 5 advisory pada `astro <=7.4.6` (`esbuild`, `sharp`, `zod`), perbaikan memerlukan upgrade mayor `astro@7.4.14`. Mitigasi saat ini: situs memakai `output: 'static'` tanpa SSR/adapter Node/server islands.

#### P1 (Prioritas Tinggi — Pengalaman Pelanggan, Copywriting & Editorial Storefront)
3. **Istilah developer / administratif tampil ke pelanggan** (terkonfirmasi via `grep` dan screenshot):
   - `src/pages/index.astro`: `"Tautan WhatsApp & media sosial sedang dalam tahap verifikasi owner."`, `"Info Paket (Menunggu Ketersediaan)"`, `"Zona waktu operasional: Asia/Jakarta (WIB)."`
   - `src/pages/koleksi.astro`: `"Katalog SKU publik belum dipublikasikan; daftar berikut adalah panduan kategori dan harga resmi."`, `"Daftar SKU satuan belum ditampilkan di situs ini."`
   - `src/pages/jahit.astro`: `"Tautan konsultasi WhatsApp sedang menunggu verifikasi owner."`
   - `src/pages/agenda.astro`: `"Zona Waktu Asia/Jakarta (WIB)"`
   - `src/pages/kontak.astro`: `"verifikasi langsung oleh pemilik"`, `"Menunggu Verifikasi"`, `"sedang dalam tahap verifikasi owner"`, `"Zona waktu: Asia/Jakarta (WIB)"`
   - `src/components/Footer.astro`: `"Kanal kontak daring sedang dalam tahap verifikasi."`
4. **Placeholder input pencarian `/koleksi` terpotong di desktop** (terkonfirmasi di `docs/baseline-screenshots/desktop-koleksi-1440.png`):
   - Pada flex row desktop, `<input type="search">` menyempit sehingga placeholder `"Cari nama, motif, atau kode..."` terpotong menjadi `"Cari nama, motif, atau"`.
5. **Kontras kotak latar logo pada kartu hero** (terkonfirmasi di `docs/baseline-screenshots/desktop-home-1440.png` & `mobile-home-375.png`):
   - `temu-kain-logo-sm.png` memiliki latar `#F3EBDF`, sedangkan kartu hero memakai `--tk-cotton-elevated` (`#FAF6EE`), sehingga muncul kotak persegi yang kontras di sekitar logo, dan identitas *Temu Kain* diulang di header + logo hero + teks hero.
6. **Tipografi brand belum menggunakan font lokal resmi** (`src/styles/tokens.css`, `docs/missing-inputs.md`):
   - File `.woff2` lokal `Cormorant Garamond` dan `Plus Jakarta Sans` belum tersedia sehingga browser merender `Georgia` dan font sistem, mengurangi karakter *Editorial Modern Heritage*.

#### P2 (Prioritas Menengah — Komposisi Visual & Storefront Flow)
7. **Layout `/koleksi` menghasilkan 1 kartu yatim di baris ke-3 pada desktop** (`docs/baseline-screenshots/desktop-koleksi-1440.png`):
   - Grid 2 kolom untuk 5 kategori meninggalkan `Koleksi Hemat` sendirian di baris ketiga.
8. **Kepadatan kartu kotak seragam ("dashboard/admin feel")**:
   - Hampir seluruh section memakai komponen `Card` identik (`#FAF6EE` + border `1px`) sehingga ritme editorial terasa datar dan terlalu teknis.
9. **Urutan prioritas di mobile (`375x812`)**:
   - Hero + 7 item multilink bertumpuk cukup panjang sebelum pengunjung melihat ringkasan harga kain (`Rp120.000` / `Rp110.000`) dan layanan jahit.
10. **`.tk-sr-only` pada label pencarian `/koleksi`**:
    - Terdeteksi oleh pemeriksaan DOM memiliki `scrollWidth: 253 > clientWidth: 1` (aman karena `overflow: hidden` dan `clip: rect(0,0,0,0)`).
11. **Hint deprecations `document.execCommand` di `astro check`**:
    - 1 hint pada `src/pages/kontak.astro:168` (fallback clipboard).

### B. Asumsi (Belum Diukur Langsung)
- Skor lab **Lighthouse / Web Vitals** (`LCP`, `CLS`, `INP`) belum diukur karena `lighthouse` CLI tidak terpasang.
- Pengalaman sentuh dan keterbacaan di **perangkat fisik Safari iOS dan Chrome Android** serta browser **WebKit / Firefox** belum diuji langsung.
- Dampak konversi dari perubahan urutan CTA multilink adalah hipotesis desain UX yang perlu divalidasi setelah WhatsApp aktif.

---

## 3. Hasil Pengujian Aktual Baseline

### Build, Typecheck & Automated Tests
- `npm run check` (`astro check`): **PASS** — 46 files, 0 errors, 0 warnings, 1 hint (`document.execCommand`).
- `npm run build` (`astro build`): **PASS** — 1.50s, 8 static routes (`/preview-komponen` otomatis dihapus dari `dist/`).
- `npm test` (`node --test tests/*.test.mjs`): **PASS** — 35/35 tests passed.

### Audit Browser Preview (`http://localhost:4322`)
- **Console & Network:**
  - `/`, `/koleksi`, `/jahit`, `/tentang`, `/agenda`, `/kontak`: **0 console errors**, **0 warnings**, seluruh request `200`/`304`.
  - `/nonexistent-404`: 1 expected console error `404 (Not Found)` saat merender halaman `404.html` kustom.
- **Responsive Overflow (`320x640` & `375x812`):**
  - `overflow-x: clip` **tidak** menyembunyikan bug overflow nyata pada konten utama: `docScrollWidth === docClientWidth` (`320` dan `375`) dan `0` elemen terlihat yang melampaui `innerWidth` pada `/`, `/koleksi`, dan `/jahit`.
- **Interaksi:**
  - Filter kategori & pencarian `/koleksi`: klik `"Batik"` menyembunyikan 4 kategori lain; ketik `"tidakada"` memunculkan `[data-filter-empty]`; reset ke `"Semua"` mengembalikan seluruh 5 kategori.
  - Tombol `"Salin Alamat"` di `/kontak`: menampilkan feedback `"Alamat workshop berhasil disalin."`.

### Screenshot Baseline Tersimpan
- `docs/baseline-screenshots/desktop-home-1440.png`
- `docs/baseline-screenshots/desktop-koleksi-1440.png`
- `docs/baseline-screenshots/mobile-home-375.png`
- `docs/baseline-screenshots/mobile-koleksi-375.png`

---

## 4. Komponen Reusable & Aset yang Dipertahankan

- **Reusable & Solid:** `BaseLayout.astro`, `Header.astro`, `Footer.astro`, `Logo.astro`, `ButtonLink.astro`, `SectionHeading.astro`, `Card.astro`, `StatusText.astro`, `EmptyState.astro`, `MediaImage.astro`, `EventBanner.astro`, `ProductCard.astro`, serta helper `src/utils/event.ts`, `src/utils/links.ts`, `src/utils/seo.ts`, `src/utils/format.ts`, `src/utils/catalog-validator.ts`.
- **Aset Master & Publik:** `brand-assets/logo utama.png`, `brand-assets/logo breakdown 1.png`, `public/brand/temu-kain-logo.png`, `temu-kain-logo-sm.png`, `temu-kain-og.png`, `public/favicon.png`.

## 5. Daftar Aset Bisnis & Konfigurasi yang Masih Kurang

1. Verifikasi aktif WhatsApp (`08813858262`) & Instagram (`@temukain_`) — **Release Blocker**.
2. URL `productionUrl` final (`https://`) — **Release Blocker**.
3. File font lokal berlisensi `.woff2` (`Cormorant Garamond` & `Plus Jakarta Sans`).
4. Foto produk asli, foto workshop berizin, referensi model jahitan, pin Google Maps, Facebook, TikTok, dan export katalog sanitized dari `kainops`.

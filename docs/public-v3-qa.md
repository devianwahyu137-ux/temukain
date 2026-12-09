# Laporan QA & Release Gate — Temu Kain Public V3

**Tanggal Pembaruan:** 2026-12-09 (Final Release Gate)
**Lingkungan Uji:** Lokal build produksi (`npm run build`), server preview ber-header `vercel.json` (`http://127.0.0.1:4323`) & Chrome DevTools pada macOS Node `v26.3.0`
**Ringkasan Status (3 Gate Terpisah — rujuk lengkap di [`public-v3-final-release-gate.md`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/docs/public-v3-final-release-gate.md)):**
- **Local implementation readiness:** **GO**
- **Production deployment readiness:** **NO-GO** (menunggu persetujuan deploy & verifikasi/keputusan paket hosting komersial Vercel Pro vs Cloudflare gratis komersial)
- **Real-world business & QR-print readiness:** **NO-GO** (menunggu deploy live, UAT perangkat fisik owner, klaim Google Business Profile, & uji scan QR cetak)

---

## 1. Hasil Automated Checks & Build Terbaru (Pasca-Perbaikan Final Gate)

| Pemeriksaan | Perintah | Hasil Aktual | Catatan |
|---|---|---|---|
| Type & Astro Diagnostics | `npm run check` | **PASS** (71 files: `0 errors`, `0 warnings`, `1 hint`) | 1 hint diharapkan: `legacyDoc.execCommand` fallback di `src/pages/kontak.astro:216` |
| Production Static Build | `npm run build` | **PASS** (`465ms`, 8 pages) | `index.html`, `koleksi`, `jahit`, `kontak`, `tentang`, `agenda`, `404.html`, `robots.txt` (`Allow: /`), `sitemap.xml`; `/preview-komponen` dikecualikan |
| Artifact Privacy Scan | `node scripts/scan-dist.mjs` | **PASS** (`0 findings`) | Memindai 13 artifak `dist/` (nol kebocoran field privat, kredensial, fixture, PII) |
| Unit & Regression Tests | `npm test` | **PASS** (`68/68` lulus, `0` gagal, `0` dilewati) | Termasuk penguatan uji integritas di `config`, `r07`, `r10`, `r12`, `v3-storefront-multilink` |
| Dependency Security (Full & Prod) | `npm audit --json` & `npm audit --omit=dev --json` | **PASS** (`0` vulnerabilities) | 186 prod deps / 365 total deps (`astro@7.4.14`, `sharp@0.35.6`, `zod@4.6.7`) |
| HTML Entity Cleanliness | `grep -rnE "&amp;amp;" dist/` | **PASS** (`0` kecocokan) | Bebas entity ganda di seluruh HTML produksi |

---

## 2. Ukuran Artifak Produksi Terbaru (`dist/` & `qr-output/`)

- `dist/index.html`: `63,614 B` | `dist/koleksi/index.html`: `49,735 B` | `dist/jahit/index.html`: `42,897 B`
- `dist/kontak/index.html`: `51,394 B` | `dist/tentang/index.html`: `34,805 B` | `dist/agenda/index.html`: `36,530 B` | `dist/404.html`: `23,902 B`
- `dist/_headers`: `429 B` | `dist/robots.txt`: `73 B` | `dist/sitemap.xml`: `459 B`
- QR Output lokal (`qr-output/`, tidak masuk `dist/` & gitignored): `temu-kain-qr.svg` (`20,039 B`, `viewBox 0 0 39 39`, quiet zone `5` modul di 4 sisi, rasio `1:1`), `temu-kain-qr.png` (`12,457 B`, `1,248×1,248 px`), `URL.txt` (`29 B`), `manifest.json` (`471 B`). **Keduanya** teruji terdekode oleh CoreImage menjadi `https://temukain.vercel.app/` (SVG dirender via QuickLook `1024×1024`).

---

## 3. Audit Browser Chrome Ber-Header CSP (`http://127.0.0.1:4323`)

- **Header Keamanan Terkirim pada Preview Setara Produksi (`vercel.json`):**
  - `Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'none'`
  - `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `Cache-Control: public, max-age=31536000, immutable` pada `/_astro/*`.
- **Kesehatan Route, CSP & Console (`/` , `/koleksi/`, `/jahit/`, `/kontak/`, `/tentang/`, `/agenda/`):**
  - HTTP `200`, **`0` pelanggaran `securitypolicyviolation`**, **`0` console errors**, **`0` page errors**, **`0` failed assets**.
  - `/preview-komponen` mengembalikan **HTTP `404`** memakai `404.html` (`Halaman tidak ditemukan`).
- **Uji Interaktif, Floating WhatsApp & Aksesibilitas:**
  - Floating WhatsApp (`.tk-floating-wa`) tersembunyi di `scrollY = 0` (`320×568` & `390×844`: `visibility: hidden, opacity: 0`, nol halangan kartu hero), muncul saat digulir (`is-visible`, jarak bersih `+24.09px` di atas hak cipta footer), dan sengaja tidak dirender pada `/kontak/` (`document.querySelector('a[data-floating-wa]') === null`).
  - Drawer mobile (`390×844`) & dropdown `"Lainnya"` desktop (`1280×800`) terbuka, tertutup dengan `Escape`, dan mengembalikan fokus ke tombol pemicu di bawah CSP ketat.
  - Tombol `"Salin Alamat"` di `/kontak/` memperbarui live region menjadi `"Alamat workshop berhasil disalin."`.
  - **Penskalaan Teks 200% (`fontSize: 32px` pada `390×844` & `1280×800`):** **`0px` horizontal overflow** (`scrollWidth === clientWidth === innerWidth`) terverifikasi di **`/`**, **`/koleksi/`**, **`/jahit/`**, **`/kontak/`**, **`/tentang/`**, dan **`/agenda/`** pada `390×844` (body naik `16px -> 32px`, `h1` `31.39px -> 60px`; di `/` desktop `1280×800` body `17px -> 34px`, `h1` `50.08px -> 73.28px`), sementara pada `16px` standar layout `/` tetap menampilkan 2 kolom (`171px 171px`) dan seluruh tombol tetap 1 baris rapi.
- **Audit Google Maps Live:** Search & Directions URL baru (`Surya Tailor (Temu Kain), Wonosari, Gunungkidul`) serta CFD (`Alun-Alun Wonosari, Gunungkidul`) diuji langsung di Chrome ke Google Maps dan terbukti mendarat ke place card + rute tujuan *Surya Tailor (Temu Kain)* (tidak lagi ke gereja GBI).

---

## 4. Performa & Keterbatasan Alat

- **Mobile `390×844` (3× reload bebas cache di `/` sebelum penyesuaian ringan CSS):** median **FCP `152.0 ms`**, **LCP `152.0 ms`** (`p.tk-hero-desc`), **CLS `0`**, DOM `407` node, `10` request HTTP `200`, transfer `119,402 B`. *(Diukur via `PerformanceObserver` + `PerformanceNavigationTiming` karena `performance_start_trace` DevTools mengalami `IO.read` error; CLI `lighthouse` dan pengukuran field `INP p75` tidak tersedia lokal.)*
- **WebKit / Safari Lokal:** Pengujian otomatis headless WebKit tidak dapat berjalan karena `playwright` / `PyObjC WebKit` tidak tersedia dan mismatch toolchain Swift lokal (`6.3.1` vs SDK `6.3`); verifikasi WebKit wajib dilengkapi via UAT iPhone Safari fisik.

---

## 5. Screenshot Terkini (`docs/public-v3-screenshots/` — 18 Berkas)

Seluruh tangkapan layar telah diperiksa visualnya setelah perbaikan akhir, termasuk pembaruan `mobile-320-home.png`, `mobile-home-abovefold.png`, `mobile-home-scrolled.png` (baru), `mobile-koleksi.png`, `mobile-kontak.png`, dan `desktop-tentang.png`.

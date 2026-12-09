# Audit Responsif Lintas Perangkat — Temu Kain Public V3

**Tanggal:** 2026-12-09
**Sumber Uji:** Browser Chrome DevTools terhadap server produksi lokal `http://127.0.0.1:4322`
**Total Skenario Terukur:** **102 pengecekan viewport × rute** (`0` kegagalan horizontal overflow)

---

## 1. Ringkasan Matriks Viewport (`scrollWidth <= innerWidth`)

| Kategori Viewport | Ukuran Diuji | Halaman Diuji | Jumlah Cek | Horizontal Overflow | Clipping / Overlap | Mode Header | Status `.tk-floating-wa` |
|---|---|---|---|---|---|---|---|
| **Mobile Kecil & Standar** | `320×568`, `360×800`, `375×812`, `390×844`, `393×852`, `414×896`, `430×932` | `/`, `/koleksi`, `/jahit`, `/kontak` (+ `320×568` & `390×844` di `/tentang`, `/agenda`) | **32** | **0 px** (`32/32`) | `0` | Drawer (`65px` tinggi) | **Aktif** (`display: flex`) |
| **Compact / Split View & Landscape HP** | `500×800`, `600×900`, `844×390` | `/`, `/koleksi`, `/jahit`, `/kontak` | **12** | **0 px** (`12/12`) | `0` | Drawer (`69–73px` tinggi) | **Aktif** (`display: flex`) |
| **iPad Portrait** | `768×1024`, `810×1080`, `820×1180`, `834×1194` | `/`, `/koleksi`, `/jahit`, `/kontak` | **16** | **0 px** (`16/16`) | `0` | Drawer (`73px` tinggi; `< 56rem` / `896px`) | **Aktif** (`display: flex`) |
| **iPad Pro Portrait & iPad Landscape** | `1024×1366`, `1024×768`, `1080×810`, `1180×820`, `1194×834`, `1366×1024` | `/`, `/koleksi`, `/jahit`, `/kontak` | **24** | **0 px** (`24/24`) | `0` | Inline single-row + `Lainnya` (`77px` tinggi) | **Nonaktif** (`display: none`, `>= 64rem`) |
| **Desktop** | `1280×800`, `1440×900`, `1920×1080` | `/`, `/koleksi`, `/jahit`, `/kontak`, `/tentang`, `/agenda` | **18** | **0 px** (`18/18`) | `0` | Inline single-row + `Lainnya` (`77px` tinggi) | **Nonaktif** (`display: none`) |

---

## 2. Verifikasi Perilaku Komponen Kunci per Breakpoint

1. **Collapse Header `< 56rem` (`896px`):**
   - Pada lebar `768px`–`844px` (iPad Mini/Air/Pro 11" Portrait dan mobile landscape), menu inline disembunyikan sehingga merek logo, pill WhatsApp `Chat`, dan tombol menu drawer tidak pernah berhimpitan atau terbungkus ke dua baris.
   - Mulai `>= 896px` (termasuk iPad Landscape `1024×768`, `1080×810`, `1180×820` hingga desktop `1920px`), menu utama tampil 1 baris (`Beranda`, `Koleksi`, `Jahit`, `Kontak`) ditemani menu disclosure `"Lainnya"` (`Tentang`, `Agenda`).
2. **Floating WhatsApp Pill Aman Footer (`< 64rem` / `1024px`):**
   - Muncul di kanan bawah dengan menghormati `env(safe-area-inset-right)` & `env(safe-area-inset-bottom)` pada mobile, split view, dan iPad Portrait (`< 1024px`).
   - Otomatis tersembunyi (`display: none`) di iPad Landscape & Desktop (`>= 1024px`).
   - Teruji pada `/kontak` `390×844` saat digulir ke bagian paling bawah: `padding-bottom` footer (`88px`) menjaga baris hak cipta bersih `24px` di atas ujung atas tombol mengambang.
3. **Adaptasi Grid Konten (`MultilinkHub` & Etalase):**
   - **`< 480px`:** Kartu link hub tersusun vertikal full-width agar mudah dijangkau ibu jari; deretan ikon sosial tetap satu baris.
   - **`500px` – `834px`:** Kartu link hub terbagi menjadi 2 kolom proporsional di dalam hero ringkas (`splitview-500-home.png`, `ipad-portrait-home.png`).
   - **`>= 1024px`:** Hero terbagi 2 kolom (editorial storefront di kiri, `MultilinkHub` di kanan tepat di above-the-fold `desktop-home-abovefold.png`); katalog utama `/koleksi` dan beranda membentuk 4 kolom sejajar (`Batik`, `Lurik`, `Kemeja`, `Baju`).

---

## 3. Arsip Tangkapan Layar Verifikasi (`docs/public-v3-screenshots/`)

- **Desktop (`1440×900`):** `desktop-home-abovefold.png`, `desktop-home-full.png`, `desktop-koleksi.png`, `desktop-jahit.png`, `desktop-kontak.png`, `desktop-tentang.png`, `desktop-agenda.png`
- **Mobile (`390×844` & `320×568`):** `mobile-home-abovefold.png`, `mobile-home-full.png`, `mobile-320-home.png`, `mobile-koleksi.png`, `mobile-jahit.png`, `mobile-kontak.png`
- **Tablet & Split View:** `ipad-portrait-home.png` (`820×1180`), `ipad-portrait-kontak.png` (`768×1024`), `ipad-landscape-home.png` (`1180×820`), `splitview-500-home.png` (`500×800`)

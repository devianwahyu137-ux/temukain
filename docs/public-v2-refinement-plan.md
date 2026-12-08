# Rencana Penyempurnaan Temu Kain Public V2

Rencana ini disusun berdasarkan temuan terkonfirmasi pada `docs/public-v2-audit.md` tanpa menulis ulang arsitektur Astro yang sudah berjalan.

---

## Prinsip Refinement V2

1. Pertahankan seluruh struktur Astro, logo asli tanpa redraw, harga V3, aturan promo, dan batasan privasi `kainops`.
2. Ubah nuansa dari "halaman informasi administratif" menjadi **Editorial Digital Storefront + Multilink** yang hangat, tenang, dan berorientasi pengunjung mobile dari QR/media sosial.
3. Hilangkan seluruh istilah internal/developer dari teks yang dibaca pelanggan.

---

## Tahapan Eksekusi yang Disarankan

### Fase 1 — Pembersihan Copywriting & Perbaikan Bug UI Terkonfirmasi (P1)
- **Tugas:**
  1. Ganti seluruh copywriting teknis/administratif (`"owner"`, `"SKU"`, `"publik"`, `"tahap verifikasi"`, `"Asia/Jakarta"`, `"Menunggu Ketersediaan"`) di `index.astro`, `koleksi.astro`, `jahit.astro`, `agenda.astro`, `kontak.astro`, dan `Footer.astro` dengan bahasa Indonesia yang hangat dan ramah pelanggan (contoh: *"Wonosari, Gunungkidul · Waktu Indonesia Barat (WIB)"*, *"Daftar pilihan motif tersedia langsung melalui konsultasi"*, *"Saluran pemesanan daring segera hadir"*).
  2. Perbaiki lebar minimum input pencarian `#catalog-search` di `src/pages/koleksi.astro` (`min-width: min(100%, 18rem)`) agar placeholder `"Cari nama, motif, atau kode..."` tidak terpotong di desktop.
  3. Samakan latar kontainer hero/logo (`#F3EBDF` atau `mix-blend-mode`/framing editorial yang menyatu) agar `temu-kain-logo-sm.png` tidak tampak seperti kotak tempelan di atas kartu `#FAF6EE`.

### Fase 2 — Peningkatan Editorial Visual & Hierarki Mobile-First (P1–P2)
- **Tugas:**
  1. Tambahkan font lokal berlisensi `Cormorant Garamond` dan `Plus Jakarta Sans` (`.woff2` di `public/fonts/` dengan `@font-face` + `font-display: swap`) bila aset font disediakan/diizinkan, atau pertajam skala tipografi & letter-spacing editorial.
  2. Kurangi kesan "kotak-dalam-kotak" dengan memadukan section editorial terbuka (pembatas hairline Antique Gold `#B79A67`, layout asimetris halus, aksen pola lurik/kawung CSS tipis sesuai `logo breakdown 1.png`) dan membatasi `Card` hanya untuk elemen yang memang membutuhkan kontras/fokus.
  3. Rapikan hero & multilink mobile (`320–430 px`) agar ringkasan nilai utama (harga mulai kain/baju + layanan jahit + akses koleksi) langsung terbaca tanpa pengulangan judul brand yang berlebihan.
  4. Perbaiki grid 5 kategori di `/koleksi` desktop (misal layout 3 kolom + 2 kolom seimbang atau daftar editorial rapi) agar tidak menyisakan 1 kartu yatim di baris terakhir.

### Fase 3 — Kesiapan Rilis & Verifikasi Eksternal (P0)
- **Tugas:**
  1. Konfirmasi & aktifkan `whatsapp` (`https://wa.me/628813858262`) dan `instagram` (`https://www.instagram.com/temukain_/`) di `src/config/business.ts`.
  2. Evaluasi upgrade `astro` (menyikapi temuan `npm audit --omit=dev`) setelah mendapat persetujuan.
  3. Jalankan uji perangkat fisik (Safari iOS & Chrome Android) serta audit Lighthouse sebelum deploy produksi dan pembuatan QR cetak final.

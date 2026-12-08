# Temu Kain Public — Panduan eksekusi 12 task

1. Di terminal folder kainops: `cd ..` lalu `mkdir -p temu-kain-public/brand-assets` dan `cd temu-kain-public`. Buka folder baru sebagai workspace independen. Tidak perlu memindahkan project lama.
2. Ekstrak isi paket ini ke root folder baru (jangan membuat project nested). Masukkan logo asli ke `brand-assets/` dan attach juga ke Gemini bila perlu. Jangan mengganti file master. Jika sudah ada starter publik, salin hanya file yang diketahui aman dan disetujui.
3. Kirim prompt bootstrap di bawah, lalu jalankan file task 01 saja. Lanjut task satu per satu setelah hasil diuji. Task yang PARTIAL boleh dilanjutkan hanya bila tidak menghalangi dependency; P0 harus selesai dulu. Jangan menganggap status agent PASS sebagai bukti tanpa hasil test.
4. Link yang belum diberikan disimpan null dan status pending. Config contoh bukan data yang telah terverifikasi; agent harus menyesuaikan struktur aktual project. Isi link asli nanti, set verified setelah owner menguji, rebuild.
5. Tidak ada deployment atau QR final sampai owner mengizinkan dan URL production benar-benar aktif.

## Prompt bootstrap (copy ke Antigravity)
Aku sudah membuat workspace `temu-kain-public` terpisah dari `kainops`. Aku sudah attach logo asli Temu Kain dan/atau memasukkannya ke `brand-assets/`; tolong cek file yang benar-benar tersedia dan integrasikan tanpa redraw. Baca TEMU_KAIN_PUBLIC_RULES.md, business-config.example.json, dan agent-prompts/01_inisialisasi.md. Kerjakan hanya Task 01, jangan menyentuh aplikasi privat. Link Facebook, TikTok, Maps dan URL production belum tersedia; simpan placeholder internal null/pending dan sembunyikan dari publik. Jalankan build dan pengujian, dokumentasikan hasil nyata di docs/progress.md, lalu berhenti.

## Prompt untuk task berikutnya
Baca TEMU_KAIN_PUBLIC_RULES.md, README project, docs/progress.md, dan file task [NN] yang aku tunjuk. Kerjakan hanya task ini, pertahankan fitur yang sudah bekerja. Implementasikan, uji, perbaiki regresi, catat hasil nyata dan blocker, update progress, lalu berhenti. Jangan deploy/push/ubah DNS tanpa izin.

## Prompt follow-up link
Aku memberikan URL aktual berikut: [ISI LINK]. Periksa format, domain, tujuan dan konfirmasi owner. Perbarui hanya konfigurasi publik dan status verified yang sudah diuji, aktifkan tombol yang relevan, uji navigation, build ulang dan laporkan. Link lainnya tetap null/pending. Jangan deploy atau buat QR final tanpa izin.

## Prompt jika task gagal
Jangan lanjut task baru. Reproduksi error, cari akar masalah, perbaiki sekecil mungkin, tambah regression test jika tepat, jalankan ulang test dan catat hasil nyata. Jangan menghapus validasi/test atau membuat hasil palsu. Jika blocker masih ada, jelaskan solusi dan berhenti.

## Urutan task
- 01 — Inisialisasi workspace & audit starter: `agent-prompts/01_inisialisasi.md`
- 02 — Design system & komponen dasar: `agent-prompts/02_design_system.md`
- 03 — Homepage multilink mobile-first: `agent-prompts/03_homepage.md`
- 04 — Katalog produk & pencarian: `agent-prompts/04_katalog.md`
- 05 — Layanan jahit & inspirasi model: `agent-prompts/05_layanan_jahit.md`
- 06 — Cerita brand & agenda CFD: `agent-prompts/06_brand_agenda.md`
- 07 — WhatsApp, media sosial & Maps: `agent-prompts/07_kontak.md`
- 08 — Import katalog publik dari aplikasi privat: `agent-prompts/08_integrasi_katalog.md`
- 09 — SEO, Open Graph, aksesibilitas & performa: `agent-prompts/09_seo_performa.md`
- 10 — QA mobile, desktop & keamanan: `agent-prompts/10_qa.md`
- 11 — Hosting gratis & domain: `agent-prompts/11_deploy.md`
- 12 — QR permanen & handoff maintenance: `agent-prompts/12_qr_maintenance.md`

## Data yang masih perlu dikirim owner
| Data | Nilai sementara | Tindakan |
|---|---|---|
| Logo master | brand-assets/ (nama aktual menyusul) | Tempatkan dan attach |
| WhatsApp | https://wa.me/628813858262 | Uji aktivasi |
| Instagram | https://www.instagram.com/temukain_/ | Verifikasi profil |
| Facebook Page | null | Salin URL akun asli |
| TikTok | null | Salin URL akun asli |
| Google Maps workshop | null | Salin pin lokasi akurat |
| Maps CFD | null | Opsional, verifikasi lokasi |
| URL produksi | null | Setelah deployment |
| Katalog eksternal | null | Opsional, gunakan route internal dahulu |
| Katalog model eksternal | null | Opsional |
| Foto stok, workshop | belum tersedia | Gunakan foto asli berizin |
| Export katalog sanitized | belum diberikan | Task 08, manual |

Tidak perlu mengisi semua sebelum development. Link dummy hanya internal, tidak tampil pada website.

## Referensi deployment resmi (cek kembali saat Task 11)
- https://docs.astro.build/en/guides/deploy/cloudflare/
- https://developers.cloudflare.com/pages/framework-guides/
- https://developers.cloudflare.com/pages/configuration/build-configuration/

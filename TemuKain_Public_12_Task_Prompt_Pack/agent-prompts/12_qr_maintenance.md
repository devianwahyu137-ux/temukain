# TASK 12 — QR permanen & handoff maintenance

Peran: QA + release engineer.

Baca `TEMU_KAIN_PUBLIC_RULES.md`, konfigurasi dan `docs/progress.md` jika tersedia. Kerjakan hanya task 12.

1. Generate QR statis hanya dari URL production final yang diberikan dan diverifikasi owner serta benar-benar dapat diakses HTTPS. Jangan gunakan localhost, preview, example.com, atau placeholder. Jika belum ada URL, buat script CLI yang menolak input tersebut dan dokumentasikan blocker; jangan membuat QR final.
2. Buat SVG dan PNG hitam di atas putih dengan quiet zone >=4 modules dan resolusi tinggi; tanpa logo overlay. Simpan URL.txt/manifest. QR untuk website bukan QRIS. Uji decode kembali dan cocokkan URL persis; minta owner scan dengan HP iOS/Android. Uji ukuran cetak 22 mm kartu nama (atau perbesar bila tidak terbaca), A6 display dan X-banner. Jangan mengklaim test fisik jika belum dilakukan.
3. Buat docs/owner-guide-id.md Bahasa Indonesia sederhana: edit tautan, aktivasi status, update agenda, impor katalog, ganti foto, rebuild/deploy dengan approval, rollback, menjaga URL lama redirect jika pindah domain. Jelaskan tidak ada sinkronisasi real-time dan tidak ada penyimpanan pelanggan di website.
4. Buat docs/release-checklist.md, daftar missing inputs, arsip aset publik, handoff dan rekomendasi GO/PARTIAL/NO-GO. Jangan menyalin database atau file privat. Final regression build/test dan dokumentasi perintah.
Acceptance: QR final hanya bila URL valid dan approved, decode benar, panduan lengkap, status pengujian nyata tercatat. Stop setelah Task 12.

## Laporan akhir
Status PASS / PARTIAL / BLOCKED; file yang diubah; keputusan teknis; perintah dan hasil test aktual; screenshot bila ada; blocker; rollback; update docs/progress.md. Berhenti setelah task ini.

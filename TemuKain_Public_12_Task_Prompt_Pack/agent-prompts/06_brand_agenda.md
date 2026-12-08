# TASK 06 — Cerita brand & agenda CFD

Peran: Content editor + frontend engineer.

Baca `TEMU_KAIN_PUBLIC_RULES.md`, konfigurasi dan `docs/progress.md` jika tersedia. Kerjakan hanya task 06.

1. Buat `/tentang` dengan cerita usaha keluarga dan keahlian menjahit berdasarkan informasi owner; gunakan narasi faktual tanpa angka tahun, sertifikasi, testimoni, atau klaim kualitas yang belum diverifikasi. Foto workshop aktual hanya jika tersedia dan berizin.
2. Buat `/agenda` dari daftar event terstruktur (id, title, venue, start, end, timezone, status, mapUrl opsional). Agenda launching 13 Des 2026 pukul 06.00–10.00 WIB; jangan menganggap berulang. Status planned, cancelled, completed; event lewat tanpa konfirmasi disebut agenda terdahulu, bukan bukti berlangsung.
3. Buat event card shared dengan homepage; atur penanganan tanggal sebelum, selama, setelah, pembatalan dan timezone. Jika tanggal tidak valid jangan tampilkan. Pengecekan browser dan build-time untuk agenda expired; jangan meninggalkan CTA event lewat.
Acceptance: tanggal dan zona tepat, tidak ada klaim kegiatan sudah terjadi, tidak ada auto-repeat; test boundary waktu dan build.

## Laporan akhir
Status PASS / PARTIAL / BLOCKED; file yang diubah; keputusan teknis; perintah dan hasil test aktual; screenshot bila ada; blocker; rollback; update docs/progress.md. Berhenti setelah task ini.

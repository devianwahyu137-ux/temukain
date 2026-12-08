# TASK 01 — Inisialisasi workspace & audit starter

Peran: Software architect + frontend engineer.

Baca `TEMU_KAIN_PUBLIC_RULES.md`, konfigurasi dan `docs/progress.md` jika tersedia. Kerjakan hanya task 01.

Aku sudah menyiapkan folder baru di luar `kainops`. Aku juga sudah attach logo asli Temu Kain di chat dan/atau memasukkannya ke folder `brand-assets/`. Periksa aset aktual, jangan menganggap lampiran tersedia jika tidak ditemukan.
1. Periksa cwd, Git root, file tree dan apakah ada starter publik yang diberikan. Jangan membaca sibling privat. Jika kosong, inisialisasi Astro static + TypeScript di root ini (jangan buat nested project). Jika ada starter, evaluasi reuse. Pilih Node versi yang kompatibel, satu package manager dan lockfile. Jangan overwrite prompt/aset yang sudah ada.
2. Siapkan struktur src/pages, src/components, src/layouts, src/styles, src/config, src/data, public, docs, tests sesuai framework. Pisahkan brand-assets master dari output publik. Gunakan config contoh sebagai input, bukan otomatis menerbitkan semua nilai.
3. Buat .gitignore, README, docs/progress.md, docs/missing-inputs.md, script dev/build/check/test sesuai stack. Init Git lokal bila belum ada dan root benar; jangan push. Buat halaman awal sederhana untuk memastikan build, tidak perlu desain lengkap.
4. Catat aset logo yang ditemukan (nama, dimensi, varian), daftar data belum tersedia, dan pilihan teknis. Jangan install dependency tanpa alasan.
Acceptance: build lokal sukses; Git root benar; tidak ada file privat; logo master tidak berubah; config dapat dibaca; missing links tetap null/pending. Laporkan perintah start dan port aktual.

## Laporan akhir
Status PASS / PARTIAL / BLOCKED; file yang diubah; keputusan teknis; perintah dan hasil test aktual; screenshot bila ada; blocker; rollback; update docs/progress.md. Berhenti setelah task ini.

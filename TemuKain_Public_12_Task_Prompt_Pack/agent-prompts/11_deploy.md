# TASK 11 — Hosting gratis & domain

Peran: DevOps + security engineer.

Baca `TEMU_KAIN_PUBLIC_RULES.md`, konfigurasi dan `docs/progress.md` jika tersedia. Kerjakan hanya task 11.

1. Baca QA dan cek kembali dokumentasi hosting resmi saat implementasi. Default baru: Cloudflare Workers Static Assets (static output, tidak perlu backend); Cloudflare Pages bila sudah dipilih/tersedia dan kompatibel. Astro static build lazimnya `npm run build` → `dist`; verifikasi di project. Untuk Workers siapkan config static assets directory sesuai dokumentasi dan 404 handling; untuk Pages siapkan build/output sesuai docs. Jangan mengaktifkan binding DB/KV atau paid plan.
2. Buat panduan Git repo baru dan deployment preview/production, environment hanya public config. Jangan push, login, deploy, beli domain atau ubah DNS tanpa approval owner. Pastikan user tahu biaya/limit aktual. Gunakan subdomain gratis yang benar-benar tersedia, jangan menyatakan contoh URL sudah aktif. Custom domain opsional; satu domain + subdomain privat dapat dipakai nanti, DNS terpisah dan auth privat tetap wajib.
3. Sebelum production, minta owner memilih host, memastikan WA/IG dan aset, menyetujui release dan URL. Jika diberi izin, lakukan deployment yang diizinkan, uji HTTPS, routing/404, assets, links, headers, metadata, cache, noindex preview vs index production, mobile. Jangan memasukkan URL preview ke QR final.
4. Catat URL aktual, commit/build, waktu release, prosedur rollback ke deployment sebelumnya, cara update config dan rebuild. Jika akses akun tidak tersedia, siapkan instruksi manual; status PARTIAL, jangan mengarang URL.
Acceptance: config deploy siap; production hanya setelah approval + QA; URL dan HTTPS diverifikasi jika deploy dilakukan; tanpa biaya/aksi tidak disetujui.

## Laporan akhir
Status PASS / PARTIAL / BLOCKED; file yang diubah; keputusan teknis; perintah dan hasil test aktual; screenshot bila ada; blocker; rollback; update docs/progress.md. Berhenti setelah task ini.

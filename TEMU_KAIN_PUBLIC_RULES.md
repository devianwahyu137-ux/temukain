# TEMU KAIN PUBLIC — Aturan tetap untuk Antigravity Gemini

## Mandat
Bangun website publik Temu Kain sebagai digital storefront + multilink, bukan dashboard dan bukan toko checkout online. Kerjakan satu task yang diperintahkan saja. Bertindak sebagai tim terkoordinasi (product manager, frontend engineer, UI/UX, content editor, security, QA, DevOps); jangan mengubah file secara paralel tanpa koordinasi.

## Batas workspace
Project `temu-kain-public` adalah sibling folder `kainops`, dengan Git dan deployment independen. Jangan mengedit, menghapus, memindahkan, atau mengimpor source privat dari folder sibling. Jangan membaca/menyalin `.env`, Supabase credentials, backup, data pelanggan, data finansial, atau database privat. Hanya aset publik dan katalog yang secara eksplisit diberikan owner boleh dipakai. Periksa Git root bukan repository induk privat; hentikan jika salah. Jangan menjalankan reset, force push, atau deployment production tanpa izin. Jangan membeli domain, layanan, atau API berbayar.

## Identitas bisnis — sumber kebenaran
- Brand: Temu Kain. Descriptor: Batik · Lurik · Jahit.
- Tagline: Dari kain menjadi cerita. Sales tagline: Pilih kainnya, kami jahitkan.
- Alamat: Wukirsari, Baleharjo, Wonosari, Gunungkidul, DI Yogyakarta.
- WA: 08813858262; E.164 +628813858262; URL kandidat https://wa.me/628813858262 (aktivasi belum diuji).
- Instagram: @temukain_; URL kandidat https://www.instagram.com/temukain_/ (cek akun aktual).
- Facebook, TikTok, Maps, domain production: belum diberikan. Simpan null dan status pending. Tidak boleh membuat tautan palsu.
- Agenda launching: Minggu, 13 Desember 2026, CFD Alun-Alun Wonosari, 06.00–10.00 WIB (Asia/Jakarta); agenda terencana, bukan kegiatan yang telah terjadi. Jangan menganggap berulang setiap Minggu tanpa konfirmasi.
- Harga V3 (rupiah integer): batik katun 120000/potong; lurik 110000/potong; kemeja batik 80000/pcs; baju batik 70000/pcs; koleksi hemat bertanda 60000/pcs jika tersedia. Dua kain batik bertanda 230000/paket, hemat 10000 dari 240000. Tidak bisa digabungkan promo lain. Tampilkan promo jika masih dikonfirmasi berlaku; jangan mengklaim stok real-time. Tidak ada harga coret fiktif.
- Layanan: kain batik/lurik, baju siap pakai, jahit custom, paket kain + jahit, seragam kelompok, busana keluarga/couple. Gratis konsultasi model; biaya jahit dan jadwal berdasarkan penawaran, jangan karang tarif atau waktu pengerjaan.

## Visual identity
Editorial Modern Heritage, hangat, sederhana, modern, tidak terlihat seperti template Linktree atau dashboard. Deep Forest #293E35; Natural Cotton #F3EBDD; Soga Brown #79563D; Antique Gold #B79A67. Cormorant Garamond untuk editorial, Plus Jakarta Sans untuk isi; jika font asli tidak tersedia gunakan fallback serif/sans yang layak dan dokumentasikan. Gunakan font berlisensi, host lokal jika tersedia. Logo yang dilampirkan owner atau disimpan di `brand-assets/` adalah master: jangan redraw, recolor, stretch, crop bagian logo, atau mengganti huruf. Simpan master apa adanya, buat salinan optimasi proporsional. Jika tidak tersedia, gunakan nama brand sebagai teks sementara hanya di development dan tandai blocker sebelum rilis. Gambar AI hanya ilustrasi dengan label, bukan stok, staf, workshop, atau testimoni aktual. Jangan gunakan gambar random/hotlink atau aset tanpa izin. Foto asli yang belum tersedia tidak perlu dipalsukan; gunakan empty state yang elegan.

## Teknis
Default Astro static + TypeScript; CSS biasa atau Tailwind jika benar-benar membantu. Gunakan framework existing jika starter publik yang diberikan sudah layak. Tidak perlu SSR, database, login, checkout, payment gateway, atau form yang menyimpan data. Gunakan WhatsApp click-to-chat dengan pesan yang di-encode. Central config untuk identitas, links, agenda, harga, promo; data katalog publik terpisah, skema ketat. `lang=id`, timezone Asia/Jakarta, format rupiah `Intl.NumberFormat('id-ID')`, mobile first (320–430 px), keyboard/focus, kontras, reduced motion, tap target 44–48 px sebagai target desain. Tidak ada horizontal overflow. Minimal JavaScript; tanpa tracker/cookie pihak ketiga secara default. Jangan munculkan placeholder/dummy links ke publik. Link pending disembunyikan, bukan href="#". Tidak ada CTA palsu.

## Siklus kerja setiap task
Baca aturan ini, README, docs/progress.md, dan task aktif. Periksa hasil sebelumnya; jangan menebak implementasi. Perubahan kecil, jaga fitur existing; gunakan lockfile dan versi kompatibel. Lakukan build, typecheck, lint dan test yang relevan (jika skrip belum ada, tambahkan sesuai scope). Catat perintah serta hasil yang benar-benar dijalankan. Simpan screenshot bila pengujian browser tersedia; jangan mengarang. Update docs/progress.md dan catat keputusan, file, blocker, rollback (tanpa reset destruktif). Status PASS / PARTIAL / BLOCKED. Jika ada kekurangan non-esensial, kerjakan bagian lain dengan placeholder internal; jika blocker keamanan/risiko data/aksi eksternal, berhenti dan minta persetujuan. Jangan menjalankan task berikutnya secara otomatis. Jangan publish repo atau deploy tanpa izin.

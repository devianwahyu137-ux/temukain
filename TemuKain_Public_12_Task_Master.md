# TEMU KAIN PUBLIC — Master prompt 12 task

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

---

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

---

# TASK 02 — Design system & komponen dasar

Peran: UI/UX designer + frontend engineer.

Baca `TEMU_KAIN_PUBLIC_RULES.md`, konfigurasi dan `docs/progress.md` jika tersedia. Kerjakan hanya task 02.

1. Audit logo dari brand-assets dan lampiran owner. Simpan master tanpa perubahan; jika perlu optimasi PNG/WebP secara proporsional, dokumentasikan nama sumber dan output. Jangan membuat emblem baru. Jika tidak ada ikon asli, gunakan favicon sederhana dari aset yang valid atau placeholder dev.
2. Buat token warna, tipografi, spacing, radius, focus, layout responsive dan aturan gambar. Serif hanya untuk headline, sans untuk isi. Gunakan aksen emas secara hemat dan kontras teks yang cukup. Hindari gradient, glassmorphism, animasi ramai, ornamen berlebihan.
3. Buat BaseLayout, Header, Footer, Logo, ButtonLink, SectionHeading, Card, StatusText, EmptyState, dan komponen gambar reusable. Desktop max-width yang wajar, mobile nyaman dengan satu kolom dan safe-area. Navigasi sederhana (Beranda, Koleksi, Jahit, Kontak); jangan link halaman yang belum dibuat.
4. Buat preview internal komponen (jangan ikut publish) untuk variasi terang/gelap dan state disabled/focus.
Acceptance: logo proporsional, token konsisten, tap target 44–48 px, teks dapat dibesarkan, focus terlihat, 320px tidak overflow; build/test. Jangan membangun katalog/homepage penuh dulu.

## Laporan akhir
Status PASS / PARTIAL / BLOCKED; file yang diubah; keputusan teknis; perintah dan hasil test aktual; screenshot bila ada; blocker; rollback; update docs/progress.md. Berhenti setelah task ini.

---

# TASK 03 — Homepage multilink mobile-first

Peran: Product designer + frontend engineer.

Baca `TEMU_KAIN_PUBLIC_RULES.md`, konfigurasi dan `docs/progress.md` jika tersedia. Kerjakan hanya task 03.

1. Implementasi `/`: logo, descriptor, tagline, hero editorial singkat, CTA WhatsApp (hanya jika verified) atau fallback Instagram verified/teks kontak, link koleksi, layanan jahit, model jahitan, seragam/busana keluarga, agenda dan lokasi. Social icon hanya untuk URL verified. Jangan membuat menu yang menuju 404; aktifkan ketika route siap.
2. Tampilkan event terencana dari config, bukan jadwal palsu. Agenda yang lewat tidak menjadi CTA aktif; gunakan waktu Asia/Jakarta saat render/build dan uji perilaku setelah end tanpa bergantung pada rebuild untuk banner yang tampil di browser.
3. Jika foto hero belum ada, gunakan layout tipografi dan tekstur grafis CSS ringan; jika ilustrasi yang diberikan dipakai, beri label jelas. Tidak boleh menggunakan foto AI sebagai stok nyata.
4. Desktop editorial dengan ruang kosong cukup, mobile prioritas CTA di atas fold, tanpa overlay menghalangi isi. Tambah footer alamat dan kontak yang valid.
Acceptance: semua CTA aktif menuju tujuan valid, link pending tersembunyi, tanpa fake QR/stock, mobile 320/360/390/430 px, keyboard dan build lulus.

## Laporan akhir
Status PASS / PARTIAL / BLOCKED; file yang diubah; keputusan teknis; perintah dan hasil test aktual; screenshot bila ada; blocker; rollback; update docs/progress.md. Berhenti setelah task ini.

---

# TASK 04 — Katalog produk & pencarian

Peran: Retail analyst + frontend engineer.

Baca `TEMU_KAIN_PUBLIC_RULES.md`, konfigurasi dan `docs/progress.md` jika tersedia. Kerjakan hanya task 04.

1. Implementasi `/koleksi` dengan kategori Batik, Lurik, Kemeja, Baju, Koleksi Hemat dan informasi Bundle. Gunakan harga V3 dari config; harga per satuan jelas. Promo hanya tampil aktif jika disetujui dan tersedia, syarat dua kain bertanda dan tanpa promo ganda selalu terlihat.
2. Jika belum ada data SKU, tampilkan panduan kategori dan pesan “Hubungi kami untuk pilihan motif dan ketersediaan”, jangan mengisi stok dummy. Jika data valid tersedia, buat kartu produk foto asli, nama, kode publik, motif, ukuran/bahan, harga, status dan CTA chat dengan kode serta nama produk yang di-encode. Sembunyikan item unpublished; status sold out tidak dapat dipesan sebagai tersedia.
3. Tambah filter kategori, pencarian nama/motif/kode, dan empty state. Tidak perlu cart, checkout atau akun. Sediakan fallback tanpa JS untuk daftar kategori/produk.
4. Gunakan data sample hanya fixture tests di luar public output; timestamp katalog dan pernyataan ketersediaan perlu konfirmasi.
Acceptance: harga 120k/110k/80k/70k/60k dan bundle 230k sesuai, tanpa stok rekaan, filter berfungsi, link chat valid bila verified, tampilan mobile baik.

## Laporan akhir
Status PASS / PARTIAL / BLOCKED; file yang diubah; keputusan teknis; perintah dan hasil test aktual; screenshot bila ada; blocker; rollback; update docs/progress.md. Berhenti setelah task ini.

---

# TASK 05 — Layanan jahit & inspirasi model

Peran: Tailoring content specialist + frontend engineer.

Baca `TEMU_KAIN_PUBLIC_RULES.md`, konfigurasi dan `docs/progress.md` jika tersedia. Kerjakan hanya task 05.

1. Buat `/jahit`, `/model-jahitan`, `/seragam` atau section terpisah yang jelas. Jelaskan alur pilih kain → konsultasi → konfirmasi harga dan ukuran → pengerjaan → pengambilan. Gratis konsultasi model, bukan gratis jasa jahit. Jangan menampilkan estimasi biaya/tenggat yang belum disetujui.
2. Kategori referensi sementara: kemeja pria, blus, tunik, gamis, busana keluarga, seragam. Gunakan katalog asli yang owner berikan; jika 6 kategori × 3–4 model belum ada, tampilkan daftar kategori saja. Jangan karang portofolio/model yang sudah dibuat. Gambar AI/inspirasi berlabel “Referensi model, bukan hasil jahitan aktual”. Jangan menggunakan gambar tanpa hak.
3. Tautan chat kontekstual untuk konsultasi model, seragam, atau busana keluarga, dengan pesan awal yang dapat diedit pelanggan. Jangan meminta ukuran badan atau data pelanggan di website publik; konsultasi langsung melalui WA.
Acceptance: layanan mudah dimengerti, navigasi antarhalaman benar, CTA tidak mengklaim tarif/hasil/kapasitas, no fake images, build lulus.

## Laporan akhir
Status PASS / PARTIAL / BLOCKED; file yang diubah; keputusan teknis; perintah dan hasil test aktual; screenshot bila ada; blocker; rollback; update docs/progress.md. Berhenti setelah task ini.

---

# TASK 06 — Cerita brand & agenda CFD

Peran: Content editor + frontend engineer.

Baca `TEMU_KAIN_PUBLIC_RULES.md`, konfigurasi dan `docs/progress.md` jika tersedia. Kerjakan hanya task 06.

1. Buat `/tentang` dengan cerita usaha keluarga dan keahlian menjahit berdasarkan informasi owner; gunakan narasi faktual tanpa angka tahun, sertifikasi, testimoni, atau klaim kualitas yang belum diverifikasi. Foto workshop aktual hanya jika tersedia dan berizin.
2. Buat `/agenda` dari daftar event terstruktur (id, title, venue, start, end, timezone, status, mapUrl opsional). Agenda launching 13 Des 2026 pukul 06.00–10.00 WIB; jangan menganggap berulang. Status planned, cancelled, completed; event lewat tanpa konfirmasi disebut agenda terdahulu, bukan bukti berlangsung.
3. Buat event card shared dengan homepage; atur penanganan tanggal sebelum, selama, setelah, pembatalan dan timezone. Jika tanggal tidak valid jangan tampilkan. Pengecekan browser dan build-time untuk agenda expired; jangan meninggalkan CTA event lewat.
Acceptance: tanggal dan zona tepat, tidak ada klaim kegiatan sudah terjadi, tidak ada auto-repeat; test boundary waktu dan build.

## Laporan akhir
Status PASS / PARTIAL / BLOCKED; file yang diubah; keputusan teknis; perintah dan hasil test aktual; screenshot bila ada; blocker; rollback; update docs/progress.md. Berhenti setelah task ini.

---

# TASK 07 — WhatsApp, media sosial & Maps

Peran: Frontend engineer + content QA.

Baca `TEMU_KAIN_PUBLIC_RULES.md`, konfigurasi dan `docs/progress.md` jika tersedia. Kerjakan hanya task 07.

1. Buat `/kontak`. Gunakan business config contoh; nomor WA 08813858262 dan IG @temukain_ diketahui tetapi tautan masih perlu tes. Facebook, TikTok, Maps, domain, katalog eksternal tetap null/pending. Simpan daftar placeholder di docs/missing-inputs.md; jangan render tautan dummy atau username tebakan.
2. Buat helper validasi URL HTTPS dan host/path sesuai platform, status verified terpisah dari value. Escape dan encode pesan WA menggunakan URLSearchParams/encodeURIComponent; nomor internasional tanpa + pada wa.me. Pesan kontekstual produk/jahit/seragam. Jangan mengirim pesan otomatis. External links yang buka tab baru gunakan rel aman.
3. Alamat tampil sebagai teks. Maps hanya setelah pin diverifikasi owner; tidak membuat koordinat atau embed tracker. Sediakan tombol salin nomor/alamat dengan feedback dan fallback yang bekerja; bila WA belum verified, tampilkan nomor sebagai kontak yang belum diuji hanya di preview atau gunakan fallback yang disetujui.
4. Sediakan panduan owner mengisi URL asli dalam satu config, mengganti status dan rebuild. Uji null, URL salah, javascript:, domain yang meniru platform, pesan dengan karakter Indonesia, serta link verified. Jangan klaim telah menghubungi akun.
Acceptance: tidak ada dead links, dummy, QR palsu; data kontak konsisten; validasi dan build lulus.

## Laporan akhir
Status PASS / PARTIAL / BLOCKED; file yang diubah; keputusan teknis; perintah dan hasil test aktual; screenshot bila ada; blocker; rollback; update docs/progress.md. Berhenti setelah task ini.

---

# TASK 08 — Import katalog publik dari aplikasi privat

Peran: Data engineer + security engineer.

Baca `TEMU_KAIN_PUBLIC_RULES.md`, konfigurasi dan `docs/progress.md` jika tersedia. Kerjakan hanya task 08.

1. Jangan mengakses repository/database privat. Minta owner memberikan contoh export sanitized dari menu Website & Katalog jika tersedia; jika tidak, implementasi kontrak provisional dan fixture tests saja. Dokumentasikan mapping terhadap kontrak aktual jika nanti diberikan; jangan mengarang struktur export privat.
2. Usulkan schemaVersion 1, updatedAt ISO8601, items array. Allowlist item: publicId, name, category, motif?, color?, material?, dimensions?, size?, price (integer IDR), availability (available/sold_out/ask), bundleEligible (boolean), imagePaths (relative local public assets), published (boolean). PublicId unik; hanya data approved. Validasi enum, panjang, tipe, range, path traversal, file foto, timestamp dan duplicate. Jangan mengandalkan regex nama kolom saja; reject unknown fields secara default termasuk nested. Jika ada field privat (hpp, margin, supplier, pelanggan, transaksi, harga minimum, credentials), tolak dan minta export sanitized baru. Jangan simpan raw import ke dist atau Git.
3. Buat script import/validate yang output canonical allowlisted JSON dengan atomic replace hanya jika valid; preview/diff dan approval owner sebelum publikasi. Jika invalid, pertahankan katalog terakhir yang valid. Jika belum ada produk, gunakan [] dan kategori dari config; jangan mengubah stok real-time. Jika data lama, tampilkan tanggal update dan konfirmasi via WA. Tambahkan panduan hapus/publish sold_out dan rollback.
4. Test fixture valid, kosong, duplicate, harga negatif, unknown field, PII nested, path traversal, missing image dan status invalid. Scan output build untuk field rahasia dan fixture. Tidak ada API/database privat.
Acceptance: schema/test pass, import gagal tidak merusak data, katalog render hanya data approved, dokumentasi kontrak tersedia.

## Laporan akhir
Status PASS / PARTIAL / BLOCKED; file yang diubah; keputusan teknis; perintah dan hasil test aktual; screenshot bila ada; blocker; rollback; update docs/progress.md. Berhenti setelah task ini.

---

# TASK 09 — SEO, Open Graph, aksesibilitas & performa

Peran: SEO + performance + accessibility engineer.

Baca `TEMU_KAIN_PUBLIC_RULES.md`, konfigurasi dan `docs/progress.md` jika tersedia. Kerjakan hanya task 09.

1. Set title/description unik Bahasa Indonesia, lang=id, metadata OG, social preview, favicon dari logo asli, canonical dan sitemap hanya setelah production URL valid. Preview/staging noindex; robots bukan kontrol akses. Jangan mengklaim review/rating/schema palsu. Structured data LocalBusiness/Organization hanya fakta yang terverifikasi, tanpa koordinat/jam workshop rekaan.
2. Buat OG image 1200×630 dengan logo asli ditempatkan proporsional, judul brand, descriptor dan desain editorial. Gunakan aset berizin; jika belum tersedia, komposisi tipografi yang sederhana, jangan redraw logo. URL gambar OG absolut setelah production URL diketahui.
3. Optimasi gambar lokal WebP/AVIF bila cocok, srcset/sizes, width/height, lazy loading bawah fold, hero prioritization bila perlu, font subset/hosting lokal berlisensi. Hindari third-party scripts. Semantik HTML, heading order, alt text, keyboard, focus, contrast, reduced-motion. 320px reflow.
4. Jalankan build dan audit Lighthouse/axe jika tools tersedia; catat kondisi pengujian. Target LCP <=2.5s, CLS <=0.1, INP <=200ms sebagai target pengalaman (field INP tidak dapat diklaim dari lab); jangan mengarang skor. Perbaiki masalah dalam scope.
Acceptance: no broken meta, OG benar, noindex staging, tidak ada gambar/font tidak berizin, aksesibilitas/performa diperiksa dengan bukti.

## Laporan akhir
Status PASS / PARTIAL / BLOCKED; file yang diubah; keputusan teknis; perintah dan hasil test aktual; screenshot bila ada; blocker; rollback; update docs/progress.md. Berhenti setelah task ini.

---

# TASK 10 — QA mobile, desktop & keamanan

Peran: QA engineer + security engineer.

Baca `TEMU_KAIN_PUBLIC_RULES.md`, konfigurasi dan `docs/progress.md` jika tersedia. Kerjakan hanya task 10.

1. Uji build production dan preview, bukan hanya dev server. Buat/rapikan test suite unit untuk config, URL, event, harga dan schema; browser E2E untuk navigation, search/filter, CTA, empty state, 404, expired event dan link pending. Uji 320/360/390/430/768/1440 px, keyboard, zoom, slow network, reduced motion; Chromium, WebKit, Firefox jika tersedia. Uji Safari iOS dan Chrome Android fisik oleh owner; jangan menyebut emulator sebagai perangkat asli.
2. Verifikasi tidak ada akses ke private app, tidak ada auth/DB client privat, secret, backup, HPP, supplier, customer, fixture/dummy, atau data yang tidak disetujui di dist. Periksa dependency, CSP/security headers sesuai host (uji agar tidak merusak site), URL injection/XSS, path traversal, broken links, privacy. Jangan mengaktifkan analytics tanpa persetujuan.
3. Pastikan harga/promo, logo, alamat, tanggal agenda dan status link benar. Catat missing input mana release blocker dan mana boleh disembunyikan. Jalankan UAT sederhana: scan QR simulasi URL preview bukan cetak, cari harga, konsultasi, cari lokasi; jangan kirim WA otomatis.
4. Buat docs/qa-report.md berisi test, actual result, PASS/PARTIAL/BLOCKED, screenshot, perintah reproduksi, risiko, dan release recommendation. Perbaiki defect yang ditemukan, rerun tests.
Acceptance: tidak ada P0 (kebocoran, CTA rusak utama, harga salah, logo hilang, build gagal); status NO-GO bila P0 atau test kritis belum dijalankan. Tidak ada deploy production.

## Laporan akhir
Status PASS / PARTIAL / BLOCKED; file yang diubah; keputusan teknis; perintah dan hasil test aktual; screenshot bila ada; blocker; rollback; update docs/progress.md. Berhenti setelah task ini.

---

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

---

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

---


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

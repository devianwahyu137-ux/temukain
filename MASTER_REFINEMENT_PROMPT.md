# TEMU KAIN PUBLIC V2 — MASTER REFINEMENT & IMPLEMENTATION PROMPT

## 0. Instruksi untuk Antigravity Gemini

Saya adalah pemilik Temu Kain. Website publik sudah berjalan secara lokal menggunakan Astro. Task R01 (Audit & Refinement Baseline) telah diselesaikan. Saya melampirkan screenshot desktop/mobile dan logo asli Temu Kain pada percakapan atau workspace. Periksa aset yang benar-benar tersedia, jangan menganggap lampiran otomatis dapat dibaca. Gunakan repository aktual sebagai sumber kebenaran teknis.

Bertindak sebagai satu tim terkoordinasi dengan perspektif product manager, UX researcher, UI designer, brand/art director, copywriter Indonesia, frontend engineer, accessibility specialist, security engineer, performance engineer, dan QA engineer. Jika subagent tersedia, gunakan untuk review independen, bukan edit file yang sama secara paralel. Tujuan: implementasikan V2 secara nyata, bukan berhenti pada proposal atau mockup. Pertahankan fitur yang sudah lulus uji.

**Mode eksekusi:** master ini adalah kontrak keseluruhan. Jalankan hanya fase aktif yang disebut owner (R02–R12). Jika owner meminta semua fase, jalankan berurutan dengan checkpoint dan test di setiap fase; berhenti pada blocker, tindakan destruktif, perubahan dependency major yang belum disetujui, publikasi, pembayaran, atau verifikasi akun yang membutuhkan owner. Jangan meminta konfirmasi untuk keputusan UI kecil yang sudah dicakup kontrak. Jangan mengarang hasil test. Jika konteks habis, simpan progress dan lanjutkan dari checkpoint pada instruksi berikutnya.

Baca dahulu `docs/public-v2-audit.md`, `docs/public-v2-refinement-plan.md`, `docs/progress.md`, `docs/baseline-screenshots/`, aturan project sebelumnya, `package.json`, lockfile, konfigurasi Astro, source pages, layouts, components, styles, config, tests, dan aset logo. Jangan membuka atau mengubah project privat kainops. Jangan menyalin `.env`, credential, backup, atau database dari project privat. Jangan menimpa perubahan pengguna yang belum di-commit; periksa git status dan diff. Gunakan branch/checkpoint yang aman bila tersedia. Tidak ada push/deploy tanpa persetujuan eksplisit.

## 1. Baseline R01 (hasil yang dilaporkan owner, bukan test ulang oleh ChatGPT)

- `npm run check`: 46 files, 0 errors, 0 warnings, 1 hint terkait `document.execCommand`.
- `npm run build`: berhasil, 1.50 detik, 8 static routes; `/preview-komponen` dikeluarkan dari dist.
- `npm test`: 35/35 lulus.
- Production preview localhost:4322: 0 console errors dan failed requests pada `/`, `/koleksi`, `/jahit`, `/tentang`, `/agenda`, `/kontak`; route nonexist mengembalikan 404. Tidak ada overflow terdeteksi pada /, /koleksi, /jahit di 320/375 px menurut audit. Filter, search, dan salin alamat berjalan.
- `business.ts`: WA dan IG pending_verification; Facebook, TikTok, Maps, productionUrl null/pending. Jangan menyamakan URL yang sintaksnya benar dengan akun terverifikasi.
- Audit dependency melaporkan 5 advisories pada rantai Astro/esbuild/sharp/zod, dan menyarankan versi perbaikan major (dilaporkan astro@7.4.14). Ini belum diverifikasi independen. Periksa hasil audit aktual, jangan hardcode versi rekomendasi atau menjalankan `npm audit fix --force`.
- Copy internal bocor ke UI: owner, SKU, publik, tahap verifikasi, Asia/Jakarta, menunggu ketersediaan.
- Placeholder search terpotong, logo berlatar persegi tidak menyatu, identitas berulang, fallback Georgia/system-ui karena WOFF2 brand belum ada, 5 kategori menyisakan orphan card, penggunaan Card berlebihan, 7 quick links membuat halaman mobile panjang.
- Lighthouse, perangkat fisik iOS/Android, katalog sanitized aktual dan link akun belum diuji/tersedia.

Jadikan baseline sebagai regression reference; jangan menandai ulang PASS tanpa benar-benar menjalankan test. Jumlah route/test boleh bertambah dengan alasan; jangan menghapus test untuk mencapai angka lama.

## 2. Identitas bisnis dan aturan yang dikunci

- Nama: Temu Kain; descriptor: Batik · Lurik · Jahit.
- Tagline: Dari kain menjadi cerita. Sales line: Pilih kainnya, kami jahitkan.
- Positioning: affordable Indonesian heritage, usaha kain dan jahit keluarga di Wonosari, hangat, tidak terkesan luxury yang sulit dijangkau.
- WhatsApp 08813858262, format internasional 628813858262, URL https://wa.me/628813858262. Instagram https://www.instagram.com/temukain_/. Kedua URL berasal dari data owner; aktivasi produksi setelah owner memverifikasi akun/tes penerimaan pesan secara terpisah. Buat preview staging untuk link yang menunggu konfirmasi, jangan memalsukan status. Facebook, TikTok, Google Maps, production URL tetap null/pending sampai diberi data. Jangan buat handle tebakan atau link #.
- Alamat: Wukirsari, Baleharjo, Wonosari, Gunungkidul, DI Yogyakarta, Indonesia. Jangan mengarang koordinat, jam buka workshop, atau klaim buka setiap hari.
- Agenda terencana: Minggu, 13 Desember 2026, CFD Alun-Alun Wonosari, 06.00–10.00 WIB. Bukan jadwal mingguan otomatis. Asia/Jakarta untuk perhitungan waktu, bukan label teknis di UI.
- Batik katun Rp120.000/potong; lurik Rp110.000/potong; kemeja batik Rp80.000/helai; baju batik Rp70.000/helai; koleksi hemat bertanda Rp60.000/helai jika tersedia. Paket 2 kain batik bertanda Rp230.000, hemat Rp10.000 dari 2 x Rp120.000, tidak digabung promo lain. Jangan klaim paket tersedia sebelum dikonfirmasi. Tidak ada harga coret fiktif, countdown palsu, gratis ongkir palsu, atau stok mendesak palsu.
- Jasa jahit custom, kain + jahit, kemeja pria, blus, tunik, gamis, busana keluarga/couple, seragam. Gratis konsultasi model; biaya jahit dan waktu pengerjaan setelah kesepakatan. Jangan mengarang tarif, testimoni, sertifikasi, jumlah pelanggan, atau portofolio.
- Bahasa Indonesia ramah, singkat, profesional; sapaan konsisten (gunakan “Anda” atau kalimat tanpa sapaan, jangan campur Anda/kamu secara acak).

## 3. Referensi desain dan prinsip adaptasi

Pelajari halaman berikut bila akses web tersedia. Dokumentasikan prinsip yang diadaptasi, bukan menyalin desain, foto atau konten sumber.

- https://www.sukkhacitta.com/ — editorial dan storytelling kerajinan, layanan custom; hindari kompleksitas mega-menu dan positioning luxury.
- https://sejauh.com/ — hierarki kategori dan koleksi tekstil; adaptasi kesederhanaan, bukan menyalin motif atau foto.
- https://linktr.ee/help/articles/5434155-how-to-add-social-icons-to-your-linktree — identitas profil dan social icons ringkas.
- https://baymard.com/research-articles/ecommerce-navigation-best-practice — kategori mudah ditemukan dan cakupan produk jelas.
- https://baymard.com/research-articles/mobile-commerce-design — kurangi elemen yang berebut ruang mobile.
- https://www.w3.org/TR/WCAG22/ — target WCAG AA relevan, keyboard, focus, reflow, kontras.
- https://docs.astro.build/en/guides/images/ — optimasi gambar responsif sesuai versi Astro terpasang.
- https://web.dev/articles/vitals — performance metrics dan perbedaan lab vs field.
- https://docs.astro.build/en/upgrade-astro/ — upgrade aman jika diperlukan.

Target desain: bukan dashboard, bukan kumpulan kartu identik, bukan landing page SaaS. Komposisi editorial dengan foto kain, tipografi yang berkarakter, ruang kosong terukur, aksen gold kecil, dan CTA yang jelas. Jangan memakai gradient, glassmorphism, shadow berat, carousel autoplay, popup, chat widget berlapis, atau animasi dekoratif yang mengganggu. Jangan menambahkan cart, checkout, login pelanggan, backend atau Supabase pada V2.

## 4. Design system presisi (target, bukan ukuran kaku)

Warna: forest #293E35, cotton #F3EBDD, soga #79563D, gold #B79A67. Warm white #FAF6EE atau token existing yang sesuai. Forest untuk teks utama dan CTA, soga untuk teks sekunder yang kontras, gold untuk aksen/border bukan teks kecil di atas krem. Hitung kontras aktual; normal text >=4.5:1, large >=3:1, komponen/focus penting >=3:1 sesuai WCAG. Jangan ubah warna logo.

Font: Cormorant Garamond 500–600 heading editorial; Plus Jakarta Sans 400–600 body dan UI. Gunakan WOFF2 lokal dari sumber legal seperti Google Fonts/Fontsource, simpan lisensi, batasi weight dan subset Latin relevan, `font-display: swap` atau strategi yang menghindari shift. Jika font belum tersedia, fallback tetap terbaca dan laporkan. Jangan merekonstruksi wordmark dengan font. Logo asli dipertahankan, crop whitespace boleh melalui salinan turunan tanpa mengubah motif/warna/proporsi. Untuk logo berlatar krem pilih background yang cocok atau aset transparan resmi; jangan menghapus latar secara destruktif. Simpan aset master asli.

| Token | 320–479 px | 480–767 px | 768–1023 px | >=1024 px |
|---|---|---|---|---|
| Container gutter | 16 px (12–16 pada 320) | 20 px | 28 px | 40–48 px |
| Max width konten | 100% | 560 px jika link hub | 960 px | 1120–1200 px |
| Header tinggi target | 60–68 px | 64–72 px | 68–76 px | 72–80 px |
| H1 | 32–38 px (320 boleh 30) | 36–44 px | 40–50 px | 48–60 px |
| H2 | 26–30 px | 28–32 px | 30–36 px | 34–42 px |
| H3 | 19–23 px | 20–24 px | 22–26 px | 22–28 px |
| Body | 16 px | 16 px | 16–17 px | 16–17 px |
| Caption | 13–14 px | 13–14 px | 13–14 px | 13–14 px |
| Section gap | 32–48 px | 40–56 px | 48–64 px | 64–80 px |
| Grid gap | 12–16 px | 16 px | 16–24 px | 20–24 px |
| Button min-height | 48 px | 48 px | 48 px | 44–48 px |
| Social target / icon | 44–48 / 20–24 px | sama | sama | sama |
| Card radius | 8–12 px | sama | sama | sama |

Gunakan fluid type `clamp()` dan rem, line-height body 1.55–1.7, headline 1.08–1.2. Paragraph desktop max 60–68ch. Spacing scale 4/8/12/16/24/32/40/48/64/80. Gunakan grid `minmax(0,1fr)`, min-width:0, flex-wrap, intrinsic image size, object-fit sesuai konteks, `overflow-wrap:anywhere` untuk URL/kode panjang. Jangan menggunakan fixed height pada teks, negative margin untuk mengakali overlap, `transform:scale()` untuk memaksa layout, atau global overflow hidden sebagai solusi bug. `overflow-x:clip` boleh dipertahankan hanya jika test tanpa masking membuktikan tidak ada overflow riil. Pastikan footer dan focus tidak tertutup floating CTA, safe area iOS, keyboard mobile. Ukuran ini target desain; revisi bila bukti screenshot menunjukkan keterbacaan buruk.

## 5. Arsitektur informasi dan navigasi

Pertahankan route existing `/`, `/koleksi`, `/jahit`, `/tentang`, `/agenda`, `/kontak`, 404 dan route lain yang terdeteksi. Jangan menambah route redundant. Header desktop satu logo horizontal + Beranda/Koleksi/Jahit/Kontak dan CTA chat jika aktif. Tentang/Agenda lewat quick links/footer (mobile menu dapat memuat keduanya). Mobile header satu baris, logo terbaca, tombol menu >=44 px, drawer sederhana dengan aria-expanded, fokus, Escape dan close. Jika existing nav 4 item terbukti lebih baik dan muat pada 320, boleh tetap inline tetapi tidak dua navigasi redundan. Active route dan link anchor jelas. Header sticky hanya bila tidak mengganggu; satu floating chat button berlabel “Chat” di mobile bila WA aktif, bukan bottom nav + floating + promo sticky sekaligus. Gunakan nav semantik, skip link, aria-current, focus ring.

**Keputusan multilink:** homepage `/` adalah destination tunggal bio dan QR, hybrid digital storefront + link hub. Tidak perlu `/links` sebagai halaman duplikat. Jika ada link legacy, pertahankan alias/redirect ke root setelah verifikasi. Homepage menampilkan ringkasan, halaman detail menampilkan kedalaman informasi. Jangan menduplikasi daftar harga lengkap, semua langkah jahit, dan semua kategori di setiap halaman.

## 6. R02 — Contact activation, CTA & social links (P0)

Periksa `src/config/business.ts` dan helper existing. Buat satu registry kanal dengan url, status, label, icon, enabled/verified sesuai struktur existing, dan pesan WA konteks. Validasi HTTPS dan host yang sesuai. Hanya link aktif terverifikasi dirender pada produksi; staging boleh menampilkan preview jelas tanpa mengekspos ke publik. WA/IG diverifikasi independen; jangan menunggu semua link. Jika WA belum aktif, CTA fallback “Lihat lokasi workshop” atau kanal terverifikasi yang relevan, bukan tombol mati. Jangan tampilkan teks verifikasi owner. Buat checklist verifikasi owner: buka WA dari iPhone/Android, akun benar, pesan diterima; buka profil IG benar; Facebook/TikTok/Maps diisi saat ada. Jangan kirim pesan otomatis.

Gunakan SVG logo sosial yang sah (brand resource resmi atau paket brand icons yang sesuai ketentuan tiap ikon; periksa license/trademark dan ketersediaan ekspor). Instagram, Facebook, TikTok, WhatsApp harus recognizable; jangan mengganti TikTok dengan ikon not musik generik. Lucide untuk ikon fungsional seperti lokasi, kalender, panah dan scissors. Komponen `SocialLinks` reusable dengan icon 20–24 px, hit target 44–48, jarak 8–12, aria-label nama kanal, hover/focus. Tampilan monokrom forest atau warna resmi jika pedoman mengharuskan, bukan recolor sembarangan. Sembunyikan seluruh row jika tidak ada link aktif. Tempatkan di homepage dekat hero/quick links, halaman Kontak (ikon + nama akun), dan footer. Jangan menggandakan social row dalam satu bagian.

Pesan WA dibuat via encodeURIComponent, misalnya umum: “Halo Temu Kain, saya ingin bertanya tentang koleksi kain dan layanan jahit.”; batik: “Halo Temu Kain, boleh lihat pilihan motif batik Rp120.000 yang tersedia?”; lurik: “Halo Temu Kain, boleh lihat pilihan kain lurik yang tersedia?”; jahit: “Halo Temu Kain, saya ingin konsultasi model dan biaya jahit.”; seragam: “Halo Temu Kain, saya ingin bertanya tentang pesanan seragam atau busana keluarga.”; bundle: “Halo Temu Kain, apakah paket dua kain batik bertanda Rp230.000 tersedia?”; produk individual: sertakan nama/kode publik, harga jika sesuai data. Jangan kirim HPP, data pribadi atau tracking identifier sensitif.

Acceptance: registry tunggal, link aktif benar, pending tersembunyi, pesan encoded, CTA fallback berguna, zero broken link baru, test konfigurasi kombinasi semua pending/WA saja/IG saja/semua aktif.

## 7. R03 — Design system, logo, copy & shared components (P0)

Implementasikan token bagian 4 pada CSS existing, tidak menambah framework baru tanpa alasan. Buat reusable Button/Link, SectionHeading, Container, SocialLinks, BrandLogo, ProductCategory, EditorialImage, ContactCTA jika belum tersedia; jangan abstraksi berlebihan. Variasikan layout (split editorial, strip, grid kategori, step list, teks bebas). Header gunakan logo asli terbaca, jangan wordmark + logo penuh + descriptor berulang. Periksa file logo master dan optimized derivative. Jika aset transparan tidak ada, harmonisasi latar tanpa redraw.

Perbarui copy seluruh halaman termasuk footer: “SKU publik belum dipublikasikan” -> “Pilihan motif terbaru dapat ditanyakan langsung”; “Gratis konsultasi model, bukan gratis jasa jahit” -> “Gratis konsultasi model. Biaya jahit disesuaikan dengan kebutuhan Anda.”; “Info paket (menunggu ketersediaan)” -> “Tanyakan ketersediaan paket”; hapus Asia/Jakarta dan owner/pending/internal. Pertahankan fakta bahwa ketersediaan perlu konfirmasi. Jangan sembunyikan kondisi bisnis yang material.

Acceptance: typography loaded atau fallback terdokumentasi, kontras/focus teruji, tidak ada copy teknis pada production HTML, shared components konsisten. Periksa screenshot header pada 320,390,768,1440.

## 8. R04 — Homepage hybrid multilink (P0)

Desktop: max width 1120–1200, editorial hero dua kolom 45:55 atau 48:52, foto rasio 4:3, headline 2–3 baris, body 2–3 kalimat, CTA Chat dan Lihat Koleksi. Jangan hero dalam giant card berlapis. Mobile: brand header, headline, deskripsi singkat, CTA utama dan sekunder, lalu visual strip foto yang tidak menghalangi tindakan. Target CTA dan setidaknya awal quick links terlihat pada viewport 390x844; pada 320x568 prioritaskan CTA, jangan paksa semua konten above fold. Hindari hero 100vh. Jika foto ada, tinggi mobile sekitar 140–220 px sesuai komposisi; jangan crop motif penting. Tidak perlu logo besar kedua jika header sudah memadai.

Urutan mobile: header > headline “Dari kain menjadi cerita.” > “Pilih kainnya, kami jahitkan.” + deskripsi ringkas > Chat Temu Kain (jika aktif) + Lihat Koleksi > social icons aktif > foto editorial/visual strip (boleh sebelum social jika CTA tetap cepat) > quick links 2x2 (Koleksi, Layanan Jahit, Jadwal CFD, Lokasi Workshop), hindari tombol Koleksi redundant yang berdekatan: apabila CTA sekunder sudah ada, quick link Koleksi dapat diubah menjadi kategori Batik/Lurik atau dihilangkan dan grid menjadi 3 item seimbang > agenda terdekat strip kompak > preview koleksi 4 kategori > section jasa jahit > cerita usaha 1 paragraf > kontak ringkas > footer. Desktop boleh menempatkan social/quick links di samping hero jika tidak membuat panel dashboard. Jangan ulang semua harga dan prosedur lengkap.

Hero tanpa gambar: desain typography-led dengan aksen garis tenun yang halus dan legal/orisinal, tidak ada broken image, dummy label atau stok palsu. Foto editorial milik owner atau ilustrasi yang jelas bertanda “Ilustrasi koleksi”, bukan foto stok aktual. Jangan hotlink foto kompetitor. Siapkan image manifest untuk aset yang belum ada.

Acceptance: screenshot 320/375/390/430/768/1024/1440; CTA dapat ditemukan cepat; jarak dan alignment rapi; navigasi ke semua tujuan; tidak ada overlap, logo distorsi, atau panel panjang tujuh link identik.

## 9. R05 — Koleksi, harga dan bundling (P1, harga P0)

Katalog memiliki dua state: (A) belum ada data produk publik: tampilkan kategori visual dan harga, sembunyikan search kode/motif; CTA konsultasi; (B) ada data tervalidasi: tampilkan product grid, kategori filter dan search nama/motif/warna/kode, reset dan no-results state. Jangan render search palsu saat katalog kosong. Filter kategori dapat tetap berguna jika benar-benar memfilter kategori yang terlihat. Search label yang accessible, full width mobile, placeholder pendek “Cari motif atau kode”, desktop lebar min 240 px jika ruang cukup. Jika data stok statis, tampilkan waktu update dan “Tanyakan ketersediaan”. Jangan mengklaim live stock.

Empat kategori utama batik, lurik, kemeja, baju membentuk 2x2 mobile >=375 bila kartu cukup terbaca dan 4 kolom desktop. Pada 320 boleh satu kolom atau dua kolom dengan detail ringkas tanpa potong teks. Koleksi hemat jadi strip horizontal terpisah (khusus barang bertanda bila tersedia) agar tidak ada orphan card. Produk per SKU: rasio gambar 4:5 konsisten, grid 1 kolom bila 320 tidak muat, 2 mobile normal, 3 tablet, 3–4 desktop, bergantung min width kartu. Nama, motif, harga, kode publik dan CTA “Tanya produk”. Jangan buat seluruh kartu link plus nested button yang konflik. Foto aktual per produk, placeholder netral jika tidak ada foto; jangan ilustrasi disamarkan sebagai stok. Category illustrations boleh dengan caption.

Buat satu campaign bundle visual yang jelas, Rp230.000 dan hemat Rp10.000, syarat lengkap, status ketersediaan tidak dipastikan. One Price Collection batik Rp120.000; jangan mengubah kategori internal atau pricing. Hindari label 'Mulai dari' untuk harga flat kecuali kategori memang range yang disepakati. Semua nilai diambil dari config tunggal. Acceptance: test harga V3, kategori, pencarian case-insensitive, clear, no-results, empty data, sold/unavailable, long names, missing images, link produk.

## 10. R06 — Layanan jahit dan inspirasi model (P1)

Hero jahit: manfaat sebelum prosedur, foto workshop aktual atau ilustrasi alat jahit yang ditandai, CTA “Konsultasi model”. Tampilkan dua jalur: Pilih kain + jahit; Bawa kain sendiri. Ringkas langkah menjadi empat: pilih kain > konsultasi model/ukuran dan sepakati biaya serta waktu > pengerjaan > pengambilan setelah konfirmasi. Stepper compact mobile, horizontal desktop jika muat; tidak lima card tinggi dengan whitespace kosong. Jelaskan gratis konsultasi bukan klaim gratis produksi melalui copy positif.

Enam kategori: kemeja pria, blus, tunik, gamis, busana keluarga, seragam. Siapkan 3–4 model per kategori (18–24 total) sebagai struktur data/inspirasi hanya bila aset yang sah dan disetujui tersedia; tidak membuat portofolio fiktif. Gunakan kode model terpisah dari kode produk (KP, BL, TN, GM, BK, SR), nama model, kategori, image, alt, source/type, isPublished. Gambar AI/referensi diberi label “Inspirasi model, bukan hasil jahitan Temu Kain”. Jika belum ada, tampilkan kategori ringkas dan CTA konsultasi, bukan 18 placeholder kosong. Preview atau detail model sesuai kebutuhan tanpa menambah route tidak perlu. Seragam/couple satu section dengan CTA WA konteks khusus. Tidak mengumpulkan ukuran badan melalui website publik. Acceptance: alur benar, no tarif palsu, gambar/kode sinkron, CTA relevan, mobile scroll efisien.

## 11. R07 — Tentang, agenda, kontak, footer (P1/P0 untuk kontak dan event)

Tentang: narasi usaha jahit keluarga di Wonosari dan pengembangan koleksi kain; jangan menambah jumlah tahun, pekerja, statistik atau klaim kualitas yang belum owner setujui. Foto asli workshop dengan izin; jika tidak ada gunakan komposisi teks yang elegan. Tulis pendek, 2–3 bagian, CTA ke jahit/koleksi.

Agenda: pertahankan tanggal 13 Desember 2026 dan jam 06.00–10.00 WIB. Gunakan ISO timestamps dengan offset +07:00. Status upcoming/berlangsung/terlewati/dibatalkan sesuai data dan waktu; jangan mengubah agenda terlewati menjadi klaim acara berhasil dilaksanakan. Static build harus mempertimbangkan kedaluwarsa setelah deploy: client enhancement berdasarkan timestamp, fallback no-JS yang tidak mengklaim upcoming selamanya; atau rebuild terjadwal yang benar-benar tersedia. Uji sebelum, saat, setelah, serta pembatalan. Jangan auto-generate agenda Minggu berikutnya. CTA Maps hanya link terverifikasi.

Kontak: judul “Mari terhubung.”, WA besar jika aktif, social rows berikon resmi, alamat workshop, tombol salin alamat, Maps jika tersedia, tanpa kartu 'menunggu verifikasi'. Jika tidak ada kontak digital, tampilkan alamat dan informasi yang benar. Clipboard API pada secure context dengan fallback memilih teks dan instruksi copy; periksa hint execCommand deprecated, jangan hapus fallback sebelum uji. Gunakan status live region saat copy berhasil/gagal. Jangan mengarang embed map. Footer logo ringkas, navigasi, alamat, sosial aktif; tidak ada copy internal; tahun copyright wajar; jangan tampilkan admin login atau tautan privat.

Acceptance: seluruh anchor benar, event boundary test, social partial states, copy berhasil/fallback, footer tidak tertutup CTA, no layout blank besar buatan.

## 12. R08 — Mobile polish & accessibility (P0)

Audit setiap route di 320x568, 360x800, 375x812, 390x844, 414x896, 430x932, 768x1024, 1024x768, 1440x900; tambahkan landscape 844x390. Gunakan production preview, bukan hanya dev. Uji browser Chromium, WebKit dan Firefox bila tersedia; WebKit emulasi bukan Safari iPhone fisik. Uji zoom 200%, reflow 320, keyboard-only, focus order, skip link, Escape, reduced-motion, screen reader labels, tap targets, form label, error feedback. Tidak ada horizontal page scroll, overlapping bounding boxes yang tidak disengaja, clipped CTA, text truncation, footer tertutup, image layout shift. Grid dapat turun jumlah kolom. Floating CTA satu saja dengan safe-area dan bottom spacing sesuai tinggi aktual; tidak menutupi cookie banner/form/footer. Uji menu dan search ketika keyboard muncul, back/forward, anchor #lokasi. Jika real device belum diuji, minta owner melakukan UAT singkat dan catat status. Jangan klaim lulus WCAG hanya dari automated scan.

Acceptance: simpan screenshot full-page dan above-fold pada setiap route utama di 390/1440 dan stress test 320; buat before/after dengan nama jelas; jalankan automated checks, manual review, perbaiki masalah layout bukan menutup dengan CSS clipping.

## 13. R09 — Public catalogue data & privacy (P1)

Pertahankan pemisahan project privat. Baca kontrak existing, jangan mengasumsikan schema dari rancangan lama. Jika file ekspor aktual belum tersedia, buat fixture sintetis khusus tests dengan ID TEST, jangan publish. Public JSON allowlist field minimal: schemaVersion, publishedAt, publicId, name, category, motif, color, size, material, price, approved public image path, availability, bundleEligible jika disetujui. Field lain tidak otomatis lolos, termasuk nested field. Validasi tipe, unique ID, harga integer nonnegative dan kebijakan harga kategori, enum, path dan URL aman, timestamp valid. Reject private fields (HPP, minPrice, supplier, margin, customer, transaksi, token, credential) serta demo/test data. Jangan eval data, raw HTML atau external URL tak tepercaya. Exclude private file dari dist dan repo; scan built artifacts untuk secrets dan private fields tanpa mencetak nilainya. Invalid import tidak mengganti last-known-good; laporkan alasan. Tidak ada akses live ke Supabase privat, tidak ada otomatisasi publikasi tanpa owner approval. Dokumentasikan langkah impor manual, preview, approval, build, publish, rollback. Jangan mengubah exporter privat pada workspace ini.

Acceptance: test empty/malformed/duplicate/private nested fields/unsafe URL/demo data/valid data; build tetap aman. Jika file aktual tidak tersedia, status integrasi aktual PARTIAL, bukan PASS produksi.

## 14. R10 — SEO, assets, performance dan dependency security (P0/P1)

SEO: title/description unik per route, `lang=id`, semantic H1, heading order, alt deskriptif, favicon dari logo asli, OG 1200x630 dari aset owner, canonical/sitemap/robots berdasarkan production URL aktual; staging noindex dan jangan menerbitkan canonical dummy. Structured data Organization/LocalBusiness sesuai data valid, tanpa rating, jam buka, koordinat, harga jasa atau social URL palsu. Noindex preview/debug, cek tidak ada di dist. Gunakan internal links yang benar.

Image pipeline: Astro Image/Picture jika kompatibel; srcset/sizes, width/height/aspect-ratio, WebP/AVIF dan fallback, hero eager/fetchpriority hanya jika benar-benar LCP, lazy untuk below fold. Jangan preload semua font/gambar. Target internal: hero mobile sekitar <=180–250 KB, category image <=100–150 KB, transfer awal homepage <=600 KB bila aset memungkinkan, JS initial gzip <=50 KB sebagai target aspiratif; ukur dan laporkan bila meleset. Jangan mengorbankan keterbacaan logo atau kualitas motif. Self-host font/ikon, hindari third party script yang tidak perlu. Gunakan Lighthouse jika tersedia melalui Chrome DevTools atau CLI/dev dependency yang disetujui; jalankan tiga kali pada production preview dengan setting konsisten, laporkan median dan environment. Target lab performance >=90, accessibility >=95 sebagai target bukan sertifikasi; LCP <=2.5s, CLS <=0.1, TBT <=200ms sebagai target lab internal. INP <=200ms adalah target field p75, bukan hasil Lighthouse biasa. Jangan mengarang field metrics tanpa traffic.

Security: ulang `npm audit --omit=dev --json`, inventaris versi Astro/Node/transitive dependencies, per advisory catat ID, severity, affected range, fix, keterpaparan build/runtime, apakah static mode mengurangi risiko dan risiko sisa. Jangan menganggap static berarti bebas risiko (build tool/image processing/dependency supply chain tetap relevan). Prioritaskan patch/minor compatible jika terbukti. Major upgrade hanya setelah review migration guide resmi, rencana/backup, dan persetujuan owner; jangan `npm audit fix --force`. Jalankan check/build/tests/browser setelah perubahan dependency. Evaluasi security headers hosting (CSP sesuai aset nyata, nosniff, referrer-policy, frame-ancestors sesuai kebutuhan) dan tidak ada remote tracking tak disetujui. Jangan menyatakan secure jika advisory signifikan yang relevan belum ditangani atau diterima owner dengan alasan. Security triage mulai R02 sebelum fitur baru, finalisasi di R10.

## 15. R11 — Final regression dan release gate (P0)

Jalankan npm run check, npm run build, npm test dan browser production preview. Ulang baseline 35 tests atau setara yang dipertahankan, tambah test fitur baru. Uji semua routes dan 404 status, internal/external URL, pending link, menu mobile, social icons, CTA WA context, kategori/price, filter, no-results, image fallback, agenda, clipboard, privacy import, SEO meta, accessibility, error console/network, responsive matrix. Uji tanpa overflow mask, keyboard, safe area dan font loading. Periksa dist tidak berisi /preview-komponen, mock customer, fixture, private config, source secret. Catat hasil aktual PASS/FAIL/SKIPPED dan evidence path; jangan mengeklaim lulus perangkat fisik yang tidak tersedia. Minta owner UAT di iPhone Safari, Android Chrome, serta browser Instagram/TikTok jika relevan. UAT: scan QR/link, lihat harga, cari produk (jika ada), konsultasi, lokasi dan back navigation.

Release gate: PASS untuk staging jika build/test dan UX lulus serta pending disembunyikan; produksi memerlukan setidaknya satu kanal pemesanan yang owner verifikasi (WA diutamakan), harga/promosi dan agenda benar, tidak ada blocker keamanan relevan, URL production HTTPS aktual, approval owner. Jika foto/data produk belum tersedia, kategori-only mode boleh rilis dengan klaim jujur. FB/TikTok/Maps opsional dan tidak otomatis blocker. Jika perangkat fisik belum diuji, catat conditional status; owner memutuskan sesuai risiko. Jangan deploy/push tanpa instruksi eksplisit.

## 16. R12 — Deployment, QR dan maintenance (P0 untuk QR)

Website tetap statis dan independen. Setelah approval, pilih hosting gratis yang sesuai dengan versi dan kebijakan terkini (Cloudflare Pages atau Workers Static Assets, tidak perlu backend). Verifikasi domain sebenarnya; jangan mengarang URL. Preview vs production dipisahkan. Cek HTTPS, route/404, redirects, caching, canonical, sitemap, OG, headers, external link dan mobile nyata. Jangan memasukkan kredensial ke source atau docs. Setelah production aktif dan diuji, generate QR statis SVG/PNG resolusi cukup dari URL stabil, quiet zone minimal 4 modul, kontras gelap/terang, jangan distorsi atau logo overlay yang mengganggu. Uji scan digital dan proof cetak pada iOS/Android. QR berbeda dari QRIS. Bila domain berubah, pertahankan URL lama dengan redirect selama masih digunakan. Untuk sekarang gunakan placeholder sampai URL terverifikasi. Analytics opsional, privasi minimal, jangan merekam isi WA/nama/nomor pelanggan; UTM source boleh bila stabil dan tidak berisi PII. Jangan menambah analytics jika belum disetujui.

## 17. Aset visual dan content manifest

Cari aset owner dalam workspace yang disetujui: logo utama/horizontal/emblem, guideline, foto batik, lurik, kemeja, baju, workshop, referensi model, Open Graph. Jangan menebak nama file; buat inventory path, sumber, hak penggunaan, ukuran, intended usage, status. Jika belum tersedia, gunakan layout tanpa foto atau placeholder netral di staging; di production tampilkan fallback yang elegan, jangan placeholder besar bertuliskan “upload”. Ilustrasi yang disetujui boleh untuk kategori/promosi dengan label yang jelas; produk individual hanya foto asli. Jangan scrape/hotlink kompetitor, mengambil aset tanpa izin, atau memakai foto AI sebagai dokumentasi ibu/workshop. Simpan aset original, optimasi di file turunan. Buat `docs/asset-checklist.md` dan `docs/link-verification.md` sehingga owner bisa melengkapi satu per satu tanpa redesign.

## 18. Deliverables dan laporan per fase

- Perubahan source code langsung pada scope fase, bukan hanya saran.
- `docs/public-v2-refinement-plan.md` diperbarui berdasarkan temuan aktual, `docs/progress.md` berisi status tiap fase, `docs/asset-checklist.md`, `docs/link-verification.md`, `docs/public-v2-qa.md`, `docs/public-v2-security.md` sesuai fase.
- Screenshot before/after di `docs/v2-screenshots/` jika browser tersedia; jangan membuat bukti palsu.
- Setiap fase: ID, status PASS/PARTIAL/BLOCKED; perubahan, file, keputusan, test command & output ringkas, evidence, risiko, rollback, pekerjaan berikutnya. Simpan status dan hentikan fase bila blocker mengganggu langkah berikutnya. Tidak menghapus test untuk mendapatkan PASS. Jangan membuat commit/push tanpa persetujuan jika workflow owner tidak mengizinkan.
- Final: ringkasan release readiness, daftar P0/P1/P2 tersisa, UAT owner, konfigurasi URL, cara memperbarui foto/katalog/jadwal, deployment/rollback. Sampaikan hal yang belum diuji dengan jujur.

Mulai dengan R02 saja kecuali owner menyebut fase lain. Tunjukkan hasil nyata, bukan seluruh roadmap sebagai jawaban. Setelah fase selesai, perbarui progress dan berhenti.

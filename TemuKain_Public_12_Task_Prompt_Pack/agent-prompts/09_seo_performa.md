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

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

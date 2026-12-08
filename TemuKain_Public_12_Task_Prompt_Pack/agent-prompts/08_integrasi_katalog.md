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

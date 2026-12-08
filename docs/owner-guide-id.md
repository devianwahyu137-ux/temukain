# Panduan Pemeliharaan Website — Temu Kain Public

Panduan ringkas untuk pemilik bisnis (*owner*) dalam mengelola website statis **Temu Kain Public**.

> **Catatan Penting:** Website ini bersifat **statis** (tidak terhubung langsung ke database `kainops`, tidak ada sinkronisasi stok *real-time*, dan tidak menyimpan data pribadi pelanggan di website).

## 1. Mengedit Tautan & Mengaktifkan Status (`WhatsApp`, `Instagram`, `Maps`, dll.)

1. Buka file `src/config/business.ts` pada bagian `links`.
2. Isi `value` dengan alamat `https://` yang benar-benar aktif:
   - WhatsApp: `https://wa.me/628813858262` (tanpa tanda `+` di URL `wa.me`).
   - Instagram: `https://www.instagram.com/temukain_/`.
   - Facebook, TikTok, Google Maps, dan `productionUrl`: isi sesuai tautan resmi.
3. Ubah `status` menjadi `'verified'` hanya setelah tautan diuji dan dipastikan benar.
4. Simpan file, lalu jalankan pemeriksaan dan build ulang (lihat Bagian 5).

## 2. Memperbarui Agenda Kegiatan

1. Buka `src/config/business.ts` bagian `event` (dan `src/data/events.ts` bila menambah agenda baru).
2. Pastikan format tanggal memakai zona waktu `+07:00` (`Asia/Jakarta`), misalnya `2026-12-13T06:00:00+07:00`.
3. Agenda bersifat satu kali (*tidak* berulang otomatis setiap minggu). Jika acara batal, ubah `status` menjadi `'cancelled'`. Jika sudah selesai, situs otomatis menandainya sebagai *Agenda Terdahulu*.

## 3. Mengimpor Katalog Produk dari `kainops`

1. Ekspor daftar produk publik yang sudah disanitasi dari aplikasi `kainops` (tanpa HPP, margin, data supplier, atau data pelanggan).
2. Simpan file sementara di folder `imports/` (folder ini otomatis diabaikan Git).
3. Jalankan preview untuk melihat perubahan tanpa mengubah website:
   ```bash
   node scripts/import-catalog.mjs imports/export.json
   ```
4. Jika sudah sesuai, terapkan ke website:
   ```bash
   node scripts/import-catalog.mjs imports/export.json --apply
   ```
5. Untuk produk yang habis (`sold_out`), tombol pemesanan otomatis nonaktif. Untuk menyembunyikan produk, set `published: false` pada export lalu impor ulang.

## 4. Menambah atau Mengganti Foto Publik

- Simpan foto asli berizin di folder `public/images/` (gunakan format `.webp` atau `.png`/`.jpg` dengan ukuran wajar).
- Jangan mengubah file logo master di `brand-assets/`.

## 5. Rebuild, Verifikasi & Deploy (Dengan Persetujuan)

Setiap selesai mengubah konfigurasi atau katalog, jalankan:

```bash
npm run check && npm run build && node scripts/scan-dist.mjs && npm test
```

Jika seluruh pemeriksaan lulus dan siap dipublikasikan, jalankan deploy sesuai panduan di `docs/deploy-guide.md`.

## 6. QR Cetak & Rollback Jika Terjadi Kesalahan

- **QR Cetak (Hanya Setelah URL Produksi Aktif):** Sebelum `productionUrl` aktif gunakan placeholder (`node scripts/generate-qr.mjs --placeholder`). Setelah domain hidup dan diuji, jalankan `node scripts/generate-qr.mjs` untuk menyiapkan URL stabil (boleh menyertakan `utm_source` stabil tanpa PII/nomor telepon/nama), cetak SVG/PNG kontras hitam-putih dengan quiet zone `>= 4` modul (**bukan QRIS**), dan uji scan pada iOS/Android sebelum cetak massal.
- **Mengembalikan konfigurasi/katalog:** `git checkout -- src/config/business.ts src/data/catalog.json` lalu rebuild.
- **Mengembalikan versi hosting:** Gunakan menu *Rollback* pada dashboard Cloudflare Workers/Pages atau `npx wrangler rollback`.

## 7. Menjaga QR Cetak Tetap Berlaku Jika Pindah Domain

Jika di masa depan Temu Kain berpindah ke domain baru, **pertahankan redirect 301 permanen** dari domain/URL lama (yang sudah dicetak pada QR) ke domain baru agar stiker, kartu nama, dan X-banner lama tetap berfungsi.

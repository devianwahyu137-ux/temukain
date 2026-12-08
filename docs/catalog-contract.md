# Kontrak Katalog Publik (`schemaVersion: 1`)

Dokumen ini mendefinisikan kontrak untuk impor katalog publik dari ekspor yang sudah disanitasi secara manual oleh *owner* dari aplikasi `kainops`. Website publik **tidak pernah** mengakses database, Supabase, atau repository privat secara langsung.

## Struktur JSON

```json
{
  "schemaVersion": 1,
  "publishedAt": "2026-12-08T10:00:00+07:00",
  "updatedAt": "2026-12-08T10:00:00+07:00",
  "items": [
    {
      "publicId": "TK-BTK-001",
      "name": "Batik Katun Soga Parang",
      "category": "batik",
      "motif": "Parang",
      "color": "Soga",
      "material": "Katun Prima",
      "dimensions": "200 x 115 cm",
      "price": 120000,
      "availability": "available",
      "bundleEligible": true,
      "imagePaths": ["/images/catalog/tk-btk-001.webp"],
      "published": true
    }
  ]
}
```

### Aturan Allowlist, Harga & Keamanan

- **Top-level:** hanya `schemaVersion` (`1`), `updatedAt` dan/atau `publishedAt` (ISO8601 + timezone atau `null`), dan `items` (array).
- **Item allowlist:** `publicId` (unik, `1–40` karakter `[A-Za-z0-9_-]`), `name`, `category` (`batik | lurik | kemeja | baju | hemat`), opsional `motif`, `color`, `material`, `dimensions`, `size`, `price` (integer sesuai kebijakan harga kategori V3: batik `120000`, lurik `110000`, kemeja `80000`, baju `70000`, hemat `60000`), `availability` (`available | sold_out | ask`), `bundleEligible` (hanya `true` untuk kategori `batik`), `imagePaths` (maksimal 6 path relatif lokal di `public/images/` atau `public/brand/`), `published` (boolean).
- **Penolakan otomatis:** field tidak dikenal (termasuk nested object), markup HTML/`<script>`, path traversal (`..`, `%2e%2e`), URL eksternal pada `imagePaths`, file gambar tidak ada di `public/`, duplikat `publicId`, data demo/uji (`TEST-*`, `DEMO-*`, `MOCK-*`), serta seluruh field privat/kredensial (`hpp`, `margin`, `supplier`, `pelanggan`, `customer`, `transaksi`, `hargaMinimum`, `minPrice`, `credential`, `token`, `secret`, `supabase`, `email`, `phone`, `nik`).

## Alur Impor, Preview, Approval, Build, Publish & Rollback

1. **Impor Manual:** Simpan file ekspor sanitized dari `kainops` di folder terabaikan Git (`imports/export.json`, masuk `.gitignore`).
2. **Preview (`dry-run`):** Jalankan validasi dan lihat diff tanpa mengubah `src/data/catalog.json`:
   ```bash
   node scripts/import-catalog.mjs imports/export.json
   ```
3. **Approval Owner:** Setelah owner memeriksa jumlah item tambah/hapus dan memastikan tidak ada data sensitif, terapkan pembaruan atomik:
   ```bash
   node scripts/import-catalog.mjs imports/export.json --apply
   ```
4. **Build & Scan Keamanan:**
   ```bash
   npm run check && npm run build && node scripts/scan-dist.mjs && npm test
   ```
5. **Publish (Hanya Dengan Persetujuan):** Setelah review staging preview lolos, lakukan deploy sesuai panduan rilis.
6. **Rollback:** Jika impor gagal validasi, `src/data/catalog.json` lama tidak tersentuh. Untuk membatalkan pembaruan yang sudah diterapkan: `git checkout -- src/data/catalog.json` atau kembalikan ke `{"schemaVersion": 1, "updatedAt": null, "items": []}` lalu rebuild.

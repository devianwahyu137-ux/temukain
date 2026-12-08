# Checklist Verifikasi Kanal & Tautan Owner — Temu Kain Public

Dokumen ini menjadi panduan verifikasi independen setiap kanal kontak dan media sosial sebelum diaktifkan di `src/config/business.ts`. Setiap kanal dapat diaktifkan secara terpisah tanpa menunggu kanal lain lengkap.

## 1. Status Kanal Saat Ini

| Kanal | Nilai di `src/config/business.ts` | Status Saat Ini | Wajib Sebelum Rilis? |
|---|---|---|---|
| WhatsApp | `https://wa.me/628813858262` (`08813858262`) | `pending_verification` | **Ya** (minimal 1 kanal pemesanan aktif) |
| Instagram | `https://www.instagram.com/temukain_/` (`@temukain_`) | `pending_verification` | Sangat disarankan |
| Facebook | `null` | `pending` | Opsional |
| TikTok | `null` | `pending` | Opsional |
| Google Maps (Workshop) | `null` | `pending` | Opsional |
| Google Maps (CFD) | `null` (`event.mapsUrl`) | `pending` | Opsional |
| Production URL | `null` (`productionUrl`) | `pending` | **Ya** (saat R12 deploy produksi) |

## 2. Langkah Pengujian Manual Owner

### A. WhatsApp (`08813858262`)
- [ ] Buka `https://wa.me/628813858262` dari browser **iPhone (Safari)** dan **Android (Chrome)**.
- [ ] Pastikan aplikasi WhatsApp mengarah ke akun resmi **Temu Kain** (foto profil dan nama bisnis sesuai).
- [ ] Kirim pesan uji coba dan pastikan pesan diterima di HP operasional Temu Kain.
- [ ] Jika valid, ubah `links.whatsapp.status` dari `'pending_verification'` menjadi `'verified'` di `src/config/business.ts`.

### B. Instagram (`@temukain_`)
- [ ] Buka `https://www.instagram.com/temukain_/` di HP dan desktop.
- [ ] Pastikan akun aktif dan benar-benar milik Temu Kain (bukan akun tidak aktif atau salah ketik).
- [ ] Jika valid, ubah `links.instagram.status` menjadi `'verified'`.

### C. Facebook, TikTok & Google Maps (Saat Sudah Tersedia)
- [ ] Salin URL `https://` asli halaman Facebook resmi, akun TikTok (`https://www.tiktok.com/@...`), atau pin Google Maps workshop (`https://maps.app.goo.gl/...`).
- [ ] Isi `value` dan `account` pada `src/config/business.ts`, lalu ubah `status` menjadi `'verified'`.
- [ ] Jangan mengisi link tebakan atau alamat `http://`.

## 3. Verifikasi Build Setelah Perubahan

Setiap kali mengubah `src/config/business.ts`, jalankan:

```bash
npm run check && npm run build && npm test
```

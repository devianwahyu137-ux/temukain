# Audit Tautan & Saluran Resmi — Temu Kain Public V3

**Tanggal Pembaruan:** 2026-12-09 (Final Release Gate)
**Sumber Konfigurasi:** [`src/config/business.ts`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/config/business.ts) & [`src/utils/links.ts`](file:///Users/devianwahyu/Downloads/Temu%20Kain/Temu%20Kain%20Multilink/src/utils/links.ts)

---

## 1. Inventaris Tautan Resmi V3 & Hasil Uji Chrome Live

| Saluran | Nilai Terpasang di Kode | Status Teknis (`ManagedLink`) | Hasil Render & Uji Browser Aktual | Uji Perangkat Nyata Wajib oleh Owner |
|---|---|---|---|---|
| **Website Produksi** | `https://temukain.vercel.app/` | `owner_provided` (`enabled: true`, `lastTested: null`) | Canonical, OG, `robots.txt` (`Allow: /`), `sitemap.xml`, dan dual decode QR SVG+PNG terverifikasi (`1248px` & `1024px`). **Catatan Hosting:** Verifikasi paket komersial Vercel (atau migrasi Cloudflare gratis komersial) sebelum deploy & cetak QR massal. | Uji HTTPS & UAT iPhone Safari / Android Chrome sesudah deploy live |
| **WhatsApp** | `https://wa.me/628813858262` (`08813858262`) | `owner_provided` (`enabled: true`, `lastTested: null`) | Konsisten pada Header (`Chat`), `MultilinkHub`, scroll-revealed Floating WA (`< 64rem`, absen di `/kontak`), `/koleksi`, `/jahit`, `/kontak`, `/tentang`, `/agenda`, dan Footer across **8 konteks pesan** (`umum`, `batik`, `lurik`, `pakaian`, `kemeja`, `jahit`, `bundle`, `seragam`). | **Wajib uji owner:** ketuk tombol WA dari HP publik & pastikan pesan masuk ke WA `08813858262` |
| **Instagram** | `https://www.instagram.com/temukain_/` (`@temukain_`) | `owner_provided` (`enabled: true`, `lastTested: null`) | URL kanonik bersih tanpa `dmpr=` / `utm_source=`; aktif di `MultilinkHub`, `/kontak`, `Footer`, dan `sameAs` JSON-LD. | **Uji owner:** buka profil `@temukain_` dari in-app browser & browser publik |
| **Facebook** | `https://www.facebook.com/share/1EQMEVCksc/?mibextid=wwXIfr` | `owner_provided` (`enabled: true`, `lastTested: null`) | Tautan share resmi dipertahankan persis (diterima `validatePlatformUrl`); aktif di `MultilinkHub`, `/kontak`, `Footer`, dan `sameAs` JSON-LD. | **Uji owner:** pastikan halaman terbuka tanpa error di HP yang belum login Facebook |
| **TikTok** | `https://www.tiktok.com/@temu.kain` (`@temu.kain`) | `owner_provided` (`enabled: true`, `lastTested: null`) | URL kanonik `@temu.kain` aktif di `MultilinkHub`, `/kontak`, `Footer`, dan `sameAs` JSON-LD. | **Uji owner:** verifikasi pembukaan akun di app TikTok & browser |
| **Google Maps (Cari Lokasi)** | `https://www.google.com/maps/search/?api=1&query=Surya%20Tailor%20(Temu%20Kain)%2C%20Wonosari%2C%20Gunungkidul` | `owner_provided` (`enabled: true`, `lastTested: null`) | **Teruji langsung di Chrome (Final Gate):** mendarat **langsung ke place card tunggal `Surya Tailor (Temu Kain)`** (`Penjahit`, alamat `2J97+469, Wukirsari...`), memperbaiki bug Plus Code lama yang menampilkan daftar umum Wukirsari. | **Uji owner:** konfirmasi pin Maps & lakukan **`Klaim bisnis ini`** di Google Business Profile untuk ganti nomor lama `0818-0263-2974`, tambah foto asli workshop, kategori Toko Kain/Batik, & URL situs |
| **Google Maps (Petunjuk Arah)** | `https://www.google.com/maps/dir/?api=1&destination=Surya%20Tailor%20(Temu%20Kain)%2C%20Wonosari%2C%20Gunungkidul` | Turunan dari `WORKSHOP_MAPS_QUERY` | **Teruji langsung di Chrome (Final Gate):** tujuan terisi **`Surya Tailor (Temu Kain), 2J97+469, Wukirsari...`**, memperbaiki bug Plus Code lama yang mengarahkan rute ke *GBI Miracle Service*. | **Uji owner:** uji klik **"Petunjuk Arah"** langsung di HP untuk memastikan rute mengarah tepat ke pintu workshop |
| **Lokasi Agenda CFD** | `https://www.google.com/maps/search/?api=1&query=Alun-Alun%20Wonosari%2C%20Gunungkidul` | Event terencana `2026-12-13` | **Teruji langsung di Chrome:** mendarat tepat ke kartu lokasi `Alun-alun Wonosari Gunungkidul` (`Taman`). | Opsional cek lokasi menjelang acara |

---

## 2. Konsistensi Tautan Seluruh Halaman (`dist/`)

Pengecekan otomatis pada `dist/` mengonfirmasi seluruh href eksternal memakai `https://` bersih tanpa placeholder `#` maupun `javascript:`, yakni:
- **`index.html`:** `6` tautan WhatsApp (`Header`, `MultilinkHub`, Promo Batik, Layanan Jahit, `Footer`, `Floating WA` scroll-revealed), `2` IG, `2` FB, `2` TikTok, `7` Workshop Maps + `1` CFD Maps.
- **`koleksi/index.html`:** `9` WhatsApp, `1` IG, `1` FB, `1` TikTok, `3` Workshop Maps.
- **`jahit/index.html`:** `7` WhatsApp, `1` IG, `1` FB, `1` TikTok, `3` Workshop Maps.
- **`kontak/index.html`:** `10` WhatsApp (`08813858262` utama + 6 topik + Header + Footer; Floating WA sengaja dimatikan agar tidak duplikasi), `2` IG, `2` FB, `2` TikTok, `5` Workshop Maps.
- **`tentang/index.html` & `agenda/index.html`:** `4` WhatsApp, `1` IG, `1` FB, `1` TikTok, `4`–`5` Maps (workshop + CFD).
- **`404.html`:** `2` WhatsApp, `1` IG, `1` FB, `1` TikTok, `3` Maps.

*(Catatan jujur: Uji otomatis tidak mengirim pesan WhatsApp asli dan tidak masuk ke akun IG/FB/TikTok owner.)*

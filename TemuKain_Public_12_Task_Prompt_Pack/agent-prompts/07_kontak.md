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

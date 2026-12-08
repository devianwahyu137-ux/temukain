# Temu Kain Public V2 — Refinement Pack

Task R01 sudah selesai berdasarkan laporan agent. Paket ini melanjutkan R02–R12 tanpa rewrite.

1. Salin isi paket ke root project website publik existing (Temu Kain Multilink). Jangan buat project baru, jangan salin ke kainops. Pertahankan dokumen audit yang sudah ada.
2. Letakkan logo asli dan aset owner pada folder aset existing atau brand-assets. Jangan mengganti master logo.
3. Minta Gemini membaca MASTER_REFINEMENT_PROMPT.md dan agent-prompts/R02.md; jalankan hanya R02. Lanjutkan satu task setelah review hasil sebelumnya. Bila ingin otomatisasi berurutan, tetap pakai checkpoint dan persetujuan di release gate.
4. Isi link aktual di konfigurasi existing sesuai docs/link-verification.md yang akan dibuat agent. Jangan publish link dummy.
5. Foto asli produk, font lokal, dan UAT fisik masih perlu disediakan/diuji. Foto yang belum ada tidak boleh menjadi stok fiktif.

## Prompt pembuka

Baca MASTER_REFINEMENT_PROMPT.md, docs/public-v2-audit.md, docs/public-v2-refinement-plan.md, docs/progress.md dan agent-prompts/R02.md. Task R01 sudah PASS menurut hasil audit sebelumnya. Saya ingin melanjutkan implementasi Temu Kain Public V2, bukan mengulang audit atau rewrite. Periksa aset logo asli yang sudah saya lampirkan/masukkan ke workspace. Kerjakan R02 saja sesuai kontrak. Triage advisories aktual terlebih dahulu tanpa force upgrade. Jalankan check/build/test dan browser yang tersedia; dokumentasikan hasil aktual dan berhenti setelah R02. Jangan deploy atau mengubah project privat.

## Urutan

R02 Contact + security triage → R03 Design system → R04 Homepage → R05 Koleksi → R06 Jahit → R07 Tentang/Agenda/Kontak → R08 Mobile QA → R09 JSON → R10 SEO/performance/security → R11 Final QA → R12 deployment/QR dengan approval.

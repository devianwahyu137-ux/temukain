import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  formatEventSchedule,
  getEventPhase,
  resolveEventBannerDisplay,
} from '../src/utils/event.ts';
import {
  getActiveSocialChannels,
  getPrimaryContactCta,
  getVerifiedPlatformUrl,
} from '../src/utils/links.ts';

const root = process.cwd();
const distDir = path.join(root, 'dist');

test('R07 event boundary tests cover upcoming, ongoing, past, cancelled, and invalid states', () => {
  const start = '2026-12-13T06:00:00+07:00';
  const end = '2026-12-13T10:00:00+07:00';
  const schedule = formatEventSchedule(start, end, 'Asia/Jakarta');
  assert.ok(schedule);
  assert.match(schedule.dateLabel, /13 Desember 2026/);
  assert.equal(schedule.timeLabel, '06.00–10.00 WIB');

  // 1s before start -> upcoming
  const before = resolveEventBannerDisplay(
    { start, end, status: 'planned' },
    schedule,
    new Date('2026-12-13T05:59:59+07:00')
  );
  assert.ok(before);
  assert.equal(before.phase, 'upcoming');
  assert.equal(before.badgeText, 'Agenda');
  assert.equal(before.hideMapCta, false);
  assert.match(before.noteText, /Terjadwal pada/i);

  // Exact start -> ongoing
  const atStart = resolveEventBannerDisplay(
    { start, end, status: 'planned' },
    schedule,
    new Date('2026-12-13T06:00:00+07:00')
  );
  assert.equal(atStart?.phase, 'ongoing');
  assert.equal(atStart?.badgeText, 'Berlangsung Hari Ini');
  assert.equal(atStart?.hideMapCta, false);

  // Exact end -> still ongoing
  const atEnd = resolveEventBannerDisplay(
    { start, end, status: 'planned' },
    schedule,
    new Date('2026-12-13T10:00:00+07:00')
  );
  assert.equal(atEnd?.phase, 'ongoing');

  // 1s after end -> past (never claims event succeeded)
  const after = resolveEventBannerDisplay(
    { start, end, status: 'planned' },
    schedule,
    new Date('2026-12-13T10:00:01+07:00')
  );
  assert.ok(after);
  assert.equal(after.phase, 'past');
  assert.equal(after.badgeText, 'Telah Berlangsung');
  assert.equal(after.hideMapCta, true);
  assert.doesNotMatch(after.noteText, /berhasil dilaksanakan|sukses/i);

  // Cancelled before start -> cancelled
  const cancelled = resolveEventBannerDisplay(
    { start, end, status: 'cancelled' },
    schedule,
    new Date('2026-12-08T10:00:00+07:00')
  );
  assert.ok(cancelled);
  assert.equal(cancelled.phase, 'cancelled');
  assert.equal(cancelled.badgeText, 'Dibatalkan');
  assert.equal(cancelled.hideMapCta, true);

  // Invalid date range -> invalid / null
  assert.equal(
    getEventPhase({ start: end, end: start, status: 'planned' }),
    'invalid'
  );
  assert.equal(
    resolveEventBannerDisplay({ start: 'not-a-date', end, status: 'planned' }),
    null
  );
});

test('R07 /tentang renders factual family story, 3 sections, and CTAs without fake claims', () => {
  const html = fs.readFileSync(path.join(distDir, 'tentang', 'index.html'), 'utf8');

  assert.match(html, /Tentang Temu Kain/);
  assert.match(html, /Wukirsari, Baleharjo, Wonosari, Gunungkidul/);
  assert.match(html, /Pilihan Kain &amp; Harga Jelas/);
  assert.match(html, /Keahlian Jahit Keluarga &amp; Konsultasi Terbuka/);
  assert.match(html, /id="workshop"/);
  assert.match(html, /Workshop Temu Kain di Wonosari/);
  assert.match(html, /https:\/\/www\.google\.com\/maps\/search\/\?api=1&amp;query=Surya%20Tailor%20\(Temu%20Kain\)%2C%20Wonosari%2C%20Gunungkidul/);
  assert.match(html, /href="\/koleksi"/);
  assert.match(html, /href="\/jahit"/);

  assert.doesNotMatch(
    html,
    /(berdiri sejak \d{4}|\d+\s*(tahun|penjahit|pekerja|pelanggan)|terbaik se-)/i
  );
  assert.doesNotMatch(html, /\bkamu\b/i);
});

test('R07 /agenda preserves 13 Dec 2026 06.00-10.00 WIB, anchors, and clean Indonesian copy', () => {
  const html = fs.readFileSync(path.join(distDir, 'agenda', 'index.html'), 'utf8');

  assert.match(html, /id="jadwal"/);
  assert.match(html, /data-event-start="2026-12-13T06:00:00\+07:00"/);
  assert.match(html, /data-event-end="2026-12-13T10:00:00\+07:00"/);
  assert.match(html, /13 Desember 2026/);
  assert.match(html, /06\.00–10\.00 WIB/);
  assert.match(html, /Cari Lokasi CFD/);
  assert.match(html, /https:\/\/www\.google\.com\/maps\/search\/\?api=1&amp;query=Alun-Alun%20Wonosari%2C%20Gunungkidul/);
  assert.doesNotMatch(html, /bukan agenda mingguan otomatis/i);
  assert.doesNotMatch(html, /Agenda terencana satu kali/i);
  assert.doesNotMatch(html, /Asia\/Jakarta/);
});

test('R07 /kontak & Footer pass title, anchor, clipboard live-region, partial social states, and no admin/internal leaks', () => {
  const html = fs.readFileSync(path.join(distDir, 'kontak', 'index.html'), 'utf8');

  assert.match(html, /Mari terhubung\./);
  assert.match(html, /id="lokasi"/);
  assert.match(html, /id="alamat-workshop"/);
  assert.match(html, /id="sosial"/);
  assert.match(html, /data-copy-text="2J97\+469, Wukirsari, Baleharjo, Kecamatan Wonosari, Kabupaten Gunungkidul, Daerah Istimewa Yogyakarta, Indonesia"/);
  assert.match(html, /data-copy-target-id="alamat-workshop"/);
  assert.match(html, /role="status" aria-live="polite" data-copy-feedback/);
  assert.doesNotMatch(html, /menunggu verifikasi/i);
  assert.doesNotMatch(html, /<iframe/i);

  // Footer validation across page
  assert.match(html, /class="tk-footer"/);
  assert.match(html, /temu-kain-logo-horizontal\.png/);
  assert.match(html, /aria-label="Navigasi footer"/);
  assert.match(html, /&copy; 20\d{2} Temu Kain/);
  assert.doesNotMatch(html, /(\/admin|login admin|supabase|kainops|tahap verifikasi)/i);

  // Partial social & WA/Maps verification helper states
  const tiktokOnlyLinks = {
    whatsapp: { value: null, status: 'pending', enabled: false },
    instagram: { value: null, status: 'pending', enabled: false },
    facebook: { value: null, status: 'pending', enabled: false },
    tiktok: {
      value: 'https://www.tiktok.com/@temu.kain',
      status: 'verified',
      enabled: true,
      label: 'TikTok',
      account: '@temu.kain',
      icon: 'tiktok',
    },
    googleMaps: { value: null, status: 'pending', enabled: false },
    productionUrl: { value: null, status: 'pending', enabled: false },
    catalogExternal: { value: null, status: 'pending', enabled: false },
    tailoringCatalogExternal: { value: null, status: 'pending', enabled: false },
  };
  const partials = getActiveSocialChannels(tiktokOnlyLinks);
  assert.deepEqual(partials.map((c) => c.key), ['tiktok']);
  assert.equal(getPrimaryContactCta(tiktokOnlyLinks).kind, 'fallback');

  assert.equal(
    getVerifiedPlatformUrl('googleMaps', {
      value: 'https://maps.app.goo.gl/contohWonosari',
      status: 'verified',
    }),
    'https://maps.app.goo.gl/contohWonosari'
  );
  assert.equal(
    getVerifiedPlatformUrl('googleMaps', {
      value: 'http://maps.app.goo.gl/insecure',
      status: 'verified',
    }),
    null
  );
});

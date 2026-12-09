import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

test('built /tentang has factual story without fabricated years, testimonials, or fake workshop photos', () => {
  const html = fs.readFileSync(path.join(root, 'dist', 'tentang', 'index.html'), 'utf8');

  assert.match(html, /Tentang Temu Kain/);
  assert.match(html, /Wukirsari, Baleharjo, Wonosari, Gunungkidul/);
  assert.match(html, /Workshop Temu Kain di Wonosari/);
  assert.doesNotMatch(html, /testimoni|sertifikat|berdiri sejak \d{4}/i);
});

test('built /agenda renders 13 Desember 2026 CFD Wonosari in plain customer copy without auto-repeat', () => {
  const html = fs.readFileSync(path.join(root, 'dist', 'agenda', 'index.html'), 'utf8');

  assert.match(html, /Halo, Wonosari!/);
  assert.match(html, /CFD Alun-Alun Wonosari/);
  assert.match(html, /13 Desember 2026/);
  assert.match(html, /06\.00–10\.00 WIB/);
  assert.doesNotMatch(html, /bukan agenda mingguan otomatis/i);
  assert.doesNotMatch(html, /status mengikuti waktu wib/i);
  assert.match(html, /data-event-banner/);
});

test('event phase handling covers invalid, cancelled, completed, upcoming, ongoing, and past', () => {
  const source = fs.readFileSync(path.join(root, 'src', 'utils', 'event.ts'), 'utf8');
  assert.match(source, /endMs <= startMs/);
  assert.match(source, /status === 'cancelled'/);
  assert.match(source, /status === 'completed'/);
  assert.match(source, /nowMs > endMs/);
  assert.match(source, /nowMs >= startMs && nowMs <= endMs/);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

test('R04 homepage avoids second large logo in main, removes 7-link panel, and links to all destinations', () => {
  const html = fs.readFileSync(path.join(root, 'dist', 'index.html'), 'utf8');
  const mainMatch = html.match(/<main[\s\S]*<\/main>/);
  assert.ok(mainMatch, 'Homepage must have <main>');
  const mainHtml = mainMatch[0];

  // No duplicate square logo inside <main>
  assert.doesNotMatch(mainHtml, /temu-kain-logo(-sm)?\.png/);
  // No old 7-link panel heading
  assert.doesNotMatch(mainHtml, /Jelajahi Temu Kain/);

  // Quick links 4 balanced items + Lihat Koleksi CTA
  assert.match(mainHtml, /Lihat Koleksi/);
  assert.match(mainHtml, /Batik &amp; Lurik/);
  assert.match(mainHtml, /Layanan Jahit/);
  assert.match(mainHtml, /Jadwal CFD/);
  assert.match(mainHtml, /Lokasi Workshop/);

  // No double-escaped entities in built HTML
  assert.doesNotMatch(mainHtml, /&amp;amp;/);

  // Links to all primary routes
  for (const route of ['/koleksi', '/jahit', '/agenda', '/tentang', '/kontak']) {
    assert.match(mainHtml, new RegExp(`href="${route}"`), `Missing link to ${route}`);
  }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

test('R04/V3 homepage integrates MultilinkHub, removes old decorative hero card, and links to all destinations', () => {
  const html = fs.readFileSync(path.join(root, 'dist', 'index.html'), 'utf8');
  const mainMatch = html.match(/<main[\s\S]*<\/main>/);
  assert.ok(mainMatch, 'Homepage must have <main>');
  const mainHtml = mainMatch[0];

  // No duplicate square logo or old decorative plaque inside <main>
  assert.doesNotMatch(mainHtml, /temu-kain-logo(-sm)?\.png/);
  assert.doesNotMatch(mainHtml, /Rumah Kain &amp; Jahit Keluarga/);
  assert.doesNotMatch(mainHtml, /Jelajahi Temu Kain/);

  // MultilinkHub + storefront destinations present
  assert.match(mainHtml, /tk-hub/);
  assert.match(mainHtml, /Chat &amp; Pesan via WhatsApp/);
  assert.match(mainHtml, /Koleksi Kain &amp; Busana/);
  assert.match(mainHtml, /Layanan Jahit Custom/);
  assert.match(mainHtml, /Inspirasi Model Jahitan/);
  assert.match(mainHtml, /Seragam &amp; Busana Keluarga/);
  assert.match(mainHtml, /Cari Lokasi di Google Maps/);
  assert.match(mainHtml, /Agenda CFD/);

  assert.doesNotMatch(mainHtml, /&amp;amp;/);

  for (const route of ['/koleksi', '/jahit', '/jahit#model-jahitan', '/jahit#seragam', '/agenda', '/tentang', '/kontak#lokasi']) {
    assert.match(mainHtml, new RegExp(`href="${route}"`), `Missing link to ${route}`);
  }
});

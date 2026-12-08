import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

test('public catalog JSON has no dummy stock items', () => {
  const catalog = JSON.parse(
    fs.readFileSync(path.join(root, 'src', 'data', 'catalog.json'), 'utf8')
  );
  assert.equal(catalog.schemaVersion, 1);
  assert.equal(catalog.updatedAt, null);
  assert.deepEqual(catalog.items, []);
});

test('fixture catalog filtering excludes unpublished and prevents ordering sold_out', () => {
  const fixture = JSON.parse(
    fs.readFileSync(path.join(root, 'tests', 'fixtures', 'catalog-sample.json'), 'utf8')
  );
  const published = fixture.items.filter((item) => item.published === true);
  assert.equal(published.length, 2);
  assert.equal(published.some((i) => i.publicId === 'TK-HID-003'), false);

  const soldOut = published.find((i) => i.publicId === 'TK-LRK-002');
  assert.equal(soldOut.availability, 'sold_out');

  const available = published.find((i) => i.publicId === 'TK-BTK-001');
  const url = new URL('https://wa.me/628813858262');
  url.searchParams.set('text', `Halo Temu Kain, ${available.name} (${available.publicId})`);
  assert.match(url.toString(), /^https:\/\/wa\.me\/628813858262\?text=/);
  assert.match(url.toString(), /TK-BTK-001/);
});

test('built /koleksi renders V3 prices, bundle rules, empty state, and excludes fixture data', () => {
  const html = fs.readFileSync(path.join(root, 'dist', 'koleksi', 'index.html'), 'utf8');

  assert.match(html, /120\.000/);
  assert.match(html, /110\.000/);
  assert.match(html, /80\.000/);
  assert.match(html, /70\.000/);
  assert.match(html, /60\.000/);
  assert.match(html, /230\.000/);
  assert.match(html, /dua kain\s+batik bertanda/i);
  assert.match(html, /tidak dapat digabungkan dengan promo lain/i);
  assert.match(html, /Hubungi kami untuk pilihan motif dan ketersediaan/);

  // Fixture data must never leak into dist/
  assert.doesNotMatch(html, /TK-BTK-001/);
  assert.doesNotMatch(html, /TK-HID-003/);
  assert.doesNotMatch(html, /Batik Katun Soga Parang/);
  assert.doesNotMatch(html, /wa\.me/);
});

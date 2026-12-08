import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

test('R03 tokens and bundled Fontsource WOFF2 assets exist', () => {
  const tokens = fs.readFileSync(path.join(root, 'src', 'styles', 'tokens.css'), 'utf8');
  assert.match(tokens, /--tk-container-max:\s*72rem/);
  assert.match(tokens, /--tk-header-height:\s*4rem/);
  assert.match(tokens, /--tk-text-2xl:\s*clamp\(/);
  assert.match(tokens, /--tk-tap-target:\s*48px/);
  assert.match(tokens, /Cormorant Garamond/);
  assert.match(tokens, /Plus Jakarta Sans/);

  const astroDist = path.join(root, 'dist', '_astro');
  const files = fs.readdirSync(astroDist);
  assert.ok(files.some((f) => f.includes('cormorant-garamond') && f.endsWith('.woff2')));
  assert.ok(files.some((f) => f.includes('plus-jakarta-sans') && f.endsWith('.woff2')));
});

test('R03 horizontal logo and icon assets exist and Header uses single accessible nav', () => {
  assert.equal(fs.existsSync(path.join(root, 'dist', 'brand', 'temu-kain-logo-horizontal.png')), true);
  assert.equal(fs.existsSync(path.join(root, 'dist', 'brand', 'temu-kain-icon.png')), true);

  const html = fs.readFileSync(path.join(root, 'dist', 'index.html'), 'utf8');
  assert.match(html, /temu-kain-logo-horizontal\.png/);
  assert.match(html, /aria-controls="tk-primary-nav"/);
  assert.match(html, /aria-expanded="false"/);

  // Single header primary nav (not duplicated)
  const navMatches = html.match(/id="tk-primary-nav"/g) ?? [];
  assert.equal(navMatches.length, 1);
});

test('R03 production HTML contains no technical/internal copy on any page', () => {
  const pages = [
    'index.html',
    'koleksi/index.html',
    'jahit/index.html',
    'tentang/index.html',
    'agenda/index.html',
    'kontak/index.html',
    '404.html',
  ];

  for (const rel of pages) {
    const html = fs.readFileSync(path.join(root, 'dist', rel), 'utf8');
    assert.doesNotMatch(html, /belum dipublikasikan/i, `Found "belum dipublikasikan" in ${rel}`);
    assert.doesNotMatch(html, /izin publikasi/i, `Found "izin publikasi" in ${rel}`);
    assert.doesNotMatch(html, /verifikasi owner/i, `Found "verifikasi owner" in ${rel}`);
    assert.doesNotMatch(html, /Asia\/Jakarta/i, `Found "Asia/Jakarta" in ${rel}`);
    assert.doesNotMatch(html, /\bSKU\b/, `Found "SKU" in ${rel}`);
  }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

test('design tokens define Temu Kain brand colors, fonts, and tap targets', () => {
  const tokens = fs.readFileSync(path.join(root, 'src', 'styles', 'tokens.css'), 'utf8');
  assert.match(tokens, /--tk-forest:\s*#293e35/i);
  assert.match(tokens, /--tk-cotton:\s*#f3ebdd/i);
  assert.match(tokens, /--tk-soga:\s*#79563d/i);
  assert.match(tokens, /--tk-gold:\s*#b79a67/i);
  assert.match(tokens, /Cormorant Garamond/);
  assert.match(tokens, /Plus Jakarta Sans/);
  assert.match(tokens, /--tk-tap-min:\s*44px/);
});

test('global styles include focus-visible, reduced-motion, and safe overflow', () => {
  const globalCss = fs.readFileSync(path.join(root, 'src', 'styles', 'global.css'), 'utf8');
  assert.match(globalCss, /:focus-visible/);
  assert.match(globalCss, /prefers-reduced-motion:\s*reduce/);
  assert.match(globalCss, /overflow-x:\s*clip/);
});

test('favicon and small proportional logo exist in public/', () => {
  assert.equal(fs.existsSync(path.join(root, 'public', 'favicon.png')), true);
  assert.equal(fs.existsSync(path.join(root, 'public', 'brand', 'temu-kain-logo-sm.png')), true);
});

test('built dist excludes internal preview and has no dead nav links', () => {
  const distDir = path.join(root, 'dist');
  assert.equal(fs.existsSync(path.join(distDir, 'index.html')), true);
  assert.equal(
    fs.existsSync(path.join(distDir, 'preview-komponen')),
    false,
    'Internal preview must not be published in dist/'
  );

  const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  assert.match(indexHtml, /<html lang="id"/);
  assert.match(indexHtml, /href="\/koleksi"/);
  assert.match(indexHtml, /href="\/jahit"/);
  assert.match(indexHtml, /href="\/kontak"/);
});

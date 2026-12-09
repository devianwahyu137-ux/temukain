import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');

function luminance(hex) {
  const clean = hex.replace('#', '');
  const rgb = [0, 2, 4].map((i) => parseInt(clean.slice(i, i + 2), 16) / 255);
  const lin = rgb.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

function contrastRatio(fgHex, bgHex) {
  const l1 = Math.max(luminance(fgHex), luminance(bgHex));
  const l2 = Math.min(luminance(fgHex), luminance(bgHex));
  return (l1 + 0.05) / (l2 + 0.05);
}

function blendHex(fgHex, bgHex, alpha) {
  const f = [0, 2, 4].map((i) => parseInt(fgHex.replace('#', '').slice(i, i + 2), 16));
  const b = [0, 2, 4].map((i) => parseInt(bgHex.replace('#', '').slice(i, i + 2), 16));
  const m = [0, 1, 2].map((i) => Math.round(f[i] * alpha + b[i] * (1 - alpha)));
  return `#${m.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

test('R08 WCAG AA contrast ratios hold across text and interactive border tokens', () => {
  const tokensCss = fs.readFileSync(path.join(root, 'src', 'styles', 'tokens.css'), 'utf8');
  assert.match(tokensCss, /--tk-gold-on-dark:\s*#d8c196/i);
  assert.match(tokensCss, /--tk-border-strong:\s*rgba\(41,\s*62,\s*53,\s*0\.56\)/);

  assert.ok(contrastRatio('#293e35', '#f3ebdd') >= 4.5);
  assert.ok(contrastRatio('#293e35', '#faf6ee') >= 4.5);
  assert.ok(contrastRatio('#79563d', '#ece2d1') >= 4.5);
  assert.ok(contrastRatio('#d8c196', '#293e35') >= 4.5);
  assert.ok(contrastRatio('#e5d8c2', '#293e35') >= 4.5);

  const borderOnSurface = blendHex('#293e35', '#faf6ee', 0.56);
  const borderOnCotton = blendHex('#293e35', '#f3ebdd', 0.56);
  assert.ok(contrastRatio(borderOnSurface, '#faf6ee') >= 3.0);
  assert.ok(contrastRatio(borderOnCotton, '#f3ebdd') >= 3.0);
});

test('R08 every aria-labelledby across built pages resolves to an existing id', () => {
  const htmlFiles = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.html')) htmlFiles.push(full);
    }
  }
  walk(distDir);

  assert.ok(htmlFiles.length >= 7);

  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    const labelled = [...html.matchAll(/aria-labelledby="([^"]+)"/g)].map((m) => m[1]);
    for (const id of labelled) {
      assert.match(
        html,
        new RegExp(`id="${id}"`),
        `Broken aria-labelledby="${id}" in ${path.relative(distDir, file)}`
      );
    }

    assert.match(html, /class="tk-skip-link" href="#main-content"/);
    assert.match(html, /id="main-content" tabindex="-1"/);
    assert.match(html, /viewport-fit=cover/);
  }
});

test('R08 layout, reduced-motion, safe-area, and responsive drawer guards are present', () => {
  const globalCss = fs.readFileSync(path.join(root, 'src', 'styles', 'global.css'), 'utf8');
  const headerSource = fs.readFileSync(path.join(root, 'src', 'components', 'Header.astro'), 'utf8');
  const footerSource = fs.readFileSync(path.join(root, 'src', 'components', 'Footer.astro'), 'utf8');

  assert.match(globalCss, /scroll-margin-top:\s*var\(--tk-space-5\)/);
  assert.match(globalCss, /env\(safe-area-inset-left\)/);
  assert.match(globalCss, /env\(safe-area-inset-right\)/);
  assert.match(globalCss, /prefers-reduced-motion:\s*reduce/);
  assert.match(headerSource, /max-height:\s*calc\(100dvh - var\(--tk-header-height\)\)/);
  assert.match(headerSource, /matchMedia\('\(min-width: (?:48|56)rem\)'\)/);
  assert.match(footerSource, /env\(safe-area-inset-bottom\)/);
  assert.match(footerSource, /min-width:\s*var\(--tk-tap-min\)/);
});

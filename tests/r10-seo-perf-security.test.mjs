import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import {
  PUBLIC_SEO_ROUTES,
  buildRobotsTxt,
  buildSitemapXml,
} from '../src/utils/seo.ts';

const root = process.cwd();
const distDir = path.join(root, 'dist');

test('R10 dynamic robots.txt and sitemap.xml helpers handle staging vs verified production URL', () => {
  const stagingRobots = buildRobotsTxt(null);
  assert.match(stagingRobots, /Disallow:\s*\//);
  assert.equal(buildSitemapXml(null), null);

  const prodRobots = buildRobotsTxt('https://temukain.id');
  assert.match(prodRobots, /Allow:\s*\//);
  assert.match(prodRobots, /Sitemap:\s*https:\/\/temukain\.id\/sitemap\.xml/);

  const prodSitemap = buildSitemapXml('https://temukain.id');
  assert.ok(prodSitemap);
  for (const route of PUBLIC_SEO_ROUTES) {
    assert.match(prodSitemap, new RegExp(`<loc>https://temukain\\.id${route === '/' ? '/' : route}</loc>`));
  }
  assert.doesNotMatch(prodSitemap, /preview-komponen|404/);
});

test('R10 built HTML heading order, WebP/AVIF picture pipeline, and initial byte budget stay within targets', () => {
  const routes = ['index.html', 'koleksi/index.html', 'jahit/index.html', 'tentang/index.html', 'agenda/index.html', 'kontak/index.html'];
  for (const rel of routes) {
    const html = fs.readFileSync(path.join(distDir, rel), 'utf8');
    const headings = [...html.matchAll(/<(h[1-6])\b/gi)].map((m) => Number(m[1][1]));
    assert.equal(headings[0], 1, `${rel} must start heading outline with h1`);
    for (let i = 1; i < headings.length; i += 1) {
      assert.ok(headings[i] <= headings[i - 1] + 1, `${rel} skipped heading level ${headings[i - 1]} -> ${headings[i]}`);
    }
    const externalLinks = [...html.matchAll(/<link[^>]+href="(https?:\/\/[^"]+)"/gi)].map((m) => m[1]);
    for (const href of externalLinks) {
      assert.ok(
        href.startsWith('https://temukain.vercel.app/'),
        `${rel} must avoid external <link> origins (found ${href})`
      );
    }
  }

  for (const base of ['temu-kain-logo-horizontal', 'temu-kain-logo-sm', 'temu-kain-logo', 'temu-kain-icon']) {
    assert.equal(fs.existsSync(path.join(distDir, 'brand', `${base}.avif`)), true);
    assert.equal(fs.existsSync(path.join(distDir, 'brand', `${base}.webp`)), true);
    assert.equal(fs.existsSync(path.join(distDir, 'brand', `${base}.png`)), true);
  }

  const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  assert.match(indexHtml, /<picture\b/);
  assert.match(indexHtml, /type="image\/avif"/);
  assert.match(indexHtml, /type="image\/webp"/);

  // Inline JS gzip budget (target <= 50 KB)
  const scriptBytes = [...indexHtml.matchAll(/<script\b(?![^>]*type="application\/ld\+json")[^>]*>([\s\S]*?)<\/script>/gi)]
    .map((m) => m[1])
    .join('\n');
  const jsGzip = zlib.gzipSync(Buffer.from(scriptBytes, 'utf8')).length;
  assert.ok(jsGzip <= 50 * 1024, `Initial JS gzip (${jsGzip} B) exceeds 50 KB budget`);

  // Homepage initial transfer budget estimate (<= 600 KB) using AVIF header logo + CSS + WOFF2 fonts + HTML gzip
  const cssLinks = [...indexHtml.matchAll(/href="(\/_astro\/[^"]+\.css)"/g)].map((m) => m[1]);
  const cssGzip = cssLinks.reduce((acc, href) => {
    const fileBuf = fs.readFileSync(path.join(distDir, href.slice(1)));
    return acc + zlib.gzipSync(fileBuf).length;
  }, 0);
  const woff2Fonts = fs.readdirSync(path.join(distDir, '_astro')).filter((f) => f.endsWith('.woff2'));
  const fontsBytes = woff2Fonts.reduce((acc, f) => acc + fs.statSync(path.join(distDir, '_astro', f)).size, 0);
  const htmlGzip = zlib.gzipSync(Buffer.from(indexHtml, 'utf8')).length;
  const avifLogo = fs.statSync(path.join(distDir, 'brand', 'temu-kain-logo-horizontal.avif')).size;
  const favicon = fs.statSync(path.join(distDir, 'favicon.png')).size;
  const initialTotal = htmlGzip + cssGzip + fontsBytes + avifLogo + favicon;

  assert.ok(avifLogo <= 180 * 1024);
  assert.ok(initialTotal <= 600 * 1024, `Homepage initial transfer (${initialTotal} B) exceeds 600 KB budget`);
});

test('R10 dist _headers enforces strict self-hosted CSP and blocks preview page', () => {
  const headers = fs.readFileSync(path.join(distDir, '_headers'), 'utf8');
  assert.match(headers, /font-src 'self'/);
  assert.match(headers, /connect-src 'self'/);
  assert.match(headers, /frame-ancestors 'none'/);
  assert.match(headers, /form-action 'none'/);
  assert.match(headers, /object-src 'none'/);
  assert.equal(fs.existsSync(path.join(distDir, 'preview-komponen')), false);

  const previewSource = fs.readFileSync(path.join(root, 'src', 'pages', 'preview-komponen.astro'), 'utf8');
  assert.match(previewSource, /\bnoindex\b/);
});

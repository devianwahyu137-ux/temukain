import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { businessConfig } from '../src/config/business.ts';

const root = process.cwd();
const distDir = path.join(root, 'dist');

test('R11/V3 production release gate checks clean dist artifacts, official links active, and V3 pricing intact', () => {
  assert.equal(fs.existsSync(path.join(distDir, 'preview-komponen')), false);
  assert.equal(fs.existsSync(path.join(distDir, 'sitemap.xml')), true);
  assert.equal(fs.existsSync(path.join(distDir, 'robots.txt')), true);
  assert.equal(fs.existsSync(path.join(distDir, '404.html')), true);
  assert.equal(fs.existsSync(path.join(distDir, '_headers')), true);

  const robots = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf8');
  assert.match(robots, /Allow:\s*\//);
  assert.match(robots, /Sitemap:\s*https:\/\/temukain\.vercel\.app\/sitemap\.xml/);

  const routes = [
    'index.html',
    'koleksi/index.html',
    'jahit/index.html',
    'tentang/index.html',
    'agenda/index.html',
    'kontak/index.html',
  ];

  for (const rel of routes) {
    const html = fs.readFileSync(path.join(distDir, rel), 'utf8');
    assert.match(html, /<html lang="id"/);
    assert.doesNotMatch(html, /<meta name="robots" content="noindex, nofollow"/);
    assert.match(html, /<link rel="canonical" href="https:\/\/temukain\.vercel\.app\//);
    assert.match(html, /wa\.me\/628813858262/);
    assert.doesNotMatch(html, /href="#"/);
    assert.doesNotMatch(html, /supabase|kainops|TK-BTK-001|TEST-BTK-001|TK-PREV-001/i);
  }

  assert.deepEqual(businessConfig.prices, {
    batik: 120000,
    lurik: 110000,
    kemeja: 80000,
    baju: 70000,
    hemat: 60000,
  });
  assert.equal(businessConfig.bundle.price, 230000);
  assert.equal(businessConfig.bundle.saving, 10000);
});

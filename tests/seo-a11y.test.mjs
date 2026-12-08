import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const pages = [
  'index.html',
  'koleksi/index.html',
  'jahit/index.html',
  'tentang/index.html',
  'agenda/index.html',
  'kontak/index.html',
];

test('all built pages have unique titles/descriptions, OG metadata, staging noindex, and valid JSON-LD', () => {
  const titles = new Set();
  const descriptions = new Set();

  for (const rel of pages) {
    const html = fs.readFileSync(path.join(root, 'dist', rel), 'utf8');

    assert.match(html, /<html lang="id"/, `${rel} missing lang=id`);
    assert.match(html, /<meta name="robots" content="noindex, nofollow"/, `${rel} missing staging noindex`);
    assert.doesNotMatch(html, /<link rel="canonical"/, `${rel} must not set canonical before productionUrl is verified`);

    const titleMatch = html.match(/<title>([^<]+)<\/title>/);
    const descMatch = html.match(/<meta name="description" content="([^"]+)"/);
    assert.ok(titleMatch, `${rel} missing title`);
    assert.ok(descMatch, `${rel} missing description`);
    titles.add(titleMatch[1]);
    descriptions.add(descMatch[1]);

    assert.match(html, /property="og:image" content="\/brand\/temu-kain-og\.png"/);
    assert.match(html, /property="og:image:width" content="1200"/);
    assert.match(html, /property="og:image:height" content="630"/);
    assert.match(html, /name="twitter:card" content="summary_large_image"/);

    // JSON-LD LocalBusiness without fake claims
    const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(ldMatch, `${rel} missing JSON-LD`);
    const ld = JSON.parse(ldMatch[1]);
    assert.equal(ld['@type'], 'LocalBusiness');
    assert.equal(ld.name, 'Temu Kain');
    assert.equal(ld.geo, undefined);
    assert.equal(ld.openingHours, undefined);
    assert.equal(ld.aggregateRating, undefined);

    // Single H1 and no third-party script tags
    const h1Count = (html.match(/<h1\b/g) ?? []).length;
    assert.equal(h1Count, 1, `${rel} should have exactly one h1`);
    assert.doesNotMatch(html, /<script[^>]+src="https?:\/\//i, `${rel} must not load third-party scripts`);
  }

  assert.equal(titles.size, pages.length, 'Every page must have a unique <title>');
  assert.equal(descriptions.size, pages.length, 'Every page must have a unique <meta description>');
});

test('OG image and robots.txt exist in dist/ and sitemap.xml is omitted while pending', () => {
  assert.equal(fs.existsSync(path.join(root, 'dist', 'brand', 'temu-kain-og.png')), true);
  assert.equal(fs.existsSync(path.join(root, 'dist', 'robots.txt')), true);
  assert.equal(fs.existsSync(path.join(root, 'dist', 'sitemap.xml')), false);
});

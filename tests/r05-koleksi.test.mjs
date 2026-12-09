import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { businessConfig } from '../src/config/business.ts';
import {
  buildWhatsappProductUrl,
  categoryGuides,
  getPublishedCatalogItems,
} from '../src/data/catalog.ts';
import { filterCatalogItems } from '../src/utils/catalog-filter.ts';

const root = process.cwd();

const sampleItems = [
  {
    publicId: 'TK-TST-001',
    name: 'Batik Katun Parang Klasik Dengan Nama Sangat Panjang Untuk Menguji Wrapping Kartu Produk',
    category: 'batik',
    motif: 'Parang',
    color: 'Soga Merah',
    material: 'Katun Prima',
    dimensions: '200 x 115 cm',
    price: businessConfig.prices.batik,
    availability: 'available',
    bundleEligible: true,
    imagePaths: [],
    published: true,
  },
  {
    publicId: 'TK-TST-002',
    name: 'Lurik Tenun Hangat',
    category: 'lurik',
    motif: 'Garis',
    color: 'Cokelat',
    price: businessConfig.prices.lurik,
    availability: 'sold_out',
    bundleEligible: false,
    imagePaths: [],
    published: true,
  },
  {
    publicId: 'TK-TST-003',
    name: 'Item Draft Unpublished',
    category: 'baju',
    price: businessConfig.prices.baju,
    availability: 'available',
    bundleEligible: false,
    imagePaths: [],
    published: false,
  },
];

test('R05 prices V3, category guides, and no "Mulai dari" on flat prices', () => {
  assert.equal(categoryGuides.find((c) => c.id === 'batik')?.price, 120000);
  assert.equal(categoryGuides.find((c) => c.id === 'lurik')?.price, 110000);
  assert.equal(categoryGuides.find((c) => c.id === 'kemeja')?.price, 80000);
  assert.equal(categoryGuides.find((c) => c.id === 'baju')?.price, 70000);
  assert.equal(categoryGuides.find((c) => c.id === 'hemat')?.price, 60000);
  assert.equal(businessConfig.bundle.price, 230000);
  assert.equal(businessConfig.bundle.saving, 10000);

  const globalCss = fs.readFileSync(path.join(root, 'src', 'styles', 'global.css'), 'utf8');
  assert.match(globalCss, /\[hidden\]\s*\{\s*display:\s*none\s*!important;/);

  const html = fs.readFileSync(path.join(root, 'dist', 'koleksi', 'index.html'), 'utf8');
  assert.doesNotMatch(html, /mulai dari/i);
});

test('R05 State A hides search input when catalog is empty and separates Koleksi Hemat strip', () => {
  const globalCss = fs.readFileSync(path.join(root, 'src', 'styles', 'global.css'), 'utf8');
  assert.match(globalCss, /\[hidden\]\s*\{\s*display:\s*none\s*!important;/);

  const html = fs.readFileSync(path.join(root, 'dist', 'koleksi', 'index.html'), 'utf8');
  assert.doesNotMatch(html, /id="catalog-search"/);
  assert.match(html, /tk-hemat-strip/);
  assert.match(html, /Paket 2 Kain Batik Bertanda/);
  assert.match(html, /Hemat Rp\s*10\.000/);
  assert.match(html, /tidak dapat digabung(?:kan)?\s+dengan promo lain/i);
  assert.match(html, /Tanyakan ketersediaan motif/);
  assert.match(html, /wa\.me\/628813858262/);
  assert.doesNotMatch(html, /TK-PREV-001/);
});

test('R05 filter & search handles category, case-insensitive, clear, no-results, empty, sold_out, long name, missing image, and product WA link', () => {
  // Empty data
  assert.deepEqual(filterCatalogItems([], { category: 'all', query: '' }), []);

  // Unpublished excluded
  const publishedOnly = getPublishedCatalogItems({
    schemaVersion: 1,
    updatedAt: null,
    items: sampleItems,
  });
  assert.equal(publishedOnly.length, 2);

  // Category filter
  const lurik = filterCatalogItems(sampleItems, { category: 'lurik', query: '' });
  assert.equal(lurik.length, 1);
  assert.equal(lurik[0].publicId, 'TK-TST-002');
  assert.equal(lurik[0].availability, 'sold_out');

  // Case-insensitive search across motif, color, code, long name
  assert.equal(filterCatalogItems(sampleItems, { category: 'all', query: 'PARANG' }).length, 1);
  assert.equal(filterCatalogItems(sampleItems, { category: 'all', query: 'merah' }).length, 1);
  assert.equal(filterCatalogItems(sampleItems, { category: 'all', query: 'tk-tst-001' }).length, 1);
  assert.equal(filterCatalogItems(sampleItems, { category: 'all', query: 'WRAPPING' }).length, 1);

  // No-results
  assert.equal(filterCatalogItems(sampleItems, { category: 'all', query: 'tidak-ada-xyz' }).length, 0);

  // Clear/reset returns all published
  assert.equal(filterCatalogItems(sampleItems, { category: 'all', query: '' }).length, 2);

  // Product WA link encoding
  const waUrl = buildWhatsappProductUrl('https://wa.me/628813858262', sampleItems[0]);
  assert.match(waUrl, /^https:\/\/wa\.me\/628813858262\?text=/);
  const decoded = new URL(waUrl).searchParams.get('text') ?? '';
  assert.match(decoded, /TK-TST-001/);
  assert.match(decoded, /120\.000/);
});

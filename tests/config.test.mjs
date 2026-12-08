import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

test('example config matches expected pending/null structure', () => {
  const raw = fs.readFileSync(path.join(root, 'business-config.example.json'), 'utf8');
  const cfg = JSON.parse(raw);

  assert.equal(cfg.brand.name, 'Temu Kain');
  assert.equal(cfg.brand.timezone, 'Asia/Jakarta');

  for (const key of ['facebook', 'tiktok', 'googleMaps', 'productionUrl', 'catalogExternal', 'tailoringCatalogExternal']) {
    assert.equal(cfg.links[key].value, null, `${key} should be null`);
    assert.equal(cfg.links[key].status, 'pending', `${key} should be pending`);
  }

  assert.equal(cfg.event.mapsUrl, null);
  assert.equal(cfg.prices.batik, 120000);
  assert.equal(cfg.prices.lurik, 110000);
  assert.equal(cfg.prices.kemeja, 80000);
  assert.equal(cfg.prices.baju, 70000);
  assert.equal(cfg.prices.hemat, 60000);
  assert.equal(cfg.bundle.price, 230000);
});

test('brand master assets and proportional public logo exist', () => {
  const masterMain = path.join(root, 'brand-assets', 'logo utama.png');
  const masterBreakdown = path.join(root, 'brand-assets', 'logo breakdown 1.png');
  const publicLogo = path.join(root, 'public', 'brand', 'temu-kain-logo.png');

  assert.equal(fs.existsSync(masterMain), true, 'brand-assets/logo utama.png must exist');
  assert.equal(fs.existsSync(masterBreakdown), true, 'brand-assets/logo breakdown 1.png must exist');
  assert.equal(fs.existsSync(publicLogo), true, 'public/brand/temu-kain-logo.png must exist');
  assert.equal(fs.statSync(masterMain).size, fs.statSync(path.join(root, 'logo utama.png')).size);
});

test('src/config/business.ts keeps pending links null and non-verified', () => {
  const tsSource = fs.readFileSync(path.join(root, 'src', 'config', 'business.ts'), 'utf8');
  assert.match(tsSource, /facebook:\s*\{\s*value:\s*null,\s*status:\s*'pending'/);
  assert.match(tsSource, /tiktok:\s*\{\s*value:\s*null,\s*status:\s*'pending'/);
  assert.match(tsSource, /googleMaps:\s*\{\s*value:\s*null,\s*status:\s*'pending'/);
  assert.match(tsSource, /productionUrl:\s*\{\s*value:\s*null,\s*status:\s*'pending'/);
  assert.match(tsSource, /isPublicLinkReady/);
});

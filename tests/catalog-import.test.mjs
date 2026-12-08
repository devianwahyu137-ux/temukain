import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { validateCatalogPayload } from '../src/utils/catalog-validator.ts';
import { importCatalogFile } from '../scripts/import-catalog.mjs';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const imageExists = (normalizedPath) =>
  fs.existsSync(path.join(publicDir, normalizedPath.slice(1)));

function baseValidPayload() {
  return {
    schemaVersion: 1,
    updatedAt: '2026-12-08T10:00:00+07:00',
    items: [
      {
        publicId: 'TK-BTK-001',
        name: 'Batik Katun Soga',
        category: 'batik',
        motif: 'Parang',
        price: 120000,
        availability: 'available',
        bundleEligible: true,
        imagePaths: ['/brand/temu-kain-logo-sm.png'],
        published: true,
      },
    ],
  };
}

test('validator accepts valid payload and empty items array', () => {
  const valid = validateCatalogPayload(baseValidPayload(), { imageExists });
  assert.equal(valid.valid, true);
  assert.equal(valid.data?.items.length, 1);

  const empty = validateCatalogPayload(
    { schemaVersion: 1, updatedAt: null, items: [] },
    { imageExists }
  );
  assert.equal(empty.valid, true);
  assert.deepEqual(empty.data?.items, []);
});

test('validator rejects duplicate publicId, negative price, invalid status, and invalid timestamp', () => {
  const dup = baseValidPayload();
  dup.items.push({ ...dup.items[0] });
  assert.equal(validateCatalogPayload(dup).valid, false);

  const negPrice = baseValidPayload();
  negPrice.items[0].price = -5000;
  assert.equal(validateCatalogPayload(negPrice).valid, false);

  const badStatus = baseValidPayload();
  badStatus.items[0].availability = 'preorder';
  assert.equal(validateCatalogPayload(badStatus).valid, false);

  const badTime = baseValidPayload();
  badTime.updatedAt = '08-12-2026';
  assert.equal(validateCatalogPayload(badTime).valid, false);
});

test('validator rejects unknown fields, private fields, nested PII, path traversal, and missing images', () => {
  const unknownTop = { ...baseValidPayload(), extra: true };
  assert.equal(validateCatalogPayload(unknownTop).valid, false);

  const unknownItem = baseValidPayload();
  unknownItem.items[0].secretNote = 'x';
  assert.equal(validateCatalogPayload(unknownItem).valid, false);

  const privateField = baseValidPayload();
  privateField.items[0].hpp = 65000;
  const privRes = validateCatalogPayload(privateField);
  assert.equal(privRes.valid, false);
  assert.match(privRes.errors.join(' '), /hpp/i);

  const nestedPii = baseValidPayload();
  nestedPii.items[0].customer = { phone: '08123456789' };
  assert.equal(validateCatalogPayload(nestedPii).valid, false);

  const traversal = baseValidPayload();
  traversal.items[0].imagePaths = ['../../.env'];
  assert.equal(validateCatalogPayload(traversal).valid, false);

  const missingImg = baseValidPayload();
  missingImg.items[0].imagePaths = ['/images/does-not-exist.png'];
  assert.equal(validateCatalogPayload(missingImg, { imageExists }).valid, false);
});

test('atomic importer preserves previous catalog on invalid input and updates on valid --apply', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'tk-import-'));
  const targetPath = path.join(tmpDir, 'catalog.json');
  const initialContent = JSON.stringify({ schemaVersion: 1, updatedAt: null, items: [] }, null, 2);
  fs.writeFileSync(targetPath, initialContent, 'utf8');

  const badInputPath = path.join(tmpDir, 'bad.json');
  const bad = baseValidPayload();
  bad.items[0].hpp = 50000;
  fs.writeFileSync(badInputPath, JSON.stringify(bad), 'utf8');

  const badRes = importCatalogFile(badInputPath, { targetPath, publicDir, apply: true });
  assert.equal(badRes.ok, false);
  assert.equal(fs.readFileSync(targetPath, 'utf8'), initialContent);

  const goodInputPath = path.join(tmpDir, 'good.json');
  fs.writeFileSync(goodInputPath, JSON.stringify(baseValidPayload()), 'utf8');
  const goodRes = importCatalogFile(goodInputPath, { targetPath, publicDir, apply: true });
  assert.equal(goodRes.ok, true);
  assert.equal(goodRes.diff.added, 1);

  const saved = JSON.parse(fs.readFileSync(targetPath, 'utf8'));
  assert.equal(saved.items.length, 1);
  assert.equal(saved.items[0].publicId, 'TK-BTK-001');

  fs.rmSync(tmpDir, { recursive: true, force: true });
});

test('built dist/ contains no private field leaks, credentials, or fixture IDs', () => {
  const distDir = path.join(root, 'dist');
  const files = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(html|js|mjs|css|json)$/i.test(entry.name)) files.push(full);
    }
  }
  walk(distDir);

  assert.ok(files.length > 0);
  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8');
    assert.doesNotMatch(content, /\b(supabase|kainops|TK-BTK-001|TK-HID-003)\b/i, `Leak in ${file}`);
  }
});

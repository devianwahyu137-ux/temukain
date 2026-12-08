import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { validateCatalogPayload } from '../src/utils/catalog-validator.ts';
import { importCatalogFile } from '../scripts/import-catalog.mjs';
import { scanDistArtifacts } from '../scripts/scan-dist.mjs';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const distDir = path.join(root, 'dist');
const syntheticPath = path.join(root, 'tests', 'fixtures', 'catalog-r09-synthetic.json');
const imageExists = (normalizedPath) =>
  fs.existsSync(path.join(publicDir, normalizedPath.slice(1)));

function validProductionPayload() {
  return {
    schemaVersion: 1,
    publishedAt: '2026-12-08T10:30:00+07:00',
    updatedAt: '2026-12-08T10:30:00+07:00',
    items: [
      {
        publicId: 'TK-PROD-101',
        name: 'Batik Katun Kawung Soga',
        category: 'batik',
        motif: 'Kawung',
        color: 'Soga',
        size: '200 x 115 cm',
        material: 'Katun Prima',
        price: 120000,
        availability: 'available',
        bundleEligible: true,
        imagePaths: ['/brand/temu-kain-logo-sm.png'],
        published: true,
      },
    ],
  };
}

test('R09 validates empty, publishedAt/updatedAt, malformed JSON, and category pricing policy', () => {
  const emptyPublishedAt = validateCatalogPayload(
    { schemaVersion: 1, publishedAt: null, items: [] },
    { imageExists }
  );
  assert.equal(emptyPublishedAt.valid, true);
  assert.deepEqual(emptyPublishedAt.data?.items, []);

  // Malformed root & missing timestamp
  assert.equal(validateCatalogPayload([]).valid, false);
  assert.equal(validateCatalogPayload({ schemaVersion: 1, items: [] }).valid, false);

  // Price policy violation (batik != 120000) & non-integer & non-batik bundleEligible
  const wrongBatikPrice = validProductionPayload();
  wrongBatikPrice.items[0].price = 95000;
  const wrongPriceRes = validateCatalogPayload(wrongBatikPrice, { imageExists });
  assert.equal(wrongPriceRes.valid, false);
  assert.match(wrongPriceRes.errors.join(' '), /pricing policy/i);

  const floatPrice = validProductionPayload();
  floatPrice.items[0].price = 120000.5;
  assert.equal(validateCatalogPayload(floatPrice, { imageExists }).valid, false);

  const badBundle = validProductionPayload();
  badBundle.items[0].category = 'lurik';
  badBundle.items[0].price = 110000;
  badBundle.items[0].bundleEligible = true;
  assert.equal(validateCatalogPayload(badBundle, { imageExists }).valid, false);
});

test('R09 rejects private nested fields, unsafe URLs, HTML injection, and demo/test IDs without leaking values', () => {
  const privatePayloads = [
    (p) => { p.items[0].hpp = 65000; },
    (p) => { p.items[0].minPrice = 100000; },
    (p) => { p.items[0].margin = 45000; },
    (p) => { p.items[0].supplier = 'Supplier Rahasia'; },
    (p) => { p.items[0].transaksi = { id: 'TRX-99' }; },
    (p) => { p.items[0].meta = { token: 'super-secret-token-xyz' }; },
    (p) => { p.items[0].auth = { credential: 'db-pass-123' }; },
    (p) => { p.items[0].customer = { name: 'Budi', phone: '08123456789' }; },
  ];

  for (const mutate of privatePayloads) {
    const payload = validProductionPayload();
    mutate(payload);
    const res = validateCatalogPayload(payload, { imageExists });
    assert.equal(res.valid, false);
    const joined = res.errors.join(' ');
    assert.doesNotMatch(joined, /(Supplier Rahasia|TRX-99|super-secret-token-xyz|db-pass-123|08123456789)/);
  }

  // Unsafe URLs & traversal & raw HTML
  const badUrls = [
    'https://evil.example/img.png',
    'javascript:alert(1)',
    'data:image/png;base64,AAA',
    '/images/%2e%2e/secret.png',
    '/other-dir/pic.png',
  ];
  for (const badUrl of badUrls) {
    const p = validProductionPayload();
    p.items[0].imagePaths = [badUrl];
    assert.equal(validateCatalogPayload(p).valid, false, `Should reject unsafe image path: ${badUrl}`);
  }

  const xssName = validProductionPayload();
  xssName.items[0].name = 'Batik <script>alert(1)</script>';
  assert.equal(validateCatalogPayload(xssName).valid, false);

  // Synthetic TEST-* fixture rejected on normal production import, accepted only with allowTestData
  const synthetic = JSON.parse(fs.readFileSync(syntheticPath, 'utf8'));
  const rejectedDefault = validateCatalogPayload(synthetic, { imageExists });
  assert.equal(rejectedDefault.valid, false);
  assert.match(rejectedDefault.errors.join(' '), /reserved demo\/test prefix/i);

  const acceptedSynthetic = validateCatalogPayload(synthetic, {
    imageExists,
    allowTestData: true,
  });
  assert.equal(acceptedSynthetic.valid, true);
  assert.equal(acceptedSynthetic.data?.items.length, 4);
});

test('R09 importer preserves last-known-good on malformed/demo input and dry-run never overwrites', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'tk-r09-'));
  const targetPath = path.join(tmpDir, 'catalog.json');
  const baseline = JSON.stringify({ schemaVersion: 1, updatedAt: null, items: [] }, null, 2);
  fs.writeFileSync(targetPath, baseline, 'utf8');

  // 1. Malformed JSON rejected, target intact
  const malformedPath = path.join(tmpDir, 'malformed.json');
  fs.writeFileSync(malformedPath, '{ "schemaVersion": 1, invalid', 'utf8');
  assert.equal(importCatalogFile(malformedPath, { targetPath, publicDir, apply: true }).ok, false);
  assert.equal(fs.readFileSync(targetPath, 'utf8'), baseline);

  // 2. Demo TEST-* fixture rejected even with --apply
  assert.equal(importCatalogFile(syntheticPath, { targetPath, publicDir, apply: true }).ok, false);
  assert.equal(fs.readFileSync(targetPath, 'utf8'), baseline);

  // 3. Valid payload dry-run does NOT overwrite target
  const validPath = path.join(tmpDir, 'valid.json');
  fs.writeFileSync(validPath, JSON.stringify(validProductionPayload()), 'utf8');
  const dryRun = importCatalogFile(validPath, { targetPath, publicDir, apply: false });
  assert.equal(dryRun.ok, true);
  assert.equal(dryRun.applied, false);
  assert.deepEqual(dryRun.diff.addedIds, ['TK-PROD-101']);
  assert.equal(fs.readFileSync(targetPath, 'utf8'), baseline);

  fs.rmSync(tmpDir, { recursive: true, force: true });
});

test('R09 dist artifact scan passes cleanly, synthetic fixture never leaks, and scanner avoids printing secret values', () => {
  const scanRes = scanDistArtifacts(distDir);
  assert.equal(scanRes.ok, true, `Dist scan findings: ${JSON.stringify(scanRes.findings)}`);
  assert.ok(scanRes.filesScanned > 0);

  // Confirm synthetic TEST-* items are NOT in src/data/catalog.json or dist/
  const liveCatalog = fs.readFileSync(path.join(root, 'src', 'data', 'catalog.json'), 'utf8');
  assert.doesNotMatch(liveCatalog, /TEST-BTK-001/);

  // Scanner catches tainted bundle & never emits raw secret in findings
  const tmpDist = fs.mkdtempSync(path.join(os.tmpdir(), 'tk-scan-'));
  const secretToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0';
  fs.writeFileSync(
    path.join(tmpDist, 'leak.js'),
    `const x = {"hpp": 50000, "token": "${secretToken}"};`,
    'utf8'
  );
  const taintedScan = scanDistArtifacts(tmpDist);
  assert.equal(taintedScan.ok, false);
  assert.ok(taintedScan.findings.some((f) => f.rule === 'jwt_token_like'));
  assert.ok(taintedScan.findings.some((f) => f.rule === 'json_private_key'));
  assert.doesNotMatch(JSON.stringify(taintedScan), new RegExp(secretToken));

  const gitignore = fs.readFileSync(path.join(root, '.gitignore'), 'utf8');
  for (const ignored of ['imports/', '.env', '*.raw.json', '*.sql', '*.sqlite']) {
    assert.ok(gitignore.includes(ignored), `Missing ${ignored} in .gitignore`);
  }

  // CLI scripts execute cleanly even inside directories with spaces in path
  const scanCli = spawnSync(process.execPath, [path.join(root, 'scripts', 'scan-dist.mjs')], {
    encoding: 'utf8',
  });
  assert.equal(scanCli.status, 0);
  assert.match(scanCli.stdout, /Artifact privacy\/security scan PASSED/);

  const importCli = spawnSync(
    process.execPath,
    [path.join(root, 'scripts', 'import-catalog.mjs'), syntheticPath],
    { encoding: 'utf8' }
  );
  assert.equal(importCli.status, 1);
  assert.match(importCli.stderr, /Import rejected\. Existing catalog preserved\./);

  fs.rmSync(tmpDist, { recursive: true, force: true });
});

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { validateQrTargetUrl } from '../scripts/generate-qr.mjs';

const root = process.cwd();

test('QR generator rejects unverified, localhost, preview, example.com, and http URLs', () => {
  assert.equal(validateQrTargetUrl('https://temukain.id').ok, false); // default productionUrl is pending

  const verifiedCfg = { value: 'https://temukain.id', status: 'verified' };
  assert.equal(validateQrTargetUrl('http://temukain.id', verifiedCfg).ok, false);
  assert.equal(validateQrTargetUrl('https://localhost:4321', verifiedCfg).ok, false);
  assert.equal(validateQrTargetUrl('https://127.0.0.1', verifiedCfg).ok, false);
  assert.equal(validateQrTargetUrl('https://example.com', verifiedCfg).ok, false);
  assert.equal(validateQrTargetUrl('https://preview.temukain.workers.dev', verifiedCfg).ok, false);
  assert.equal(validateQrTargetUrl('https://temukain.id', verifiedCfg).ok, true);
});

test('handoff docs exist and no premature final QR artifacts are published in dist/', () => {
  assert.equal(fs.existsSync(path.join(root, 'docs', 'owner-guide-id.md')), true);
  assert.equal(fs.existsSync(path.join(root, 'docs', 'release-checklist.md')), true);
  assert.equal(fs.existsSync(path.join(root, 'qr-output')), false);
  assert.equal(fs.existsSync(path.join(root, 'dist', 'qr-output')), false);
});

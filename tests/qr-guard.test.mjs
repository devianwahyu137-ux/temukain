import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { validateQrTargetUrl } from '../scripts/generate-qr.mjs';

const root = process.cwd();

test('QR generator allows verified/owner_provided Vercel URL and rejects unverified, localhost, preview, example.com, and http URLs', () => {
  assert.equal(validateQrTargetUrl('https://temukain.vercel.app/').ok, true);
  assert.equal(
    validateQrTargetUrl('https://temukain.id', { value: null, status: 'pending', enabled: false }).ok,
    false
  );

  const verifiedCfg = { value: 'https://temukain.vercel.app/', status: 'verified', enabled: true };
  assert.equal(validateQrTargetUrl('http://temukain.vercel.app/', verifiedCfg).ok, false);
  assert.equal(validateQrTargetUrl('https://localhost:4321', verifiedCfg).ok, false);
  assert.equal(validateQrTargetUrl('https://127.0.0.1', verifiedCfg).ok, false);
  assert.equal(validateQrTargetUrl('https://example.com', verifiedCfg).ok, false);
  assert.equal(validateQrTargetUrl('https://preview.temukain.vercel.app', verifiedCfg).ok, false);
  assert.equal(validateQrTargetUrl('https://temukain.vercel.app/', verifiedCfg).ok, true);
});

test('handoff docs exist and final QR assets stay outside public/dist/', () => {
  assert.equal(fs.existsSync(path.join(root, 'docs', 'owner-guide-id.md')), true);
  assert.equal(fs.existsSync(path.join(root, 'docs', 'release-checklist.md')), true);
  assert.equal(fs.existsSync(path.join(root, 'dist', 'qr-output')), false);
});

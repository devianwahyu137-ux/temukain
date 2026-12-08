import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { buildQrPlaceholderSvg, validateQrTargetUrl } from '../scripts/generate-qr.mjs';

const root = process.cwd();

test('R12 QR validator blocks staging/tunnels and PII parameters while allowing clean UTM on verified URL', () => {
  const verifiedCfg = { value: 'https://temukain.id', status: 'verified' };

  assert.equal(validateQrTargetUrl('https://staging.temukain.id', verifiedCfg).ok, false);
  assert.equal(validateQrTargetUrl('https://app.trycloudflare.com', verifiedCfg).ok, false);
  assert.equal(validateQrTargetUrl('https://demo.ngrok.io', verifiedCfg).ok, false);
  assert.equal(validateQrTargetUrl('https://temukain.id/?phone=08813858262', verifiedCfg).ok, false);
  assert.equal(validateQrTargetUrl('https://temukain.id/?utm_source=08813858262', verifiedCfg).ok, false);
  assert.equal(validateQrTargetUrl('https://temukain.id/?utm_source=budi@mail.com', verifiedCfg).ok, false);

  const validUtm = validateQrTargetUrl(
    'https://temukain.id/?utm_source=qr&utm_medium=print&utm_campaign=storefront',
    verifiedCfg
  );
  assert.equal(validUtm.ok, true);
  assert.match(validUtm.url, /^https:\/\/temukain\.id\/\?utm_source=qr&utm_medium=print&utm_campaign=storefront$/);
});

test('R12 QR CLI blocks unverified default URL and builds safe placeholder wireframe in temp dir', () => {
  const blockedCli = spawnSync(process.execPath, [path.join(root, 'scripts', 'generate-qr.mjs')], {
    encoding: 'utf8',
  });
  assert.equal(blockedCli.status, 1);
  assert.match(blockedCli.stderr, /QR generation blocked: productionUrl is not verified/);

  const tmpOut = fs.mkdtempSync(path.join(os.tmpdir(), 'tk-qr-'));
  const placeholderCli = spawnSync(
    process.execPath,
    [path.join(root, 'scripts', 'generate-qr.mjs'), '--placeholder', `--out=${tmpOut}`],
    { encoding: 'utf8' }
  );
  assert.equal(placeholderCli.status, 0);
  const svg = fs.readFileSync(path.join(tmpOut, 'qr-placeholder.svg'), 'utf8');
  assert.match(svg, /^<svg\b/);
  assert.match(svg, /PLACEHOLDER QR V2/);
  assert.match(svg, /Bukan QRIS/);
  assert.doesNotMatch(svg, /wa\.me|temukain\.id/i);
  assert.equal(buildQrPlaceholderSvg().includes('<svg'), true);

  fs.rmSync(tmpOut, { recursive: true, force: true });
});

test('R12 deploy docs match V2 dynamic SEO/scan workflow and keep qr-output ignored & omitted', () => {
  const deployGuide = fs.readFileSync(path.join(root, 'docs', 'deploy-guide.md'), 'utf8');
  assert.match(deployGuide, /scan-dist\.mjs/);
  assert.match(deployGuide, /robots\.txt\.ts/);
  assert.match(deployGuide, /public-v2-qa\.md/);
  assert.doesNotMatch(deployGuide, /Perbarui `public\/robots\.txt`/);

  const gitignore = fs.readFileSync(path.join(root, '.gitignore'), 'utf8');
  assert.ok(gitignore.includes('qr-output/'));
  assert.equal(fs.existsSync(path.join(root, 'qr-output')), false);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  validatePlatformUrl,
  getVerifiedPlatformUrl,
  buildWhatsappMessageUrl,
} from '../src/utils/links.ts';

const root = process.cwd();

test('validatePlatformUrl rejects null, javascript:, http:, and lookalike domains', () => {
  assert.equal(validatePlatformUrl('whatsapp', null), false);
  assert.equal(validatePlatformUrl('whatsapp', 'javascript:alert(1)'), false);
  assert.equal(validatePlatformUrl('whatsapp', 'http://wa.me/628813858262'), false);
  assert.equal(validatePlatformUrl('whatsapp', 'https://wa.me/+628813858262'), false);
  assert.equal(validatePlatformUrl('whatsapp', 'https://wa.me.evil.com/628813858262'), false);
  assert.equal(validatePlatformUrl('whatsapp', 'https://wa.me/628813858262'), true);

  assert.equal(validatePlatformUrl('instagram', 'https://evil-instagram.com/temukain_/'), false);
  assert.equal(validatePlatformUrl('instagram', 'https://www.instagram.com/temukain_/'), true);

  assert.equal(validatePlatformUrl('facebook', 'https://facebook.com/temukain'), true);
  assert.equal(validatePlatformUrl('tiktok', 'https://www.tiktok.com/@temukain'), true);
  assert.equal(validatePlatformUrl('tiktok', 'https://www.tiktok.com/temukain'), false);
  assert.equal(validatePlatformUrl('googleMaps', 'https://maps.app.goo.gl/xyz123'), true);
  assert.equal(validatePlatformUrl('googleMaps', 'https://www.google.com/search?q=wonosari'), false);
});

test('getVerifiedPlatformUrl separates verified status from value', () => {
  assert.equal(
    getVerifiedPlatformUrl('whatsapp', {
      value: 'https://wa.me/628813858262',
      status: 'pending_verification',
    }),
    null
  );
  assert.equal(
    getVerifiedPlatformUrl('whatsapp', {
      value: 'https://wa.me/628813858262',
      status: 'verified',
    }),
    'https://wa.me/628813858262'
  );
});

test('buildWhatsappMessageUrl encodes Indonesian characters safely', () => {
  const result = buildWhatsappMessageUrl(
    'https://wa.me/628813858262',
    'Halo Temu Kain, tanya Batik & Lurik — "Dari kain menjadi cerita."'
  );
  assert.ok(result);
  assert.match(result, /^https:\/\/wa\.me\/628813858262\?text=/);
  const parsed = new URL(result);
  assert.equal(
    parsed.searchParams.get('text'),
    'Halo Temu Kain, tanya Batik & Lurik — "Dari kain menjadi cerita."'
  );
});

test('built /kontak renders address, copy fallback, and hides unverified links', () => {
  const html = fs.readFileSync(path.join(root, 'dist', 'kontak', 'index.html'), 'utf8');

  assert.match(html, /Wukirsari, Baleharjo, Wonosari, Gunungkidul, DI Yogyakarta/);
  assert.match(html, /data-copy-text/);
  assert.match(html, /data-copy-feedback/);
  assert.doesNotMatch(html, /wa\.me/);
  assert.doesNotMatch(html, /instagram\.com/);
  assert.doesNotMatch(html, /facebook\.com/);
  assert.doesNotMatch(html, /tiktok\.com/);
  assert.doesNotMatch(html, /08813858262/);
});

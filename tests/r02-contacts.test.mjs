import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { businessConfig } from '../src/config/business.ts';
import {
  WHATSAPP_CONTEXT_MESSAGES,
  buildWhatsappContextUrl,
  getActiveSocialChannels,
  getChannelRegistry,
  getPrimaryContactCta,
} from '../src/utils/links.ts';

const root = process.cwd();

test('channel registry combinations: all pending, WA only, IG only, all active', () => {
  // 1. Default V3 (all owner_provided links active)
  assert.equal(getActiveSocialChannels(businessConfig.links).length, 4);

  const pendingLinks = {
    whatsapp: { value: 'https://wa.me/628813858262', status: 'pending_verification', enabled: false },
    instagram: { value: 'https://www.instagram.com/temukain_/', status: 'pending_verification', enabled: false },
    facebook: { value: null, status: 'pending' },
    tiktok: { value: null, status: 'pending' },
    googleMaps: { value: null, status: 'pending' },
    productionUrl: { value: null, status: 'pending' },
    catalogExternal: { value: null, status: 'pending' },
    tailoringCatalogExternal: { value: null, status: 'pending' },
  };
  assert.equal(getActiveSocialChannels(pendingLinks).length, 0);
  const fallback = getPrimaryContactCta(pendingLinks);
  assert.equal(fallback.kind, 'fallback');
  assert.equal(fallback.href, '/kontak#lokasi');
  assert.equal(fallback.label, 'Lihat lokasi workshop');

  // 2. WhatsApp only verified
  const waOnlyLinks = {
    ...pendingLinks,
    whatsapp: { ...businessConfig.links.whatsapp, status: 'verified', enabled: true },
  };
  const waSocials = getActiveSocialChannels(waOnlyLinks);
  assert.deepEqual(
    waSocials.map((c) => c.key),
    ['whatsapp']
  );
  const waCta = getPrimaryContactCta(waOnlyLinks, 'batik');
  assert.equal(waCta.kind, 'whatsapp');
  assert.equal(waCta.label, 'Chat Temu Kain');
  assert.match(waCta.href, /^https:\/\/wa\.me\/628813858262\?text=/);
  assert.equal(new URL(waCta.href).searchParams.get('text'), WHATSAPP_CONTEXT_MESSAGES.batik);

  // 3. Instagram only verified
  const igOnlyLinks = {
    ...pendingLinks,
    instagram: { ...businessConfig.links.instagram, status: 'verified', enabled: true },
  };
  const igSocials = getActiveSocialChannels(igOnlyLinks);
  assert.deepEqual(
    igSocials.map((c) => c.key),
    ['instagram']
  );
  const igCta = getPrimaryContactCta(igOnlyLinks);
  assert.equal(igCta.kind, 'instagram');
  assert.equal(igCta.href, 'https://www.instagram.com/temukain_/');

  // 4. All active
  const allActiveLinks = {
    ...businessConfig.links,
    whatsapp: { ...businessConfig.links.whatsapp, status: 'verified' },
    instagram: { ...businessConfig.links.instagram, status: 'verified' },
    facebook: {
      value: 'https://www.facebook.com/temukain',
      status: 'verified',
      label: 'Facebook',
      account: 'Temu Kain',
      icon: 'facebook',
    },
    tiktok: {
      value: 'https://www.tiktok.com/@temukain_',
      status: 'verified',
      label: 'TikTok',
      account: '@temukain_',
      icon: 'tiktok',
    },
    googleMaps: {
      value: 'https://maps.app.goo.gl/temukain',
      status: 'verified',
      label: 'Google Maps',
      account: 'Workshop Temu Kain',
      icon: 'googleMaps',
    },
  };
  assert.equal(getActiveSocialChannels(allActiveLinks).length, 4);
  const registry = getChannelRegistry(allActiveLinks);
  assert.equal(registry.length, 5);
  assert.equal(registry.every((item) => item.verified), true);
});

test('all WhatsApp context messages encode cleanly with encodeURIComponent and leak no PII/HPP', () => {
  for (const [key, expected] of Object.entries(WHATSAPP_CONTEXT_MESSAGES)) {
    const built = buildWhatsappContextUrl('https://wa.me/628813858262', key);
    assert.ok(built, `Expected URL for context ${key}`);
    assert.doesNotMatch(built, /\+/);
    assert.equal(new URL(built).searchParams.get('text'), expected);
    assert.doesNotMatch(expected, /(hpp|margin|supplier|pelanggan)/i);
  }
});

test('built HTML removes developer verification jargon and renders active social nav', () => {
  const pages = [
    'index.html',
    'koleksi/index.html',
    'jahit/index.html',
    'tentang/index.html',
    'agenda/index.html',
    'kontak/index.html',
  ];

  for (const rel of pages) {
    const html = fs.readFileSync(path.join(root, 'dist', rel), 'utf8');
    assert.doesNotMatch(html, /verifikasi owner/i, `Found "verifikasi owner" in ${rel}`);
    assert.doesNotMatch(html, /tahap verifikasi/i, `Found "tahap verifikasi" in ${rel}`);
    assert.doesNotMatch(html, /Menunggu Verifikasi/i, `Found "Menunggu Verifikasi" in ${rel}`);
    assert.doesNotMatch(html, /SKU publik/i, `Found "SKU publik" in ${rel}`);
    assert.doesNotMatch(html, /Asia\/Jakarta/i, `Found raw timezone "Asia/Jakarta" in ${rel}`);
    assert.match(html, /tk-social-nav/, `Active social row should be rendered in ${rel}`);
  }
});

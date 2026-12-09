import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  WORKSHOP_ADDRESS_FULL,
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsNamedSearchUrl,
  buildGoogleMapsSearchUrl,
  businessConfig,
} from '../src/config/business.ts';
import {
  WHATSAPP_CONTEXT_MESSAGES,
  buildWhatsappContextUrl,
} from '../src/utils/links.ts';

const root = process.cwd();
const distDir = path.join(root, 'dist');

test('V3 official business links, Google Maps Plus Code encoding, and WhatsApp contexts match specification', () => {
  assert.equal(businessConfig.links.whatsapp.value, 'https://wa.me/628813858262');
  assert.equal(businessConfig.links.whatsapp.account, '08813858262');
  assert.equal(businessConfig.links.instagram.value, 'https://www.instagram.com/temukain_/');
  assert.doesNotMatch(businessConfig.links.instagram.value ?? '', /dmpr=|utm_source=/);
  assert.equal(
    businessConfig.links.facebook.value,
    'https://www.facebook.com/share/1EQMEVCksc/?mibextid=wwXIfr'
  );
  assert.equal(businessConfig.links.tiktok.value, 'https://www.tiktok.com/@temu.kain');
  assert.equal(businessConfig.links.tiktok.account, '@temu.kain');
  assert.equal(businessConfig.links.productionUrl.value, 'https://temukain.vercel.app/');
  assert.equal(businessConfig.brand.mapsListingName, 'Surya Tailor (Temu Kain)');
  assert.equal(businessConfig.brand.plusCode, '2J97+469');

  const searchUrl = buildGoogleMapsSearchUrl();
  const plusCodeSearchUrl = buildGoogleMapsSearchUrl(WORKSHOP_ADDRESS_FULL);
  const namedUrl = buildGoogleMapsNamedSearchUrl();
  const dirUrl = buildGoogleMapsDirectionsUrl();
  assert.match(searchUrl, /^https:\/\/www\.google\.com\/maps\/search\/\?api=1&query=Surya%20Tailor%20\(Temu%20Kain\)%2C%20Wonosari%2C%20Gunungkidul$/);
  assert.match(plusCodeSearchUrl, /^https:\/\/www\.google\.com\/maps\/search\/\?api=1&query=2J97%2B469/);
  assert.match(namedUrl, /^https:\/\/www\.google\.com\/maps\/search\/\?api=1&query=Surya%20Tailor/);
  assert.match(dirUrl, /^https:\/\/www\.google\.com\/maps\/dir\/\?api=1&destination=Surya%20Tailor%20\(Temu%20Kain\)%2C%20Wonosari%2C%20Gunungkidul$/);

  for (const [key, expected] of Object.entries(WHATSAPP_CONTEXT_MESSAGES)) {
    const built = buildWhatsappContextUrl('https://wa.me/628813858262', key);
    assert.ok(built);
    assert.equal(new URL(built).searchParams.get('text'), expected);
  }
});

test('V3 homepage, header, footer, secondary pages render MultilinkHub, floating WA CTA, and clean customer Indonesian', () => {
  const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  assert.match(indexHtml, /data-floating-wa/);
  assert.match(indexHtml, /tk-floating-wa/);
  assert.match(indexHtml, /tk-header-chat/);
  assert.match(indexHtml, /data-more-toggle/);
  assert.match(indexHtml, /Surya Tailor \(Temu Kain\)/);
  assert.match(indexHtml, /https:\/\/www\.google\.com\/maps\/search\/\?api=1&amp;query=Surya%20Tailor%20\(Temu%20Kain\)%2C%20Wonosari%2C%20Gunungkidul/);
  assert.match(indexHtml, /https:\/\/www\.google\.com\/maps\/dir\/\?api=1&amp;destination=Surya%20Tailor%20\(Temu%20Kain\)%2C%20Wonosari%2C%20Gunungkidul/);
  assert.match(indexHtml, /https:\/\/www\.instagram\.com\/temukain_\//);
  assert.match(indexHtml, /https:\/\/www\.facebook\.com\/share\/1EQMEVCksc\/\?mibextid=wwXIfr/);
  assert.match(indexHtml, /https:\/\/www\.tiktok\.com\/@temu\.kain/);

  const kontakHtml = fs.readFileSync(path.join(distDir, 'kontak', 'index.html'), 'utf8');
  assert.doesNotMatch(kontakHtml, /<a[^>]+tk-floating-wa/);

  const koleksiHtml = fs.readFileSync(path.join(distDir, 'koleksi', 'index.html'), 'utf8');
  assert.match(koleksiHtml, /\/ helai/);
  assert.match(koleksiHtml, /\/ potong/);
  assert.match(koleksiHtml, /Sekalian Jahit Kain Ini/);

  const headerCss = fs.readFileSync(path.join(root, 'src', 'components', 'Header.astro'), 'utf8');
  assert.match(headerCss, /@media \(min-width: 56rem\)/);
});

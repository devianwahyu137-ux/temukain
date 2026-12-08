import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildWhatsappModelUrl,
  getModelReferenceLabel,
  getPublishedTailoringModels,
  tailoringCategories,
  tailoringModels,
  tailoringSteps,
} from '../src/data/tailoring.ts';

const root = process.cwd();

test('R06 uses 4 condensed steps and 6 categories with separate model prefixes KP/BL/TN/GM/BK/SR', () => {
  assert.equal(tailoringSteps.length, 4);
  assert.deepEqual(
    tailoringCategories.map((c) => c.code),
    ['KP', 'BL', 'TN', 'GM', 'BK', 'SR']
  );
  assert.deepEqual(tailoringModels, []);
});

test('R06 model helper filters published items, validates prefixes, and labels AI/reference images', () => {
  const sampleModels = [
    {
      code: 'KP-01',
      name: 'Kemeja Lengan Panjang Kerah Tegak',
      categoryId: 'kemeja-pria',
      categoryCode: 'KP',
      image: '/images/models/kp-01.webp',
      alt: 'Referensi kemeja pria',
      sourceType: 'ai_reference',
      isPublished: true,
    },
    {
      code: 'TK-WRONG-PREFIX',
      name: 'Kode Salah',
      categoryId: 'blus',
      categoryCode: 'BL',
      image: '/images/models/bl-01.webp',
      alt: 'Salah',
      sourceType: 'owner_photo',
      isPublished: true,
    },
    {
      code: 'BL-02',
      name: 'Draft Tersembunyi',
      categoryId: 'blus',
      categoryCode: 'BL',
      image: '/images/models/bl-02.webp',
      alt: 'Draft',
      sourceType: 'owner_photo',
      isPublished: false,
    },
  ];

  const published = getPublishedTailoringModels(sampleModels);
  assert.equal(published.length, 1);
  assert.equal(published[0].code, 'KP-01');
  assert.equal(
    getModelReferenceLabel(published[0]),
    'Inspirasi model, bukan hasil jahitan Temu Kain'
  );
  assert.equal(getModelReferenceLabel({ sourceType: 'owner_photo' }), null);

  const modelWa = buildWhatsappModelUrl('https://wa.me/628813858262', published[0]);
  assert.match(modelWa, /^https:\/\/wa\.me\/628813858262\?text=/);
  assert.match(new URL(modelWa).searchParams.get('text') ?? '', /KP-01/);
});

test('R06 built /jahit shows separate codes KP..SR, no fabricated rates/placeholders', () => {
  const html = fs.readFileSync(path.join(root, 'dist', 'jahit', 'index.html'), 'utf8');
  for (const code of ['KP', 'BL', 'TN', 'GM', 'BK', 'SR']) {
    assert.match(html, new RegExp(`>${code}<`));
  }
  assert.doesNotMatch(html, /KP-01/);
  assert.doesNotMatch(html, /Rp\s*\d+\s*\/\s*jahit/i);
  assert.match(html, /Contoh model dapat dilihat saat konsultasi/);
});

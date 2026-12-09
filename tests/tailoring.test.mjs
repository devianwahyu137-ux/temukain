import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import { buildWhatsappTailoringUrl } from '../src/data/tailoring.ts';

const root = process.cwd();

test('built /jahit renders 2 paths, 4-step compact flow, 6 categories, no PII forms, and active WA links', () => {
  const html = fs.readFileSync(path.join(root, 'dist', 'jahit', 'index.html'), 'utf8');

  assert.match(html, /Gratis konsultasi model\. Biaya dan waktu pengerjaan disepakati sebelum proses jahit\s+dimulai/);
  assert.match(html, /Pilih Kain \+ Jahit/);
  assert.match(html, /Bawa Kain Sendiri/);

  // Compact 4 steps (01-04)
  assert.match(html, />01</);
  assert.match(html, />02</);
  assert.match(html, />03</);
  assert.match(html, />04</);
  assert.doesNotMatch(html, />05</);

  for (const cat of ['Kemeja Pria', 'Blus', 'Tunik', 'Gamis', 'Busana Keluarga', 'Seragam']) {
    assert.match(html, new RegExp(cat));
  }

  // Must not collect body measurements or customer PII on public web
  assert.doesNotMatch(html, /<form/i);
  assert.doesNotMatch(html, /<input/i);

  // Active WhatsApp link present
  assert.match(html, /https:\/\/wa\.me\/628813858262\?text=/);
});

test('tailoring helper encodes contextual WhatsApp messages properly', () => {
  const customUrl = buildWhatsappTailoringUrl('https://wa.me/628813858262', 'custom');
  assert.match(customUrl, /^https:\/\/wa\.me\/628813858262\?text=/);
  assert.match(new URL(customUrl).searchParams.get('text') ?? '', /berkonsultasi mengenai model pakaian dan biaya jahit/i);

  const seragamUrl = buildWhatsappTailoringUrl('https://wa.me/628813858262', 'seragam');
  assert.match(new URL(seragamUrl).searchParams.get('text') ?? '', /seragam atau busana keluarga/i);
});

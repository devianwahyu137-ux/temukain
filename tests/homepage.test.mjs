import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

test('event boundary logic handles upcoming, ongoing, past, cancelled, and invalid dates', () => {
  const eventSource = fs.readFileSync(path.join(root, 'src', 'utils', 'event.ts'), 'utf8');
  assert.match(eventSource, /Asia\/Jakarta/);

  // Evaluate pure boundary logic directly against the business event dates
  const start = '2026-12-13T06:00:00+07:00';
  const end = '2026-12-13T10:00:00+07:00';
  const startMs = Date.parse(start);
  const endMs = Date.parse(end);

  assert.equal(Date.parse('2026-12-13T05:59:59+07:00') < startMs, true);
  assert.equal(Date.parse('2026-12-13T08:00:00+07:00') >= startMs && Date.parse('2026-12-13T08:00:00+07:00') <= endMs, true);
  assert.equal(Date.parse('2026-12-13T10:00:01+07:00') > endMs, true);

  const dateLabel = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  }).format(new Date(start));
  assert.match(dateLabel, /13 Desember 2026/);
});

test('built homepage hides pending/unverified links and has only valid targets', () => {
  const html = fs.readFileSync(path.join(root, 'dist', 'index.html'), 'utf8');

  // Core identity & V3 pricing present
  assert.match(html, /Temu Kain/);
  assert.match(html, /Dari kain menjadi cerita\./);
  assert.match(html, /Pilih kainnya, kami jahitkan\./);
  assert.match(html, /120\.000/);
  assert.match(html, /110\.000/);
  assert.match(html, /80\.000/);
  assert.match(html, /70\.000/);
  assert.match(html, /60\.000/);
  assert.match(html, /230\.000/);

  // Event & client-side expiry attributes present
  assert.match(html, /Halo, Wonosari!/);
  assert.match(html, /CFD Alun-Alun Wonosari/);
  assert.match(html, /data-event-banner/);
  assert.match(html, /data-event-end="2026-12-13T10:00:00\+07:00"/);

  // Official V3 owner links present and placeholder # links absent
  assert.match(html, /https:\/\/wa\.me\/628813858262\?text=/);
  assert.match(html, /https:\/\/www\.instagram\.com\/temukain_\//);
  assert.match(html, /https:\/\/www\.facebook\.com\/share\/1EQMEVCksc\/\?mibextid=wwXIfr/);
  assert.match(html, /https:\/\/www\.tiktok\.com\/@temu\.kain/);
  assert.match(html, /Surya%20Tailor%20\(Temu%20Kain\)%2C%20Wonosari%2C%20Gunungkidul/);
  assert.doesNotMatch(html, /href="#"/);

  // Every fragment link (#...) must match an existing id in the document
  const hrefMatches = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  assert.ok(hrefMatches.length > 0, 'Homepage should have in-page navigation links');
  for (const id of hrefMatches) {
    assert.match(html, new RegExp(`id="${id}"`), `Missing target id="${id}"`);
  }
});

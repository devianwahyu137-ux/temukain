import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { businessConfig } from '../src/config/business.ts';

const FORBIDDEN_HOST_PATTERNS = [
  /^localhost$/i,
  /^127\.0\.0\.1$/,
  /^0\.0\.0\.0$/,
  /\.local$/i,
  /^example\.(com|org|net)$/i,
  /placeholder/i,
  /^preview\./i,
  /-preview\./i,
  /^staging\./i,
  /(^|\.)trycloudflare\.com$/i,
  /ngrok/i,
];

const ALLOWED_UTM_PARAMS = new Set(['utm_source', 'utm_medium', 'utm_campaign']);
const PII_QUERY_PATTERN = /(@|\d{7,}|08\d{6,}|628\d{6,})/i;

export function validateQrTargetUrl(rawUrl, prodLinkConfig = businessConfig.links.productionUrl) {
  if (prodLinkConfig.status !== 'verified' || !prodLinkConfig.value) {
    return {
      ok: false,
      error: 'productionUrl is not verified in src/config/business.ts. Refusing to generate final QR.',
    };
  }

  if (typeof rawUrl !== 'string' || rawUrl.trim() === '') {
    return { ok: false, error: 'Target URL is required.' };
  }

  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return { ok: false, error: 'Target URL is malformed.' };
  }

  if (parsed.protocol !== 'https:') {
    return { ok: false, error: 'Final QR URL must use https://.' };
  }

  const host = parsed.hostname.toLowerCase();
  if (FORBIDDEN_HOST_PATTERNS.some((pattern) => pattern.test(host))) {
    return { ok: false, error: `Forbidden non-production host "${host}" for final QR.` };
  }

  if (parsed.origin !== new URL(prodLinkConfig.value).origin) {
    return { ok: false, error: 'Target URL origin must match verified productionUrl.' };
  }

  for (const [key, val] of parsed.searchParams.entries()) {
    if (!ALLOWED_UTM_PARAMS.has(key)) {
      return { ok: false, error: `Disallowed QR query parameter "${key}". Use only stable non-PII UTM parameters.` };
    }
    if (!/^[A-Za-z0-9_-]{1,40}$/.test(val) || PII_QUERY_PATTERN.test(val)) {
      return { ok: false, error: `Invalid or PII-like value in QR parameter "${key}".` };
    }
  }

  return { ok: true, url: parsed.toString() };
}

export function buildQrPlaceholderSvg(label = 'PLACEHOLDER QR — MENUNGGU URL PRODUKSI') {
  const safeLabel = label.replace(/[<>&"]/g, '');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320" role="img" aria-label="${safeLabel}">
  <rect width="320" height="320" fill="#FFFFFF" />
  <rect x="32" y="32" width="256" height="256" fill="none" stroke="#293E35" stroke-width="2" stroke-dasharray="6 6" />
  <rect x="52" y="52" width="56" height="56" fill="none" stroke="#000000" stroke-width="8" />
  <rect x="68" y="68" width="24" height="24" fill="#000000" />
  <rect x="212" y="52" width="56" height="56" fill="none" stroke="#000000" stroke-width="8" />
  <rect x="228" y="68" width="24" height="24" fill="#000000" />
  <rect x="52" y="212" width="56" height="56" fill="none" stroke="#000000" stroke-width="8" />
  <rect x="68" y="228" width="24" height="24" fill="#000000" />
  <text x="160" y="154" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700" fill="#293E35">PLACEHOLDER QR V2</text>
  <text x="160" y="174" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#79563D">Quiet zone min. 4 modul</text>
  <text x="160" y="192" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#79563D">Bukan QRIS · Belum URL Live</text>
</svg>
`;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const args = process.argv.slice(2);
  const placeholderMode = args.includes('--placeholder');
  const outArg = args.find((a) => a.startsWith('--out='))?.slice('--out='.length);
  const outDir = outArg ? path.resolve(outArg) : path.join(process.cwd(), 'qr-output');

  if (placeholderMode) {
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'qr-placeholder.svg'), buildQrPlaceholderSvg(), 'utf8');
    console.log(`Placeholder QR wireframe written to ${outDir}/qr-placeholder.svg (non-production, non-scannable).`);
    process.exit(0);
  }

  const inputUrl = args.find((a) => !a.startsWith('--')) ?? businessConfig.links.productionUrl.value;
  const check = validateQrTargetUrl(inputUrl);

  if (!check.ok) {
    console.error(`QR generation blocked: ${check.error}`);
    process.exit(1);
  }

  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'URL.txt'), `${check.url}\n`, 'utf8');
  fs.writeFileSync(
    path.join(outDir, 'manifest.json'),
    `${JSON.stringify(
      {
        url: check.url,
        purpose: 'Temu Kain Public Website (bukan QRIS)',
        quietZoneModulesMin: 4,
        colors: { foreground: '#000000', background: '#FFFFFF' },
        logoOverlay: false,
        printTargets: ['22mm kartu nama', 'A6 display', 'X-banner'],
        generatedAt: new Date().toISOString(),
      },
      null,
      2
    )}\n`,
    'utf8'
  );

  console.log(`QR URL manifest prepared for ${check.url} in ${outDir}/.`);
  console.log('Generate high-res black-on-white SVG/PNG (quiet zone >= 4 modules, no logo overlay) from this exact URL.');
}

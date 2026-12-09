import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { businessConfig, isPublicLinkReady } from '../src/config/business.ts';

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
  if (!isPublicLinkReady(prodLinkConfig)) {
    return {
      ok: false,
      error: 'productionUrl is not enabled/verified in src/config/business.ts. Refusing to generate final QR.',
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

/**
 * Uses macOS native CoreImage (CIQRCodeGenerator + CIDetector) to build crisp SVG + 1200px PNG
 * with >=4-module quiet zone and programmatically decode-verify the resulting PNG.
 */
export function generateRealQrAssets(targetUrl, outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  const pngPath = path.join(outDir, 'temu-kain-qr.png');
  const svgPath = path.join(outDir, 'temu-kain-qr.svg');

  const swiftScript = `
import Foundation
import CoreImage
import AppKit

let targetUrl = CommandLine.arguments[1]
let pngOut = CommandLine.arguments[2]
let svgOut = CommandLine.arguments[3]

guard let data = targetUrl.data(using: .utf8),
      let filter = CIFilter(name: "CIQRCodeGenerator") else {
  fputs("Failed to initialize CIQRCodeGenerator\\n", stderr)
  exit(1)
}
filter.setValue(data, forKey: "inputMessage")
filter.setValue("M", forKey: "inputCorrectionLevel")
guard let outputImage = filter.outputImage else {
  fputs("Failed to output QR image\\n", stderr)
  exit(1)
}

let context = CIContext()
let extent = outputImage.extent.integral
let modCount = Int(extent.width)
guard modCount > 0, Int(extent.height) == modCount,
      let cgModules = context.createCGImage(outputImage, from: extent) else {
  fputs("Failed to render raw QR modules\\n", stderr)
  exit(1)
}

let rep = NSBitmapImageRep(cgImage: cgModules)
let quiet = 4
let totalMods = modCount + quiet * 2
var rects = [String]()
for y in 0..<modCount {
  for x in 0..<modCount {
    if let color = rep.colorAt(x: x, y: y), color.brightnessComponent < 0.5 {
      rects.append("<rect x=\\"\\(x + quiet)\\" y=\\"\\(y + quiet)\\" width=\\"1\\" height=\\"1\\"/>")
    }
  }
}

let svg = """
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 \\(totalMods) \\(totalMods)" width="1200" height="1200" shape-rendering="crispEdges" role="img" aria-label="QR Code Temu Kain — \\(targetUrl)">
  <rect width="\\(totalMods)" height="\\(totalMods)" fill="#FFFFFF"/>
  <g fill="#000000">
    \\(rects.joined(separator: "\\n    "))
  </g>
</svg>
"""
try svg.write(toFile: svgOut, atomically: true, encoding: .utf8)

let pxSize = totalMods * 32
let colorSpace = CGColorSpaceCreateDeviceGray()
guard let bitmap = CGContext(
  data: nil,
  width: pxSize,
  height: pxSize,
  bitsPerComponent: 8,
  bytesPerRow: 0,
  space: colorSpace,
  bitmapInfo: CGImageAlphaInfo.none.rawValue
) else {
  fputs("Failed to create bitmap context\\n", stderr)
  exit(1)
}
bitmap.interpolationQuality = .none
bitmap.setFillColor(CGColor(gray: 1.0, alpha: 1.0))
bitmap.fill(CGRect(x: 0, y: 0, width: pxSize, height: pxSize))
let drawRect = CGRect(x: quiet * 32, y: quiet * 32, width: modCount * 32, height: modCount * 32)
bitmap.draw(cgModules, in: drawRect)
guard let finalCg = bitmap.makeImage() else {
  fputs("Failed to make PNG image\\n", stderr)
  exit(1)
}
let outRep = NSBitmapImageRep(cgImage: finalCg)
guard let pngData = outRep.representation(using: .png, properties: [:]) else {
  fputs("Failed to encode PNG\\n", stderr)
  exit(1)
}
try pngData.write(to: URL(fileURLWithPath: pngOut))

let detector = CIDetector(ofType: CIDetectorTypeQRCode, context: context, options: [CIDetectorAccuracy: CIDetectorAccuracyHigh])
let verifyCi = CIImage(data: pngData)!
let features = detector?.features(in: verifyCi).compactMap { ($0 as? CIQRCodeFeature)?.messageString } ?? []
print("MODULES:\\(modCount);PNG_PX:\\(pxSize);DECODED:\\(features.joined(separator: ","))")
`;

  const stdout = execFileSync(
    'swift',
    ['-e', swiftScript, targetUrl, pngPath, svgPath],
    { encoding: 'utf8' }
  ).trim();

  const decodedMatch = stdout.match(/DECODED:(.*)$/);
  const decoded = decodedMatch?.[1]?.trim() ?? '';
  if (decoded !== targetUrl) {
    throw new Error(`QR decode verification mismatch: expected "${targetUrl}", got "${decoded}"`);
  }

  return {
    pngPath,
    svgPath,
    decoded,
    details: stdout,
  };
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

  let qrResult = null;
  if (process.platform === 'darwin') {
    qrResult = generateRealQrAssets(check.url, outDir);
  } else {
    fs.mkdirSync(outDir, { recursive: true });
  }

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
        assets: qrResult ? ['temu-kain-qr.svg', 'temu-kain-qr.png'] : [],
        decodedVerified: qrResult ? qrResult.decoded : null,
        generatedAt: new Date().toISOString(),
      },
      null,
      2
    )}\n`,
    'utf8'
  );

  console.log(`QR assets & manifest prepared for ${check.url} in ${outDir}/ (${qrResult?.details ?? 'manifest only'}).`);
}

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const TEXT_EXTENSIONS = new Set(['.html', '.js', '.mjs', '.css', '.json', '.txt']);

const ARTIFACT_SCAN_RULES = [
  { id: 'private_project_ref', pattern: /\b(kainops|supabase)\b/i },
  { id: 'service_credential_key', pattern: /(service_role|anon_key|supabase_url|private_key)/i },
  { id: 'pem_private_key', pattern: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
  { id: 'jwt_token_like', pattern: /\beyJ[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{15,}\b/ },
  { id: 'private_pricing_field', pattern: /\b(hargaMinimum|minPrice)\b/i },
  { id: 'json_private_key', pattern: /"(?:hpp|margin|supplier|pelanggan|customer|transaksi|credential|credentials|password|token|secret|nik|apiKey|privateKey|serviceKey)"\s*:/i },
  { id: 'test_or_fixture_id', pattern: /\b(?:TEST|DEMO|MOCK|DUMMY)-[A-Z0-9-]+\b|\b(?:TK-BTK-001|TK-LRK-002|TK-HID-003|TK-PREV-001)\b/ },
];

export function scanDistArtifacts(distDir = path.join(process.cwd(), 'dist')) {
  if (!fs.existsSync(distDir)) {
    return { ok: false, filesScanned: 0, findings: [{ file: distDir, rule: 'missing_dist_dir' }] };
  }

  const files = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (TEXT_EXTENSIONS.has(path.extname(entry.name).toLowerCase()) || entry.name === '_headers') {
        files.push(full);
      }
    }
  }
  walk(distDir);

  const findings = [];
  for (const file of files) {
    const rel = path.relative(distDir, file);
    const content = fs.readFileSync(file, 'utf8');
    for (const rule of ARTIFACT_SCAN_RULES) {
      if (rule.pattern.test(content)) {
        // Record only file path and rule identifier; never log matched secret values.
        findings.push({ file: rel, rule: rule.id });
      }
    }
  }

  return {
    ok: findings.length === 0,
    filesScanned: files.length,
    findings,
  };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const res = scanDistArtifacts();
  console.log(`Scanned ${res.filesScanned} dist artifacts.`);
  if (!res.ok) {
    console.error('Artifact privacy/security scan FAILED:');
    for (const finding of res.findings) {
      console.error(`- ${finding.file} [${finding.rule}]`);
    }
    process.exit(1);
  }
  console.log('Artifact privacy/security scan PASSED (0 findings).');
}

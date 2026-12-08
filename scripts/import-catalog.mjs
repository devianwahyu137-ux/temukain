import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateCatalogPayload } from '../src/utils/catalog-validator.ts';

export function importCatalogFile(inputPath, options = {}) {
  const targetPath = options.targetPath ?? path.join(process.cwd(), 'src', 'data', 'catalog.json');
  const publicDir = options.publicDir ?? path.join(process.cwd(), 'public');
  const apply = options.apply ?? false;
  const checkImages = options.checkImages ?? true;
  const allowTestData = options.allowTestData ?? false;
  const enforceCategoryPolicy = options.enforceCategoryPolicy ?? true;

  if (!fs.existsSync(inputPath)) {
    return { ok: false, errors: [`Input file not found: ${inputPath}`] };
  }

  let parsed;
  try {
    parsed = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
  } catch (err) {
    return { ok: false, errors: [`Invalid JSON: ${err instanceof Error ? err.message : String(err)}`] };
  }

  const resolvedPublic = path.resolve(publicDir);
  const imageExists = checkImages
    ? (normalizedPath) => {
        const target = path.resolve(resolvedPublic, normalizedPath.slice(1));
        return target.startsWith(`${resolvedPublic}${path.sep}`) && fs.existsSync(target);
      }
    : undefined;

  const result = validateCatalogPayload(parsed, {
    imageExists,
    allowTestData,
    enforceCategoryPolicy,
  });
  if (!result.valid || !result.data) {
    return { ok: false, errors: result.errors };
  }

  let previous = { schemaVersion: 1, updatedAt: null, items: [] };
  if (fs.existsSync(targetPath)) {
    try {
      previous = JSON.parse(fs.readFileSync(targetPath, 'utf8'));
    } catch {
      previous = { schemaVersion: 1, updatedAt: null, items: [] };
    }
  }

  const prevIds = new Set((previous.items ?? []).map((i) => i.publicId));
  const nextIds = new Set(result.data.items.map((i) => i.publicId));

  const addedIds = result.data.items.filter((i) => !prevIds.has(i.publicId)).map((i) => i.publicId);
  const removedIds = (previous.items ?? []).filter((i) => !nextIds.has(i.publicId)).map((i) => i.publicId);

  const diff = {
    added: addedIds.length,
    retained: result.data.items.filter((i) => prevIds.has(i.publicId)).length,
    removed: removedIds.length,
    published: result.data.items.filter((i) => i.published).length,
    soldOut: result.data.items.filter((i) => i.availability === 'sold_out').length,
    addedIds,
    removedIds,
  };

  if (apply) {
    const tmpPath = `${targetPath}.tmp-${process.pid}`;
    fs.writeFileSync(tmpPath, `${JSON.stringify(result.data, null, 2)}\n`, 'utf8');
    fs.renameSync(tmpPath, targetPath);
  }

  return { ok: true, applied: apply, diff, data: result.data };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const args = process.argv.slice(2);
  const apply = args.includes('--apply');
  const input = args.find((a) => !a.startsWith('--'));

  if (!input) {
    console.error('Usage: node scripts/import-catalog.mjs <path-to-sanitized-export.json> [--apply]');
    process.exit(1);
  }

  const res = importCatalogFile(path.resolve(input), { apply });
  if (!res.ok) {
    console.error('Import rejected. Existing catalog preserved.');
    for (const err of res.errors) {
      console.error(`- ${err}`);
    }
    process.exit(1);
  }

  console.log(res.applied ? 'Catalog updated atomically.' : 'Preview valid (dry-run, use --apply to write):');
  console.log(JSON.stringify(res.diff, null, 2));
}

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

test('wrangler.jsonc configures static assets ./dist and 404-page without DB/KV bindings', () => {
  const cfg = JSON.parse(fs.readFileSync(path.join(root, 'wrangler.jsonc'), 'utf8'));
  assert.equal(cfg.name, 'temu-kain-public');
  assert.equal(cfg.assets.directory, './dist');
  assert.equal(cfg.assets.not_found_handling, '404-page');
  assert.equal(cfg.kv_namespaces, undefined);
  assert.equal(cfg.d1_databases, undefined);
  assert.equal(cfg.r2_buckets, undefined);
});

test('productionUrl remains pending/null until owner approves deployment', () => {
  const businessTs = fs.readFileSync(path.join(root, 'src', 'config', 'business.ts'), 'utf8');
  assert.match(businessTs, /productionUrl:\s*\{\s*value:\s*null,\s*status:\s*'pending'/);
});

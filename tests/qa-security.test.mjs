import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');

test('404 page and security _headers exist in dist/', () => {
  const html404 = fs.readFileSync(path.join(distDir, '404.html'), 'utf8');
  assert.match(html404, /Halaman tidak ditemukan/);
  assert.match(html404, /href="\/"/);

  const headers = fs.readFileSync(path.join(distDir, '_headers'), 'utf8');
  assert.match(headers, /X-Content-Type-Options:\s*nosniff/);
  assert.match(headers, /X-Frame-Options:\s*DENY/);
  assert.match(headers, /Content-Security-Policy:/);
  assert.doesNotMatch(headers, /unsafe-eval/);
});

test('all internal href links across built HTML pages resolve to existing routes or anchors', () => {
  const htmlFiles = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.html')) htmlFiles.push(full);
    }
  }
  walk(distDir);

  assert.ok(htmlFiles.length >= 7);

  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);

    for (const href of hrefs) {
      assert.notEqual(href, '#', `Placeholder href="#" in ${file}`);
      assert.doesNotMatch(href, /^javascript:/i, `Unsafe javascript: href in ${file}`);

      if (href.startsWith('/_astro/') || href === '/favicon.png') continue;

      if (href.startsWith('/')) {
        const [pathname, hash] = href.split('#');
        const targetHtml =
          pathname === '/'
            ? path.join(distDir, 'index.html')
            : path.join(distDir, pathname.slice(1), 'index.html');
        assert.equal(fs.existsSync(targetHtml), true, `Broken internal route ${href} in ${file}`);
        if (hash) {
          const targetContent = fs.readFileSync(targetHtml, 'utf8');
          assert.match(targetContent, new RegExp(`id="${hash}"`), `Missing anchor #${hash} in ${targetHtml}`);
        }
      }
    }
  }
});

test('package.json has zero private DB, auth, or third-party tracker dependencies', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  const allDeps = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies });
  for (const dep of allDeps) {
    assert.doesNotMatch(dep, /(supabase|prisma|firebase|google-analytics|gtag|mixpanel|sentry)/i);
  }
});

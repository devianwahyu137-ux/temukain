import { defineConfig } from 'astro/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getProductionBaseUrl } from './src/utils/seo.ts';

export default defineConfig({
  output: 'static',
  integrations: [
    {
      name: 'exclude-internal-preview-and-pending-sitemap',
      hooks: {
        'astro:build:done': ({ dir }) => {
          const outDir = fileURLToPath(dir);
          const previewDir = path.join(outDir, 'preview-komponen');
          if (fs.existsSync(previewDir)) {
            fs.rmSync(previewDir, { recursive: true, force: true });
          }
          if (!getProductionBaseUrl()) {
            const sitemapFile = path.join(outDir, 'sitemap.xml');
            if (fs.existsSync(sitemapFile)) {
              fs.rmSync(sitemapFile, { force: true });
            }
          }
        },
      },
    },
  ],
});

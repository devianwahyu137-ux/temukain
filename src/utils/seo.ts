import { businessConfig } from '../config/business.ts';
import { getVerifiedPlatformUrl } from './links.ts';

export const PUBLIC_SEO_ROUTES = ['/', '/koleksi', '/jahit', '/tentang', '/agenda', '/kontak'] as const;

export function getProductionBaseUrl(): string | null {
  const { productionUrl } = businessConfig.links;
  if (productionUrl.status !== 'verified' || typeof productionUrl.value !== 'string') {
    return null;
  }
  try {
    const parsed = new URL(productionUrl.value);
    return parsed.protocol === 'https:' ? parsed.origin : null;
  } catch {
    return null;
  }
}

export function buildRobotsTxt(baseUrl: string | null): string {
  if (!baseUrl) {
    return '# Staging / pre-production default (robots.txt is not an access control)\nUser-agent: *\nDisallow: /\n';
  }
  return `User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`;
}

export function buildSitemapXml(
  baseUrl: string | null,
  routes: readonly string[] = PUBLIC_SEO_ROUTES
): string | null {
  if (!baseUrl) {
    return null;
  }
  const urls = routes
    .map((route) => `  <url><loc>${new URL(route, baseUrl).toString()}</loc></url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function buildLocalBusinessJsonLd(baseUrl: string | null) {
  const { brand, links } = businessConfig;
  const sameAs = [
    getVerifiedPlatformUrl('instagram', links.instagram),
    getVerifiedPlatformUrl('facebook', links.facebook),
    getVerifiedPlatformUrl('tiktok', links.tiktok),
  ].filter((u): u is string => Boolean(u));

  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: brand.name,
    description: `${brand.descriptor} — ${brand.tagline}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Wukirsari, Baleharjo',
      addressLocality: 'Wonosari',
      addressRegion: 'DI Yogyakarta',
      addressCountry: 'ID',
    },
  };

  if (baseUrl) {
    data.url = baseUrl;
    data.image = `${baseUrl}/brand/temu-kain-og.png`;
  }
  if (sameAs.length > 0) {
    data.sameAs = sameAs;
  }

  return data;
}

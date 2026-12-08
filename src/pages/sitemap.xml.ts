import type { APIRoute } from 'astro';
import { buildSitemapXml, getProductionBaseUrl } from '../utils/seo';

export const GET: APIRoute = () => {
  const xml = buildSitemapXml(getProductionBaseUrl());
  return new Response(xml ?? '', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};

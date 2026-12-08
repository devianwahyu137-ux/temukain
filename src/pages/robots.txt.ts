import type { APIRoute } from 'astro';
import { buildRobotsTxt, getProductionBaseUrl } from '../utils/seo';

export const GET: APIRoute = () => {
  const body = buildRobotsTxt(getProductionBaseUrl());
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

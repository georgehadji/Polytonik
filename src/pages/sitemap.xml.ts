import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// Every public page, in both languages. /antoine/ and /isbn/ are static pages in public/.
export const GET: APIRoute = async ({ site }) => {
  const ids = (await getCollection('projects')).map((p) => p.id);
  const paths = ['/', '/el/', '/websites/', '/el/websites/', '/ai-apps/', '/el/ai-apps/', '/research/', '/el/research/', '/contact/', '/el/contact/', '/el/stoudio-logismikou/', '/antoine/', '/isbn/',...ids.flatMap((id) => [`/work/${id}/`, `/el/work/${id}/`])];
  const urls = paths.map((p) => `<url><loc>${new URL(p, site).href}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: { 'Content-Type': 'application/xml' },
  });
};

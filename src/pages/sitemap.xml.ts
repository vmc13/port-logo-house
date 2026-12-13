import type { APIRoute } from 'astro';
import { cases } from '../data/cases';

// Sitemap simples para o Google; atualiza sozinho com os cases.
export const GET: APIRoute = ({ site }) => {
  const B = import.meta.env.BASE_URL;
  const paths = ['', 'cases/', 'orcamento/', ...cases.map((c) => `cases/${c.slug}/`)];
  const urls = paths.map((p) => `<url><loc>${new URL(B + p, site).href}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: { 'Content-Type': 'application/xml' },
  });
};

// Runs after `vite build` (npm "postbuild").
//
// GitHub Pages only has a real file for "/". Deep links like /meny are served
// from 404.html, which means HTTP status 404 — search engines may skip them.
// Here we copy dist/index.html into dist/<route>/index.html so every route is
// a real file and answers with status 200. We also point each copy's canonical
// and og:url at its own address, because the base index.html says "home".
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ORIGIN = 'https://flavorboss.se';

// route -> address it should be indexed as (redirect-only routes point at their target).
const ROUTES = {
  meny: 'meny',
  upplevelser: 'upplevelser',
  information: 'information',
  'boka-oss': 'boka-oss',
  'var-resa': 'var-resa',
  'vart-aventyr': 'var-resa',
  'aventyr-snart': 'kommer-snart',
  'kommer-snart': 'kommer-snart',
  faq: 'faq',
  cateringpaket: 'cateringpaket',
  grill: 'grill',
  foodtruck: 'foodtruck',
  'pop-up': 'pop-up',
  omFlavorboss: 'omFlavorboss',
};

const distDir = 'dist';
const base = readFileSync(join(distDir, 'index.html'), 'utf8');

const swap = (html, pattern, replacement) => {
  if (!pattern.test(html)) throw new Error(`prerender-routes: ${pattern} not found in dist/index.html`);
  return html.replace(pattern, replacement);
};

for (const [route, target] of Object.entries(ROUTES)) {
  const url = `${ORIGIN}/${target}`;
  let html = base;
  html = swap(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`);
  html = swap(html, /<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`);
  mkdirSync(join(distDir, route), { recursive: true });
  writeFileSync(join(distDir, route, 'index.html'), html);
}

console.log(`prerender-routes: wrote ${Object.keys(ROUTES).length} route files`);

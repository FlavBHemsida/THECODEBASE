// Runs after `vite build` (npm "postbuild").
//
// GitHub Pages only has a real file for "/". Deep links like /meny are served
// from 404.html, which means HTTP status 404 — search engines may skip them.
// Here we write dist/<route>.html for every route in src/App.tsx. GitHub Pages
// serves /meny from meny.html with status 200 and no redirect to /meny/.
// Each copy gets its own canonical and og:url, because the base index.html
// says "home". The route list is read from App.tsx, so a new page is picked up
// automatically.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { routeMeta, parseRoutes } from './route-meta.mjs';

const ORIGIN = 'https://flavorboss.se';
const distDir = 'dist';

const app = readFileSync(join('src', 'App.tsx'), 'utf8');

// <Route path="/x" element={<Navigate to="/y" ... />} />  -> x is indexed as y
const { paths, redirects } = parseRoutes(app);

if (paths.length === 0) throw new Error('prerender-routes: found no routes in src/App.tsx');

const base = readFileSync(join(distDir, 'index.html'), 'utf8');

const swap = (html, pattern, replacement) => {
  if (!pattern.test(html)) throw new Error(`prerender-routes: ${pattern} not found in dist/index.html`);
  return html.replace(pattern, replacement);
};

const esc = (v) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

for (const path of paths) {
  const target = redirects.get(path) ?? path;
  const meta = routeMeta[target];
  if (!meta) throw new Error(`prerender-routes: no title/description for ${target} in scripts/route-meta.mjs`);
  const url = `${ORIGIN}${target}`;
  let html = base;
  html = swap(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`);
  html = swap(html, /<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`);
  const title = esc(meta.title);
  const description = esc(meta.description);
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
  html = swap(html, /<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${description}" />`);
  html = swap(html, /<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${title}" />`);
  html = swap(html, /<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${description}" />`);
  html = swap(html, /<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${title}" />`);
  html = swap(html, /<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${description}" />`);
  // Two copies: GitHub Pages serves /faq from faq.html and /faq/ from faq/index.html,
  // both with status 200. (Folder-only made /faq answer 301 -> /faq/, while the
  // canonical and sitemap say /faq; file-only made the already-indexed /faq/ a 404.)
  const dir = join(distDir, path.slice(1));
  if (existsSync(dir) && !statSync(dir).isDirectory()) throw new Error(`prerender-routes: ${dir} exists and is not a folder`);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
  writeFileSync(join(distDir, `${path.slice(1)}.html`), html);
}

const written = readdirSync(distDir).filter((f) => f.endsWith('.html') && !['index.html', '404.html'].includes(f));
if (
  new Set(paths).size !== paths.length ||
  written.length !== paths.length ||
  paths.some((p) => !written.includes(`${p.slice(1)}.html`) || !existsSync(join(distDir, p.slice(1), 'index.html')))
) {
  throw new Error(`prerender-routes: ${paths.length} routes but dist has ${written.length} route files`);
}

console.log(`prerender-routes: wrote ${paths.length} routes (each as <route>.html and <route>/index.html)`);

import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
// @ts-expect-error plain .mjs build script without types
import { routeMeta, parseRoutes } from '../../scripts/route-meta.mjs';

const app = readFileSync(join('src', 'App.tsx'), 'utf8');
const pagesSource = readdirSync(join('src', 'pages'))
  .map((f) => readFileSync(join('src', 'pages', f), 'utf8'))
  .join('\n');

describe('prerender route metadata', () => {
  const { paths, redirects } = parseRoutes(app) as { paths: string[]; redirects: Map<string, string> };

  it('finds routes in App.tsx', () => {
    expect(paths.length).toBeGreaterThan(0);
  });

  it('has an entry for every route (or its redirect target)', () => {
    for (const p of paths) {
      expect(routeMeta[redirects.get(p) ?? p], p).toBeDefined();
    }
  });

  it('title and description match the page SEOHead strings', () => {
    for (const [route, meta] of Object.entries(routeMeta) as [string, { title: string; description: string }][]) {
      expect(pagesSource, `${route} title`).toContain(meta.title);
      expect(pagesSource, `${route} description`).toContain(meta.description);
    }
  });
});

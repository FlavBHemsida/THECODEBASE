import { afterEach, describe, expect, it } from 'vitest';
import { render, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import SEOHead from '@/components/SEOHead';
import NotFound from '@/pages/NotFound';

const canonical = () => document.querySelector('link[rel="canonical"]')?.getAttribute('href');
const robots = () => document.querySelector('meta[name="robots"]')?.getAttribute('content');
const ogUrl = () => document.querySelector('meta[property="og:url"]')?.getAttribute('content');

describe('SEOHead canonical', () => {
  afterEach(() => {
    cleanup();
    document.head.querySelector('link[rel="canonical"]')?.remove();
    document.head.querySelector('meta[property="og:url"]')?.remove();
    window.history.pushState({}, '', '/');
  });

  it('uses the canonical prop when given', () => {
    render(<SEOHead title="A" description="a" canonical="https://flavorboss.se/a" />);
    expect(canonical()).toBe('https://flavorboss.se/a');
  });

  it('does not keep the previous page canonical when the next page has none', () => {
    const first = render(<SEOHead title="A" description="a" canonical="https://flavorboss.se/a" />);
    first.unmount();
    window.history.pushState({}, '', '/faq');
    render(<SEOHead title="B" description="b" />);
    expect(canonical()).toBe(`${window.location.origin}/faq`);
  });

  it('drops the trailing slash GitHub Pages can add, so canonical and og:url match the sitemap', () => {
    window.history.pushState({}, '', '/meny/');
    render(<SEOHead title="B" description="b" />);
    expect(canonical()).toBe(`${window.location.origin}/meny`);
    expect(ogUrl()).toBe(`${window.location.origin}/meny`);
  });

  it('keeps the bare slash on the home page', () => {
    window.history.pushState({}, '', '/');
    render(<SEOHead title="B" description="b" />);
    expect(canonical()).toBe(`${window.location.origin}/`);
  });
});

describe('NotFound page', () => {
  afterEach(() => {
    cleanup();
    document.head.querySelector('link[rel="canonical"]')?.remove();
  });

  it('is noindex and has no canonical while shown, and restores the canonical after', () => {
    const link = document.createElement('link');
    link.rel = 'canonical';
    link.href = 'https://flavorboss.se/meny';
    document.head.appendChild(link);

    const view = render(
      <MemoryRouter initialEntries={['/nope']}>
        <NotFound />
      </MemoryRouter>,
    );
    expect(robots()).toBe('noindex');
    expect(canonical()).toBeFalsy();

    view.unmount();
    expect(robots()).toBeFalsy();
    expect(canonical()).toBe('https://flavorboss.se/meny');
  });
});

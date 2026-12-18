import { useEffect } from 'react';

interface SEOHeadProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  ogUrl?: string;
  jsonLd?: object;
}

// Address of the current page without a trailing slash (except the home page),
// so it matches the canonical and sitemap addresses.
const currentUrl = () =>
  typeof window === 'undefined'
    ? undefined
    : `${window.location.origin}${window.location.pathname.replace(/(.)\/$/, '$1')}`;

// Social-image tags as shipped in index.html, captured before any page overrides
// them, so a page without its own `ogImage` falls back to them after client-side
// navigation instead of keeping the previous page's image.
let defaultImages: { og: string | null; twitter: string | null } | null = null;
const readDefaultImages = () => {
  if (!defaultImages) {
    defaultImages = {
      og: document.querySelector('meta[property="og:image"]')?.getAttribute('content') ?? null,
      twitter: document.querySelector('meta[name="twitter:image"]')?.getAttribute('content') ?? null,
    };
  }
  return defaultImages;
};

const SEOHead = ({ title, description, canonical, ogImage, ogUrl, jsonLd }: SEOHeadProps) => {
  useEffect(() => {
    document.title = title;
    const defaults = readDefaultImages();

    const setMeta = (name: string, content: string, isProperty = false) => {
      const attr = isProperty ? 'property' : 'name';
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.content = content;
    };

    setMeta('description', description);
    setMeta('og:title', title, true);
    setMeta('og:description', description, true);
    const resolvedOgImage = ogImage ?? defaults.og;
    if (resolvedOgImage) setMeta('og:image', resolvedOgImage, true);
    const resolvedOgUrl = ogUrl || currentUrl();
    if (resolvedOgUrl) setMeta('og:url', resolvedOgUrl, true);
    setMeta('og:type', 'website', true);
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', title);
    setMeta('twitter:description', description);
    const resolvedTwitterImage = ogImage ?? defaults.twitter;
    if (resolvedTwitterImage) setMeta('twitter:image', resolvedTwitterImage);

    // Canonical
    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    // Always set it, so a page without a `canonical` prop does not keep the
    // previous page's address after a client-side route change.
    const resolvedCanonical = canonical || currentUrl();
    if (resolvedCanonical) {
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = resolvedCanonical;
    }

    // JSON-LD
    const existingScript = document.querySelector('script[data-jsonld]');
    if (existingScript) existingScript.remove();
    if (jsonLd) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-jsonld', 'true');
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }

    return () => {
      const s = document.querySelector('script[data-jsonld]');
      if (s) s.remove();
    };
  }, [title, description, canonical, ogImage, ogUrl, jsonLd]);

  return null;
};

export default SEOHead;

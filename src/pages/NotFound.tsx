import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const NotFound = () => {
  const location = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);

    // Keep this page out of search results and drop the canonical left by the
    // previous page (this page has no SEOHead of its own).
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);
    const canonical = document.querySelector('link[rel="canonical"]');
    const previousHref = canonical?.getAttribute("href");
    canonical?.removeAttribute("href");

    // Neutral title/description so the previous page's SEO text doesn't linger on a 404.
    const previousTitle = document.title;
    document.title = "404 — Flavor-Boss";
    let description = document.querySelector('meta[name="description"]');
    const createdDescription = !description;
    if (!description) {
      description = document.createElement("meta");
      description.setAttribute("name", "description");
      document.head.appendChild(description);
    }
    const previousDescription = description.getAttribute("content");
    description.setAttribute("content", "404 — Flavor-Boss");

    // Navbar is transparent at scrollY 0; this page has no dark hero behind it.
    document.documentElement.setAttribute('data-navbar-solid', '');
    window.dispatchEvent(new Event('navbar:solid'));

    return () => {
      document.documentElement.removeAttribute('data-navbar-solid');
      window.dispatchEvent(new Event('navbar:unsolid'));
      robots.remove();
      document.title = previousTitle;
      if (createdDescription) description?.remove();
      else if (previousDescription !== null) description?.setAttribute("content", previousDescription);
      if (canonical && previousHref) canonical.setAttribute("href", previousHref);
    };
  }, [location.pathname]);

  return (
    <main id="main-content" className="flex min-h-screen items-center justify-center bg-muted">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">{t('Oj! Sidan hittades inte', 'Oops! Page not found')}</p>
        <Link to="/" className="text-primary underline hover:text-primary/90">
          {t('Tillbaka till startsidan', 'Return to Home')}
        </Link>
      </div>
    </main>
  );
};

export default NotFound;

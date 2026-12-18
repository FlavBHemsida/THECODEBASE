// Static (Swedish, default language) <title> and description per route, written
// into the prerendered HTML by prerender-routes.mjs. These must match the
// strings the page's <SEOHead> sets client-side; src/test/route-meta.test.ts
// fails if they drift. Redirect routes (/vart-aventyr, /aventyr-snart) are not
// listed: they use the metadata of the route they redirect to.
export const routeMeta = {
  '/meny': {
    title: 'Vår Meny — Jerk Chicken, Jollof Rice & mer',
    description: 'Flavor-Boss signaturrätt: Jamaican Jerk Chicken, Jollof Rice, Mikaté-donuts & mer. Sverigemästare i streetfood 2022–2025.',
  },
  '/upplevelser': {
    title: 'Helhetsupplevelse — Flavor-Boss Malmö & Skåne',
    description: 'Bygg din kompletta afro-karibiska eventupplevelse — menyer, catering, foodtruck, grill, dekoration, bar och DJ. Allt på ett ställe.',
  },
  '/information': {
    title: 'Praktisk Info — Flavor-Boss Catering Skåne',
    description: 'Vi kör i Malmö, Lund, Ystad, Båstad, Österlen & Köpenhamn. Läs om el-krav, allergier & bokningsinfo för Flavor-Boss.',
  },
  '/boka-oss': {
    title: 'Boka Flavor-Boss — Catering & Foodtruck Malmö',
    description: 'Boka Sveriges bästa afro-karibiska catering och foodtruck för ditt event. Välj datum, eventtyp och antal gäster direkt här.',
  },
  '/var-resa': {
    title: 'Vårt Äventyr — Flavor-Boss',
    description: 'Följ med Flavor-Boss äventyr från 2016 till idag.',
  },
  '/kommer-snart': {
    title: 'Vårt Äventyr kommer snart — Flavor-Boss',
    description: 'Något stort är på väg. Vårt Äventyr — en interaktiv resa genom Flavor-Boss historia — kommer snart.',
  },
  '/faq': {
    title: 'Vanliga Frågor — Flavor-Boss Catering & Foodtruck',
    description: 'Svar på vanliga frågor om Flavor-Boss catering, foodtruck-bokning, allergier, priser och vad som ingår i våra paket.',
  },
  '/cateringpaket': {
    title: 'Cateringpaket — Flavor-Boss Malmö & Skåne',
    description: 'Skräddarsydda cateringpaket för bröllop, företagsevent & privata fester. Buffé, portioner eller grill — vi kommer till dig i hela Skåne.',
  },
  '/grill': {
    title: 'Grill — Flavor-Boss Malmö & Skåne',
    description: 'Live grillmaster med jamaican fusion — jerk chicken & Jerk Cauliflower direkt från grillen till din tallrik. Boka grillupplevelsen i Malmö & Skåne.',
  },
  '/foodtruck': {
    title: 'Foodtruck — Flavor-Boss Malmö & Skåne',
    description: 'Boka vår färgsprakande foodtruck för företagsevent, festival, bröllop eller invigning i Malmö & Skåne. Afro-karibisk smakupplevelse på plats.',
  },
  '/pop-up': {
    title: 'POP-UP — Flavor-Boss',
    description: 'Schema och var du hittar Flavor-Boss pop-ups.',
  },
  '/omFlavorboss': {
    title: 'Om Flavor-Boss',
    description: 'Om Flavor-Boss — Patricia Dianda "Flavor-Boss Trich" och den afro-karibiska resan från hemmakök i Malmö till prisbelönt streetfood.',
  },
  '/integritetspolicy': {
    title: 'Integritetspolicy — Flavor-Boss',
    description: 'Så hanterar Flavor-Boss AB dina personuppgifter när du skickar en förfrågan, bokar catering eller prenumererar på vårt nyhetsbrev.',
  },
  '/cookiepolicy': {
    title: 'Cookiepolicy — Flavor-Boss',
    description: 'Så använder flavorboss.se cookies och lagring i din webbläsare. Inga spårnings- eller reklamcookies.',
  },
};

// Routes found in App.tsx. Tolerates attributes spread over several lines.
export const parseRoutes = (appSource) => {
  const redirects = new Map(
    [...appSource.matchAll(/<Route\s+path\s*=\s*"([^"]+)"\s+element\s*=\s*\{\s*<Navigate\s+to\s*=\s*"([^"]+)"/g)].map((m) => [m[1], m[2]]),
  );
  const paths = [...appSource.matchAll(/<Route\s+path\s*=\s*"([^"]+)"/g)]
    .map((m) => m[1])
    .filter((p) => p !== '/' && p !== '*');
  return { paths, redirects };
};

import PolicyLayout, { type PolicySection } from '@/components/PolicyLayout';

const COOKIEPOLICY_SEO = {
  title: 'Cookiepolicy — Flavor-Boss',
  description: 'Så använder flavorboss.se cookies och lagring i din webbläsare. Inga spårnings- eller reklamcookies.',
};

const sections: PolicySection[] = [
  {
    headingSv: 'Kort version',
    headingEn: 'In short',
    paragraphsSv: [
      'Vi använder inga cookies för spårning, statistik eller reklam, och vi sätter inga egna cookies. Webbplatsen sparar bara ett fåtal uppgifter i din webbläsares lagring för att den ska fungera.',
    ],
    paragraphsEn: [
      'We do not use cookies for tracking, statistics or advertising, and we do not set any cookies of our own. The website only saves a few items in your browser storage so that it works properly.',
    ],
  },
  {
    headingSv: 'Det vi sparar i din webbläsare',
    headingEn: 'What we store in your browser',
    itemsSv: [
      'Din varukorg på menysidan (nyckel "flavorboss-catering-basket", localStorage). Den sparas så att varorna finns kvar om du laddar om sidan. Den töms när du skickar din förfrågan.',
      'Att du har stängt av musiken (nyckel "fb-music-muted", sessionStorage). Raderas när du stänger fliken.',
      'Att du redan har sett vår kampanjruta (nyckel "fb-campaign-popup-shown", sessionStorage). Raderas när du stänger fliken.',
    ],
    itemsEn: [
      'Your basket on the menu page (key "flavorboss-catering-basket", localStorage). It is saved so that the items are still there if you reload the page. It is emptied when you send your request.',
      'That you have muted the music (key "fb-music-muted", sessionStorage). Removed when you close the tab.',
      'That you have already seen our campaign pop-up (key "fb-campaign-popup-shown", sessionStorage). Removed when you close the tab.',
    ],
    closingSv: ['Dessa uppgifter behövs för att webbplatsen ska fungera som du förväntar dig. De lämnar aldrig din webbläsare och används inte för att följa dig.'],
    closingEn: ['This is needed for the website to work the way you expect. It never leaves your browser and is not used to follow you.'],
  },
  {
    headingSv: 'Tjänster från andra',
    headingEn: 'Services from others',
    paragraphsSv: [
      'På sidan Boka oss visas en Google Maps-karta. När kartan laddas kan Google få din IP-adress och sätta egna cookies enligt Googles regler. Våra typsnitt, bilder och videor levereras från vår egen webbplats. Länkar till andra webbplatser, till exempel sociala medier och nyhetsartiklar, styrs av respektive webbplats egna policyer.',
    ],
    paragraphsEn: [
      'The Book us page shows a Google Maps map. When the map loads, Google may receive your IP address and set its own cookies under Google\'s rules. Our fonts, images and videos are served from our own website. Links to other websites, such as social media and news articles, are governed by those sites\' own policies.',
    ],
  },
  {
    headingSv: 'Rensa uppgifterna',
    headingEn: 'Clearing the data',
    paragraphsSv: [
      'Du kan när som helst radera webbplatsens lagring i din webbläsares inställningar. Då töms bland annat din varukorg.',
    ],
    paragraphsEn: [
      'You can delete the website\'s storage at any time in your browser settings. This also empties your basket.',
    ],
  },
  {
    headingSv: 'Frågor',
    headingEn: 'Questions',
    paragraphsSv: ['Mejla info@flavorboss.se. Läs också vår integritetspolicy för hur vi hanterar uppgifter du skickar via formulär.'],
    paragraphsEn: ['Email info@flavorboss.se. Please also read our privacy policy for how we handle data you send through forms.'],
  },
];

const Cookiepolicy = () => (
  <PolicyLayout
    titleSv="Cookiepolicy"
    titleEn="Cookie Policy"
    seoTitle={COOKIEPOLICY_SEO.title}
    seoDescription={COOKIEPOLICY_SEO.description}
    canonical="https://flavorboss.se/cookiepolicy"
    updated="2026-12-18"
    sections={sections}
  />
);

export default Cookiepolicy;

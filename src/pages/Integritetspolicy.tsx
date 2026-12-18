import PolicyLayout, { type PolicySection } from '@/components/PolicyLayout';

const INTEGRITETSPOLICY_SEO = {
  title: 'Integritetspolicy — Flavor-Boss',
  description: 'Så hanterar Flavor-Boss AB dina personuppgifter när du skickar en förfrågan, bokar catering eller prenumererar på vårt nyhetsbrev.',
};

const sections: PolicySection[] = [
  {
    headingSv: 'Vem ansvarar för dina uppgifter?',
    headingEn: 'Who is responsible for your data?',
    paragraphsSv: [
      'Flavor-Boss AB, Hantverkaregatan 4, Arlöv, är personuppgiftsansvarig för de uppgifter du lämnar på den här webbplatsen. Du når oss på info@flavorboss.se eller +46 700 66 36 11.',
    ],
    paragraphsEn: [
      'Flavor-Boss AB, Hantverkaregatan 4, Arlöv, Sweden, is the controller of the personal data you give us on this website. You can reach us at info@flavorboss.se or +46 700 66 36 11.',
    ],
  },
  {
    headingSv: 'Vilka uppgifter samlar vi in, och varför?',
    headingEn: 'What data do we collect, and why?',
    paragraphsSv: ['Vi samlar bara in uppgifter som du själv skriver in i våra formulär.'],
    paragraphsEn: ['We only collect data that you type into our forms yourself.'],
    itemsSv: [
      'Offertförfrågan från menysidan (catering): namn, e-post, telefon, antal gäster, datum, typ av event, allergier och övrig information, samt de varor och mängder du valt. Vi använder det för att ta fram en offert och kontakta dig om ditt event.',
      'Bokningsförfrågan (Boka oss): namn, e-post, telefon, adress eller ort, datum, antal gäster, typ av event, specialkost, leveranssätt, valda menyer och tillägg samt ditt meddelande. Vi använder det för att besvara din förfrågan och planera ditt event.',
      'Nyhetsbrev: din e-postadress, vilken sida du prenumererade från och tidpunkten. Vi använder det för att skicka dig nyheter, erbjudanden och information om våra events.',
    ],
    itemsEn: [
      'Quote request from the menu page (catering): name, email, phone, number of guests, date, event type, allergies and other notes, plus the items and quantities you chose. We use it to prepare a quote and to contact you about your event.',
      'Booking request (Book us): name, email, phone, address or town, date, number of guests, event type, dietary needs, delivery method, selected menus and extras, and your message. We use it to answer your request and plan your event.',
      'Newsletter: your email address, which page you signed up from, and the time. We use it to send you news, offers and information about our events.',
    ],
  },
  {
    headingSv: 'Allergier och specialkost',
    headingEn: 'Allergies and dietary needs',
    paragraphsSv: [
      'Uppgifter om allergier eller specialkost kan röra din hälsa. Du väljer själv om du vill fylla i dem. Vi använder dem bara för att planera och laga maten till ditt event, och med ditt samtycke genom att du skickar in dem.',
    ],
    paragraphsEn: [
      'Information about allergies or dietary needs can concern your health. It is your choice whether to fill it in. We only use it to plan and prepare the food for your event, on the basis of your consent when you submit it.',
    ],
  },
  {
    headingSv: 'Rättslig grund',
    headingEn: 'Legal basis',
    itemsSv: [
      'Offert- och bokningsförfrågningar: åtgärder på din begäran innan ett avtal ingås, och därefter fullgörande av avtalet (artikel 6.1 b i dataskyddsförordningen).',
      'Nyhetsbrev: ditt samtycke (artikel 6.1 a). Du kan när som helst ta tillbaka det.',
      'Allergier och specialkost: ditt uttryckliga samtycke (artikel 9.2 a).',
      'Bokföring och andra rättsliga krav, när ett avtal har ingåtts: rättslig förpliktelse (artikel 6.1 c).',
    ],
    itemsEn: [
      'Quote and booking requests: steps taken at your request before entering into a contract, and then performance of the contract (GDPR Article 6(1)(b)).',
      'Newsletter: your consent (Article 6(1)(a)). You can withdraw it at any time.',
      'Allergies and dietary needs: your explicit consent (Article 9(2)(a)).',
      'Bookkeeping and other legal requirements once a contract exists: legal obligation (Article 6(1)(c)).',
    ],
  },
  {
    headingSv: 'Vem får se uppgifterna?',
    headingEn: 'Who can see the data?',
    paragraphsSv: [
      'Formulären skickas till en automationstjänst (n8n) som vi använder för att ta emot förfrågningar och vidarebefordra dem till oss. Tjänsten behandlar uppgifterna för vår räkning. Vi säljer inte dina uppgifter och använder dem inte för automatiserat beslutsfattande.',
    ],
    paragraphsEn: [
      'The forms are sent to an automation service (n8n) that we use to receive requests and pass them on to us. The service processes the data on our behalf. We do not sell your data and do not use it for automated decision-making.',
    ],
  },
  {
    headingSv: 'Hur länge sparar vi uppgifterna?',
    headingEn: 'How long do we keep the data?',
    paragraphsSv: [
      'Vi sparar uppgifterna så länge det behövs för att hantera din förfrågan och ditt event, och därefter så länge lagar om bland annat bokföring kräver det. Nyhetsbrevsadresser sparas tills du avregistrerar dig. Du kan be oss radera uppgifterna tidigare, se nedan.',
    ],
    paragraphsEn: [
      'We keep the data for as long as it is needed to handle your request and your event, and afterwards for as long as laws such as bookkeeping rules require. Newsletter addresses are kept until you unsubscribe. You can ask us to delete the data earlier, see below.',
    ],
  },
  {
    headingSv: 'Dina rättigheter',
    headingEn: 'Your rights',
    paragraphsSv: ['Du har rätt att:'],
    paragraphsEn: ['You have the right to:'],
    itemsSv: [
      'få veta vilka uppgifter vi har om dig och få en kopia,',
      'få felaktiga uppgifter rättade,',
      'be oss radera dina uppgifter eller begränsa användningen,',
      'invända mot behandling som bygger på berättigat intresse,',
      'få ut uppgifterna i ett vanligt format (dataportabilitet),',
      'ta tillbaka ett samtycke när som helst, utan att det påverkar det som hänt innan.',
    ],
    itemsEn: [
      'know what data we hold about you and receive a copy,',
      'have incorrect data corrected,',
      'ask us to delete your data or restrict its use,',
      'object to processing that is based on legitimate interest,',
      'receive your data in a common format (data portability),',
      'withdraw consent at any time, without affecting what happened before.',
    ],
  },
  {
    headingSv: 'Kontakt och klagomål',
    headingEn: 'Contact and complaints',
    paragraphsSv: [
      'Vill du använda dina rättigheter eller har du frågor, mejla info@flavorboss.se. Du kan också klaga hos Integritetsskyddsmyndigheten (IMY), imy.se, om du anser att vi hanterar dina uppgifter fel.',
    ],
    paragraphsEn: [
      'To use your rights or if you have questions, email info@flavorboss.se. You can also complain to the Swedish Authority for Privacy Protection (IMY), imy.se, if you think we handle your data incorrectly.',
    ],
  },
  {
    headingSv: 'Webbplatsen och cookies',
    headingEn: 'The website and cookies',
    paragraphsSv: ['Information om cookies och lagring i din webbläsare finns i vår cookiepolicy.'],
    paragraphsEn: ['Information about cookies and storage in your browser is in our cookie policy.'],
  },
];

const Integritetspolicy = () => (
  <PolicyLayout
    titleSv="Integritetspolicy"
    titleEn="Privacy Policy"
    seoTitle={INTEGRITETSPOLICY_SEO.title}
    seoDescription={INTEGRITETSPOLICY_SEO.description}
    canonical="https://flavorboss.se/integritetspolicy"
    updated="2026-12-18"
    sections={sections}
  />
);

export default Integritetspolicy;

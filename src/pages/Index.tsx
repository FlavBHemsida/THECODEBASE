import { useLanguage } from '@/contexts/LanguageContext';
import SEOHead from '@/components/SEOHead';
import AwardsStrip from '@/components/AwardsStrip';
import SectionDivider from '@/components/SectionDivider';
import CTABanner from '@/components/CTABanner';
import HeroSection from '@/components/home/HeroSection';
import AboutSection from '@/components/home/AboutSection';
import ServicesSection from '@/components/home/ServicesSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import StatsStrip from '@/components/home/StatsStrip';
import WhyUsSection from '@/components/home/WhyUsSection';
import InstagramFeed from '@/components/home/InstagramFeed';


// Module scope: a stable reference keeps SEOHead's effect from re-running every render.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FoodEstablishment',
  name: 'Flavor-Boss',
  url: 'https://flavorboss.se',
  telephone: '+46700663611',
  email: 'info@flavorboss.se',
  address: { '@type': 'PostalAddress', streetAddress: 'Hantverkaregatan 4', addressLocality: 'Arlöv', addressCountry: 'SE' },
  servesCuisine: ['Afro-Caribbean', 'Jamaican', 'West African'],
  priceRange: '$$',
  areaServed: ['Malmö', 'Skåne', 'Lund', 'Ystad', 'Båstad'],
  sameAs: ['https://instagram.com/flavorboss', 'https://facebook.com/flavorboss', 'https://tiktok.com/@flavorboss'],
};

const Index = () => {
  const { t } = useLanguage();

  return (
    <>
      <SEOHead
        title={t('Flavor-Boss — Afro-Karibisk Catering & Foodtruck Malmö', 'Flavor-Boss — Afro-Caribbean Catering & Food Truck Malmö')}
        description={t(
          'Sveriges prisbelönta afro-karibiska catering, foodtruck & event. Boka Patricia Dianda\'s Flavor-Boss för ditt nästa event i Malmö & Skåne.',
          'Sweden\'s award-winning Afro-Caribbean catering, food truck & events. Book Flavor-Boss for your next event in Malmö & Skåne.'
        )}
        canonical="https://flavorboss.se/"
        jsonLd={jsonLd}
      />

      <main id="main-content">
        <HeroSection />
        <AwardsStrip />
        <ServicesSection />
        <div className="w-full bg-gradient-to-r from-[#F07020] to-[#E8186D] py-1 md:py-2">
          <div className="text-center px-4">
            <span className="font-kurriCaps text-black text-lg md:text-2xl lg:text-3xl tracking-tight">
              {t('Afro-Karibisk streetfood när den är som bäst!', "Afro-Caribbean streetfood at its best!")}
            </span>
          </div>
        </div>
        <AboutSection />
        <StatsStrip />

        <SectionDivider dark />
        <WhyUsSection />
        <CTABanner />
        <TestimonialsSection />
        <InstagramFeed />
      </main>
    </>
  );
};

export default Index;

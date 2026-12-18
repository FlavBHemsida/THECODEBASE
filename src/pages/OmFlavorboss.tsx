import SEOHead from '@/components/SEOHead';
import AboutSection from '@/components/home/AboutSection';
import { useLanguage } from '@/contexts/LanguageContext';

const OmFlavorboss = () => {
  const { t } = useLanguage();

  return (
    <>
      <SEOHead
        title={t('Om Flavor-Boss', 'About Flavor-Boss')}
        description={t(
          'Om Flavor-Boss — Patricia Dianda "Flavor-Boss Trich" och den afro-karibiska resan från hemmakök i Malmö till prisbelönt streetfood.',
          'About Flavor-Boss — Patricia Dianda "Flavor-Boss Trich" and the Afro-Caribbean journey from a Malmö home kitchen to award-winning streetfood.'
        )}
        canonical="https://flavorboss.se/omFlavorboss"
      />

      {/*
        pt-[72px] clears the fixed navbar.
        The section is the only content, so it stretches (flex-1) to fill any
        leftover viewport height — otherwise tall windows show a dead page-
        background gap between the section and the footer.
      */}
      <main
        id="main-content"
        className="flex min-h-[100svh] flex-col pt-[72px] [&>section]:flex-1 [&>section]:grid [&>section]:content-center"
      >
        <h1 className="sr-only">{t('Om Flavor-Boss', 'About Flavor-Boss')}</h1>
        <AboutSection />
      </main>
    </>
  );
};

export default OmFlavorboss;

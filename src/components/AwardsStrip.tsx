import { useLanguage } from '@/contexts/LanguageContext';

const AwardsStrip = () => {
  const { t } = useLanguage();
  const awards = [
    t('Streetfood Mästare 2022', 'Streetfood Champion 2022'),
    t('Streetfood Mästare 2023', 'Streetfood Champion 2023'),
    t('Nordiska Mästare 2023', 'Nordic Champion 2023'),
    t('Streetfood Mästare 2024', 'Streetfood Champion 2024'),
    t('Streetfood Mästare 2025', 'Streetfood Champion 2025'),
    t('Top 10 Unga Entreprenörer i Sverige', 'Top 10 Young Entrepreneurs in Sweden'),
  ];
  const items = [...awards, ...awards];
  return (
    <div className="funky-gradient overflow-hidden py-5" role="group" aria-label={t('Utmärkelser', 'Awards')}>
      <div className="flex animate-scroll-awards whitespace-nowrap">
        {items.map((award, i) => (
          // The second copy only exists for the seamless scroll loop; hide it from assistive tech.
          <span key={i} aria-hidden={i >= awards.length ? true : undefined} className="text-primary-foreground font-display text-sm md:text-base uppercase tracking-wider mx-6 flex-shrink-0 font-bold">
            {award}
            <span className="mx-6 opacity-60">/</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default AwardsStrip;

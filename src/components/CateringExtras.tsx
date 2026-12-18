import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Send, Download } from 'lucide-react';

const festivalMenuBrochure = `${import.meta.env.BASE_URL}brochures/00_FlavBoss_MenySV_A5_2026_DIG.pdf`;

const CateringExtras = () => {
  const { t } = useLanguage();

  return (
    <section className="container-site py-16 md:py-24 space-y-16 md:space-y-20">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="font-display font-extrabold uppercase text-3xl md:text-5xl text-white drop-shadow">
          {t('Bygg din helhet', 'Build your full experience')}
        </h2>
        <p className="mt-3 text-white/85 text-sm md:text-base">
          {t(
            'Paket, upplevelser, dekoration, underhållning, personal och logistik — välj det som passar ert event.',
            'Packages, experiences, decoration, entertainment, staff and logistics — pick what fits your event.'
          )}
        </p>
      </div>

      <div className="flex flex-col items-center gap-4 pt-2">
        <Link
          to="/boka-oss"
          onClick={() => window.scrollTo({ top: 0, behavior: 'auto' })}
          className="inline-flex items-center gap-2 font-display font-extrabold uppercase tracking-wide text-white text-sm md:text-base px-8 py-4 rounded-full shadow-xl transition-transform duration-300 hover:scale-105"
          style={{
            backgroundImage: 'linear-gradient(135deg, #ff632b 0%, #E8186D 50%, #ff632b 100%)',
          }}
        >
          <Send className="w-4 h-4" />
          {t('Skicka offertförfrågan', 'Send quote request')}
        </Link>
        <a
          href={festivalMenuBrochure}
          download="Flavor-Boss-Festival-Meny.pdf"
          className="inline-flex items-center gap-2 font-display font-extrabold uppercase tracking-wide text-white text-sm md:text-base px-8 py-4 rounded-full shadow-xl transition-transform duration-300 hover:scale-105 border-2 border-white/60"
          style={{
            backgroundImage: 'linear-gradient(135deg, #2D6A4F 0%, #1a3c2a 100%)',
          }}
        >
          <Download className="w-4 h-4" />
          {t('Se Vår Festival Meny', 'Festival menu (PDF, Swedish)')}
        </a>
      </div>
    </section>
  );
};

export default CateringExtras;
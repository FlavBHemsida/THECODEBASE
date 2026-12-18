import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import SEOHead from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import { ChevronRight, MapPin } from 'lucide-react';
import pinkDividerPattern from '@/assets/pattern-06-pink.webp';

import FloatingIcons from '@/components/FloatingIcons';
import TrustQuotes from '@/components/TrustQuotes';

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] as const },
};

const Information = () => {
  const { t } = useLanguage();

  // Operating-area states for the "Var vi kör" card — rendered as a dotted list
  const operatingAreas = [
    'Malmö', 'Burlöv', 'Lund', 'Staffanstorp', 'Höllviken',
    'Ystad', 'Båstad', 'Österlen', 'Skåne', t('Köpenhamn', 'Copenhagen'),
  ];

  return (
    <>
      <SEOHead
        title={t('Praktisk Info — Flavor-Boss Catering Skåne', 'Practical Info — Flavor-Boss Catering Skåne')}
        description={t(
          'Vi kör i Malmö, Lund, Ystad, Båstad, Österlen & Köpenhamn. Läs om el-krav, allergier & bokningsinfo för Flavor-Boss.',
          'We operate in Malmö, Lund, Ystad, Båstad, Österlen & Copenhagen. Read about power requirements, allergies & booking info.'
        )}
        canonical="https://flavorboss.se/information"
      />
      <main id="main-content">
        {/* Hero */}
        <section className="relative min-h-[50vh] flex items-center justify-center pt-[72px] overflow-hidden" style={{ background: 'linear-gradient(135deg, hsl(45 95% 55%), hsl(22 95% 52%), hsl(332 90% 48%))' }}>
{/* Organic scattered dots pattern - asymmetrical */}
<div className="absolute inset-0 opacity-[0.12]" style={{
  backgroundImage: `
    radial-gradient(circle at 15% 25%, hsl(0 0% 100%) 2px, transparent 2px),
    radial-gradient(circle at 65% 12%, hsl(0 0% 100%) 1.5px, transparent 1.5px),
    radial-gradient(circle at 42% 68%, hsl(0 0% 100%) 2.5px, transparent 2.5px),
    radial-gradient(circle at 78% 45%, hsl(0 0% 100%) 1px, transparent 1px),
    radial-gradient(circle at 28% 82%, hsl(0 0% 100%) 2px, transparent 2px),
    radial-gradient(circle at 88% 78%, hsl(0 0% 100%) 1.5px, transparent 1.5px),
    radial-gradient(circle at 5% 55%, hsl(0 0% 100%) 1px, transparent 1px),
    radial-gradient(circle at 92% 30%, hsl(0 0% 100%) 2px, transparent 2px),
    radial-gradient(circle at 35% 15%, hsl(0 0% 100%) 1.5px, transparent 1.5px),
    radial-gradient(circle at 55% 92%, hsl(0 0% 100%) 1px, transparent 1px)
  `,
  backgroundSize: '100% 100%',
}} />

          <div className="absolute top-20 left-20 w-48 h-48 bg-secondary/20 rounded-full blur-3xl animate-blob" />
          <div className="absolute bottom-10 right-10 w-32 h-32 bg-accent/20 rounded-full blur-2xl animate-float-y" />

          <FloatingIcons opacity={0.5} shadow={0.1} />

          <div className="text-center px-4 relative z-10">
            <motion.h1
              initial={{ opacity: 0, y: 60, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.25, 1, 0.5, 1] }}
              className="text-4xl md:text-6xl font-display font-extrabold text-foreground uppercase mb-4"
            >
              {t('Praktisk Info', 'Practical Info')}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-subheading text-foreground"
            >
              {t('Flavor-Boss Catering & Foodtruck Malmö', 'Flavor-Boss Catering & Food Truck Malmö')}
            </motion.p>
          </div>
        </section>

        <div className="relative h-0 z-20" aria-hidden="true">
          <img
            src={pinkDividerPattern}
            alt=""
            className="absolute left-0 right-0 bottom-[-1px] h-10 md:h-14 w-full object-cover object-top pointer-events-none select-none"
          />
        </div>

        {/* Info Cards */}
        <section className="section-padding bg-surface-dark relative overflow-hidden pt-12 md:pt-16">
          {/* Dotted diamond pattern */}
          <div className="absolute inset-0 opacity-[0.05]" style={{
            backgroundImage: `
              radial-gradient(circle, hsl(var(--surface-dark-foreground)) 1.5px, transparent 1.5px),
              radial-gradient(circle, hsl(var(--surface-dark-foreground)) 1px, transparent 1px)
            `,
            backgroundSize: '36px 36px, 36px 36px',
            backgroundPosition: '0 0, 18px 18px',
          }} />

          <div className="absolute top-10 right-10 w-48 h-48 bg-primary/8 rounded-full blur-3xl animate-pulse-glow" />
          <div className="absolute bottom-20 left-20 w-40 h-40 bg-accent/8 rounded-full blur-3xl animate-blob" style={{ animationDelay: '3s' }} />

          {/* Floating gradient circles — each sphere contains all three brand colors and drifts around */}
          {[
            { size: 380, top: '-6%', left: '-8%', delay: '0s', duration: '16s' },
            { size: 300, top: '20%', left: '70%', delay: '2s', duration: '22s' },
            { size: 260, top: '60%', left: '8%', delay: '1s', duration: '18s' },
            { size: 340, top: '70%', left: '60%', delay: '3s', duration: '24s' },
            { size: 220, top: '35%', left: '38%', delay: '0.5s', duration: '20s' },
          ].map((orb, idx) => (
            <div
              key={idx}
              aria-hidden="true"
              className="absolute rounded-full pointer-events-none mix-blend-screen animate-orb-drift"
              style={{
                width: orb.size,
                height: orb.size,
                top: orb.top,
                left: orb.left,
                background:
                  'conic-gradient(from 140deg at 50% 50%, #f89b1a 0deg, #f86412 120deg, #e9106e 240deg, #f89b1a 360deg)',
                filter: 'blur(40px)',
                opacity: 0.55,
                animationDelay: orb.delay,
                animationDuration: orb.duration,
              }}
            />
          ))}

          <div className="container-site relative z-10">
            <motion.h2 {...fadeUp} className="text-3xl md:text-5xl font-display font-extrabold text-center mb-12 text-surface-dark-foreground">
              {t('Bra att veta', 'Good to Know')}
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { titleSv: 'Var vi kör', titleEn: 'Where we operate', isAreas: true, footerSv: 'Övriga Sverige & Danmark vid större arrangemang.', footerEn: 'Rest of Sweden & Denmark for larger events.', bg: 'bg-primary text-primary-foreground' },
                { titleSv: 'El & Utrustning', titleEn: 'Power & Equipment', descSv: '3-fas el 32 eller 16A. Gasol möjligt vid begränsat personantal.', descEn: '3-phase power 32 or 16A. Gas possible with limited guest count.', bg: 'bg-surface-green text-surface-green-foreground' },
                { titleSv: 'Allergier & Kost', titleEn: 'Allergies & Diet', descSv: 'Veganska & vegetariska alternativ. Vi hanterar de flesta allergener.', descEn: 'Vegan & vegetarian options. We handle most allergens.', bg: 'bg-accent text-accent-foreground' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40, rotate: -3, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: i * 0.15, ease: [0.25, 1, 0.5, 1] }}
                  whileHover={{ y: -6, rotate: 1, scale: 1.02 }}
                  className={`${item.bg} rounded-3xl p-8 shadow-lg transition-shadow hover:shadow-2xl`}
                >
                  <h3 className="font-display text-xl font-bold uppercase mb-3">{t(item.titleSv, item.titleEn)}</h3>
                  {item.isAreas ? (
                    <>
                      <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-sm opacity-95 mb-3">
                        {operatingAreas.map((area, idx) => (
                          <motion.li
                            key={area}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 + idx * 0.04, duration: 0.3 }}
                            className="flex items-center gap-2"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-current flex-shrink-0" />
                            <span>{area}</span>
                          </motion.li>
                        ))}
                      </ul>
                      <p className="text-xs opacity-80 italic">{t(item.footerSv!, item.footerEn!)}</p>
                    </>
                  ) : (
                    <p className="text-sm opacity-90">{t(item.descSv!, item.descEn!)}</p>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Practical details — moved from the "Komplett Eventpaket" page */}
            <motion.div
              {...fadeUp}
              className="mt-12 md:mt-16 max-w-3xl mx-auto bg-surface-dark-foreground/5 border border-surface-dark-foreground/15 rounded-3xl p-6 md:p-10 text-surface-dark-foreground shadow-xl"
            >
              <h3 className="font-display text-xl md:text-2xl font-extrabold uppercase mb-6 text-center">
                {t('Leverans, upphämtning & service', 'Delivery, pickup & service')}
              </h3>
              <ul className="space-y-4 text-sm md:text-base leading-relaxed">
                {[
                  {
                    sv: 'Maten levereras varm i engångsförpackningar, redo att avnjutas.',
                    en: 'Food is delivered warm in disposable packaging, ready to enjoy.',
                  },
                  {
                    sv: 'Full-service-beställningar inkluderar uppdukning och presentation.',
                    en: 'Full-service orders include setup and presentation.',
                  },
                  {
                    sv: 'Fri upphämtning är möjlig på Flavor-Boss Kitchen, Hantverkaregatan 4, Arlöv.',
                    en: 'Free pickup is available at Flavor-Boss Kitchen, Hantverkaregatan 4, Arlöv.',
                  },
                  {
                    sv: 'Cateringboxar kan lånas för värmehållning och returneras inom en vecka.',
                    en: 'Catering boxes can be borrowed for heat retention and returned within a week.',
                  },
                  {
                    sv: 'Engångstallrikar, träbestick och servetter finns som tillval.',
                    en: 'Disposable plates, wooden cutlery and napkins are available as an add-on.',
                  },
                  {
                    sv: 'Afro-karibiska dukar och lyktor ingår som standard i alla cateringbeställningar.',
                    en: 'Afro-Caribbean tablecloths and lanterns are included as standard with all catering orders.',
                  },
                ].map((bullet, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 mt-0.5 flex-shrink-0 text-primary" />
                    <span>{t(bullet.sv, bullet.en)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-6 border-t border-surface-dark-foreground/15 flex items-center gap-3 text-sm md:text-base">
                <MapPin className="w-5 h-5 flex-shrink-0 text-primary" />
                <span className="font-medium">
                  Flavor-Boss Kitchen — Hantverkaregatan 4, Arlöv
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Booking CTA */}
        <section className="py-16 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #ff612b, #ffae30)' }}>
          <div className="absolute inset-0 opacity-[0.08]">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="info-waves" x="0" y="0" width="80" height="20" patternUnits="userSpaceOnUse">
                  <path d="M0,10 Q20,0 40,10 Q60,20 80,10" fill="none" stroke="hsl(0 0% 100%)" strokeWidth="1.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#info-waves)" />
            </svg>
          </div>

          <div className="container-site text-center relative z-10">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary-foreground font-display text-3xl md:text-4xl font-extrabold uppercase mb-6"
            >
              {t('Redo att boka oss?', 'Ready to book us?')}
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              <Button variant="hero" size="lg" asChild className="shadow-[0_4px_20px_hsla(22,95%,30%,0.5)]">
                <Link to="/boka-oss">{t('Boka Oss', 'Book Us')}</Link>
              </Button>
            </motion.div>
          </div>
        </section>
              <TrustQuotes seed="information" count={2} variant="dark" headingSv="Vad våra kunder säger" headingEn="What Our Clients Say" />
      </main>
    </>
  );
};

export default Information;

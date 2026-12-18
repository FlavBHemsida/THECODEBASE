import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAdventurePath } from '@/lib/adventureLaunch';
import FloatingIcons from '@/components/FloatingIcons';
import aboutBg from '@/assets/about-bg.webp';
import aboutPortrait from '@/assets/about-portrait.webp';

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] as const },
};

const AboutSection = () => {
  const { t, lang } = useLanguage();
  const adventurePath = useAdventurePath();

  const firstHalfSv = [
    'Patricia Dianda “Flavor-Boss Trich”',
    'Från sitt hemmakök i Malmö till en av Sveriges mest prisbelönta streetfood-entreprenörer – med en tillväxt på över 800% de senaste åren.',
    'Sedan 2016 har hon byggt Flavor-Boss till ett afro-karibiskt smakimperium och en mobil mötesplats där mat, kultur och människor möts.',
    'Det som började med matlådor växte snabbt till backyard BBQs, foodtruck-events och catering över hela Sverige och internationellt.',
    'Flavor-Boss är mer än mat. Det är en rörelse.',
    'Med över 30 000 följare följer communityn resan i realtid – från Sveriges längsta festivalköer, priser och TV-framträdanden till dans, energi och minnesvärda upplevelser.',
    'Hon står inte bara bakom maten. Hon står för sin vision. Sin röst. Sin community.',
    '@flavorbosstrich',
  ];
  const firstHalfEn = [
    'Patricia Dianda “Flavor-Boss Trich”',
    'From her home kitchen in Malmö to one of Sweden’s most award-winning streetfood entrepreneurs – with growth of over 800% in recent years.',
    'Since 2016 she has built Flavor-Boss into an Afro-Caribbean flavor empire and a mobile meeting place where food, culture and people come together.',
    'What started as meal boxes quickly grew into backyard BBQs, food truck events and catering across all of Sweden and internationally.',
    'Flavor-Boss is more than food. It is a movement.',
    'With over 30,000 followers the community follows the journey in real time – from Sweden’s longest festival queues, awards and TV appearances to dance, energy and memorable experiences.',
    'She doesn’t just stand behind the food. She stands for her vision. Her voice. Her community.',
    '@flavorbosstrich',
  ];
  const firstHalf = lang === 'sv' ? firstHalfSv : firstHalfEn;

  return (
    <section className="section-padding relative overflow-hidden" style={{ backgroundImage: `url(${aboutBg})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
      {/* Subtle diagonal lines */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'repeating-linear-gradient(-45deg, transparent, transparent 30px, hsl(var(--foreground)) 30px, hsl(var(--foreground)) 31px)',
      }} />

      {/* Mobile-only dancing floating icons */}
      <FloatingIcons size="small" opacity={0.3} shadow={0.15} className="md:hidden absolute inset-0 pointer-events-none z-0" />

      <div className="container-site relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Portrait image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
            className="relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden border-4 border-white/20 shadow-2xl rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
              <img
                src={aboutPortrait}
                alt="Patricia Dianda — Flavor-Boss Trich"
                className="w-full h-auto object-cover aspect-[4/5]"
                loading="lazy"
              />
            </div>
            {/* Decorative leaf accents */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary rounded-full blur-2xl opacity-40 pointer-events-none" />
            <div className="absolute -top-6 -left-6 w-20 h-20 bg-accent rounded-full blur-2xl opacity-30 pointer-events-none" />
          </motion.div>

          {/* Text content */}
          <motion.div {...fadeUp}>
            <p className="text-subheading text-accent mb-3">{t('Afro-Karibisk Catering Malmö', 'Afro-Caribbean Catering Malmö')}</p>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold mb-5">
              {t('Om Flavor-Boss', 'About Flavor-Boss')}
            </h2>
            {firstHalf.map((p, i) => (
              <p key={`f-${i}`} className="text-body text-white font-semibold mb-4 text-base md:text-lg drop-shadow-lg">
                {p}
              </p>
            ))}


            <div>
              <Link to={adventurePath} className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all text-lg group">
                {t('Vårt Äventyr', 'Our Adventure')} <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

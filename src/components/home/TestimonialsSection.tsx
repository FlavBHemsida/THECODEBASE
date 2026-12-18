import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import FloatingIcons from '@/components/FloatingIcons';
import { pickReviews } from '@/data/reviews';

const TestimonialsSection = () => {
  const { t } = useLanguage();

  const picked = pickReviews('home-testimonials', 5);
  const testimonials = picked.map((r) => ({
    quoteSv: r.quoteSv,
    quoteEn: r.quoteEn,
    nameSv: r.title ? `${r.name} — ${r.title}` : r.name,
    nameEn: r.title ? `${r.name} — ${r.titleEn ?? r.title}` : r.name,
  }));

  return (
    <section className="section-padding bg-surface-dark relative overflow-hidden">
      {/* Accent blobs */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-blob" />
      <div className="absolute bottom-10 left-20 w-40 h-40 bg-accent/10 rounded-full blur-3xl animate-blob" style={{ animationDelay: '4s' }} />

      <FloatingIcons opacity={0.35} shadow={0.2} />

      <div className="container-site relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-5xl font-display font-extrabold text-surface-dark-foreground text-center mb-3"
        >
          {t('Vad våra kunder säger', 'What Our Clients Say')}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-subheading text-primary text-center mb-10 md:mb-14"
        >
          {t('Riktiga recensioner', 'Real Reviews')}
        </motion.p>

        {/* Big quote cards with pop-in animation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.slice(0, 3).map((item, i) => (
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, scale: 0.7, rotate: -3 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.15, duration: 0.6, type: 'spring', stiffness: 120 }}
              whileHover={{ scale: 1.03, rotate: 1 }}
              className="bg-surface-dark-foreground/5 border border-surface-dark-foreground/10 rounded-3xl p-8 md:p-10 relative group"
            >
              <span className="absolute -top-5 left-6 text-6xl text-primary font-display leading-none opacity-80 group-hover:opacity-100 transition-opacity">"</span>
              <p className="text-surface-dark-foreground/90 text-base md:text-lg font-body leading-relaxed mb-6 pt-4">
                {t(item.quoteSv, item.quoteEn)}
              </p>
              <footer className="text-surface-dark-foreground/60 text-xs uppercase tracking-wider font-display font-bold">
                {t(item.nameSv, item.nameEn)}
              </footer>
            </motion.blockquote>
          ))}
        </div>

        {/* Two featured big quotes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {testimonials.slice(3).map((item, i) => (
            <motion.blockquote
              key={i + 3}
              initial={{ opacity: 0, x: i === 0 ? -60 : 60, scale: 0.85 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.3 + i * 0.15, duration: 0.7, type: 'spring', stiffness: 100 }}
              whileHover={{ y: -6 }}
              className="bg-gradient-to-br from-primary/15 to-accent/10 border border-primary/20 rounded-3xl p-8 md:p-10 relative"
            >
              <span className="absolute -top-5 left-6 text-6xl text-accent font-display leading-none opacity-70">"</span>
              <p className="text-surface-dark-foreground text-lg md:text-xl font-body leading-relaxed mb-6 pt-4">
                {t(item.quoteSv, item.quoteEn)}
              </p>
              <footer className="text-primary text-xs uppercase tracking-wider font-display font-bold">
                {t(item.nameSv, item.nameEn)}
              </footer>
            </motion.blockquote>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-10"
        >
          <a
            href="https://www.google.com/maps/place/Flavor-Boss+Catering,+Foodtruck+och+Events/@55.6365031,13.0761538,18z/data=!4m8!3m7!1s0x4653a384d94f0b8f:0xb3fe10397dd7fec2!8m2!3d55.6361508!4d13.0766103!9m1!1b1!16s%2Fg%2F11khzpm589?entry=ttu&g_ep=EgoyMDI2MDQwOC4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-display font-bold text-sm md:text-base uppercase tracking-wider text-primary-foreground funky-gradient hover:opacity-90 hover:scale-105 transition-all duration-300 shadow-lg"
          >
            {t('Gör en recension', 'Leave a Review')} <span>&rarr;</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

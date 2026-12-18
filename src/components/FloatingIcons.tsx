import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import patternPalm from '@/assets/journey/pattern-palm.png';
import patternArrow from '@/assets/journey/pattern-arrow.png';
import patternZigzag from '@/assets/journey/pattern-zigzag.png';
import patternMask from '@/assets/journey/pattern-mask.webp';
import patternBurst from '@/assets/journey/pattern-burst.png';
import patternDancer from '@/assets/journey/pattern-dancer.webp';
import patternWave1 from '@/assets/journey/pattern-wave1.webp';
import patternWave2 from '@/assets/journey/pattern-wave2.png';
import patternNote from '@/assets/journey/pattern-note.webp';
import patternMusic from '@/assets/journey/pattern-music.webp';
import patternDancer2 from '@/assets/journey/pattern-dancer2.webp';
import patternDancer3 from '@/assets/journey/pattern-dancer3.png';
import patternPalm2 from '@/assets/journey/pattern-palm2.png';
import patternTribal from '@/assets/journey/pattern-tribal.png';
import patternZigzag2 from '@/assets/journey/pattern-zigzag2.png';
import patternPalm3 from '@/assets/journey/pattern-palm3.webp';
import patternPalm4 from '@/assets/journey/pattern-palm4.png';
import patternHut from '@/assets/journey/pattern-hut.webp';
import patternFace from '@/assets/journey/pattern-face.png';
import patternPalm5 from '@/assets/journey/pattern-palm5.png';
import patternSun from '@/assets/journey/pattern-sun.png';
import patternNotes2 from '@/assets/journey/pattern-notes2.png';
import patternDancer4 from '@/assets/journey/pattern-dancer4.png';

type Placement = [size: number, x: string, y: string];

const icons: { src: string; delay: number; large: Placement; small: Placement }[] = [
  { src: patternPalm, delay: 0, large: [110, '6%', '18%'], small: [70, '4%', '6%'] },
  { src: patternArrow, delay: 0.5, large: [75, '85%', '12%'], small: [50, '88%', '4%'] },
  { src: patternZigzag, delay: 1.2, large: [90, '14%', '72%'], small: [60, '8%', '78%'] },
  { src: patternMask, delay: 0.8, large: [100, '80%', '68%'], small: [65, '82%', '74%'] },
  { src: patternBurst, delay: 1.5, large: [85, '92%', '42%'], small: [55, '90%', '40%'] },
  { src: patternDancer, delay: 0.3, large: [120, '4%', '48%'], small: [75, '2%', '42%'] },
  { src: patternWave1, delay: 1, large: [115, '70%', '85%'], small: [70, '70%', '88%'] },
  { src: patternWave2, delay: 1.8, large: [90, '32%', '8%'], small: [55, '34%', '3%'] },
  { src: patternNote, delay: 0.6, large: [95, '58%', '20%'], small: [55, '60%', '12%'] },
  { src: patternMusic, delay: 1.3, large: [95, '40%', '82%'], small: [55, '38%', '84%'] },
  { src: patternDancer2, delay: 0.4, large: [125, '24%', '38%'], small: [75, '22%', '32%'] },
  { src: patternDancer3, delay: 1.1, large: [80, '66%', '55%'], small: [50, '66%', '52%'] },
  { src: patternPalm2, delay: 0.7, large: [100, '48%', '90%'], small: [60, '48%', '92%'] },
  { src: patternTribal, delay: 1.6, large: [90, '93%', '25%'], small: [55, '92%', '22%'] },
  { src: patternZigzag2, delay: 0.9, large: [85, '20%', '60%'], small: [50, '18%', '58%'] },
  { src: patternPalm3, delay: 1.4, large: [115, '76%', '35%'], small: [70, '76%', '32%'] },
  { src: patternPalm4, delay: 0.2, large: [90, '12%', '30%'], small: [55, '10%', '24%'] },
  { src: patternHut, delay: 1.7, large: [115, '60%', '6%'], small: [70, '58%', '2%'] },
  { src: patternFace, delay: 0.55, large: [80, '88%', '58%'], small: [50, '88%', '58%'] },
  { src: patternPalm5, delay: 1.05, large: [100, '36%', '62%'], small: [60, '34%', '62%'] },
  { src: patternSun, delay: 0.85, large: [105, '50%', '45%'], small: [65, '50%', '46%'] },
  { src: patternNotes2, delay: 1.35, large: [75, '82%', '88%'], small: [50, '82%', '90%'] },
  { src: patternDancer4, delay: 0.15, large: [120, '44%', '24%'], small: [75, '42%', '20%'] },
];

interface FloatingIconsProps {
  /** 'large' = hero sized icons, 'small' = compact set (mobile About section) */
  size?: 'large' | 'small';
  opacity?: number;
  /** Alpha of the drop shadow */
  shadow?: number;
  className?: string;
}

/**
 * Decorative dancing icons. Loops only while on screen (IntersectionObserver)
 * and not at all when the user prefers reduced motion.
 */
const FloatingIcons = ({ size = 'large', opacity = 0.35, shadow = 0.2, className = 'absolute inset-0 pointer-events-none' }: FloatingIconsProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '100px' });
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  const filter = `brightness(1.3) drop-shadow(0 2px 8px rgba(0,0,0,${shadow}))`;

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {icons.map((icon, i) => {
        const [px, x, y] = icon[size];
        const style = { left: x, top: y, width: px, height: px, objectFit: 'contain' as const, opacity, filter };
        if (reduce || !visible) {
          return (
            <img key={i} src={icon.src} alt="" loading="lazy" decoding="async" className="absolute pointer-events-none select-none" style={style} />
          );
        }
        return (
          <motion.img
            key={i}
            src={icon.src}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute pointer-events-none select-none"
            style={style}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity,
              scale: 1,
              y: [0, -18, 5, -12, 0],
              x: [0, 10, -8, 12, 0],
              rotate: [0, 20, -15, 25, -10, 0],
            }}
            transition={{
              opacity: { duration: 0.6, delay: icon.delay },
              scale: { duration: 0.6, delay: icon.delay },
              y: { duration: 4 + i * 0.3, repeat: Infinity, ease: 'easeInOut', delay: icon.delay },
              x: { duration: 5 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: icon.delay },
              rotate: { duration: 3.5 + i * 0.2, repeat: Infinity, ease: 'easeInOut', delay: icon.delay },
            }}
          />
        );
      })}
    </div>
  );
};

export default FloatingIcons;

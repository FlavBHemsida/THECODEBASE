import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import SEOHead from '@/components/SEOHead';

export interface PolicySection {
  headingSv: string;
  headingEn: string;
  /** Paragraphs; use `items` for a bullet list after them. */
  paragraphsSv?: string[];
  paragraphsEn?: string[];
  itemsSv?: string[];
  itemsEn?: string[];
  /** Paragraphs shown after the list. */
  closingSv?: string[];
  closingEn?: string[];
}

interface PolicyLayoutProps {
  titleSv: string;
  titleEn: string;
  seoTitle: string;
  seoDescription: string;
  canonical: string;
  updated: string;
  sections: PolicySection[];
  footer?: ReactNode;
}

const PolicyLayout = ({ titleSv, titleEn, seoTitle, seoDescription, canonical, updated, sections, footer }: PolicyLayoutProps) => {
  const { t } = useLanguage();
  const sv = t('sv', 'en') === 'sv';
  return (
    <>
      <SEOHead title={seoTitle} description={seoDescription} canonical={canonical} />
      <main id="main-content" className="bg-background pt-32 pb-20">
        <div className="container-site max-w-3xl">
          <h1 className="font-display text-3xl md:text-5xl font-extrabold uppercase text-foreground mb-3">
            {t(titleSv, titleEn)}
          </h1>
          <p className="text-sm text-foreground/70 mb-10">
            {t('Senast uppdaterad', 'Last updated')}: {updated}
          </p>
          {sections.map((s) => (
            <section key={s.headingEn} className="mb-8">
              <h2 className="font-display text-xl md:text-2xl font-bold uppercase text-foreground mb-3">
                {t(s.headingSv, s.headingEn)}
              </h2>
              {(sv ? s.paragraphsSv : s.paragraphsEn)?.map((p) => (
                <p key={p} className="text-foreground/90 leading-relaxed mb-3">{p}</p>
              ))}
              {(sv ? s.itemsSv : s.itemsEn) && (
                <ul className="list-disc pl-6 space-y-1 text-foreground/90 leading-relaxed">
                  {(sv ? s.itemsSv : s.itemsEn)!.map((i) => <li key={i}>{i}</li>)}
                </ul>
              )}
              {(sv ? s.closingSv : s.closingEn)?.map((p) => (
                <p key={p} className="text-foreground/90 leading-relaxed mt-3">{p}</p>
              ))}
            </section>
          ))}
          {footer}
          <p className="mt-10 text-sm">
            <Link to="/" className="underline text-primary hover:opacity-80">{t('Tillbaka till startsidan', 'Back to the home page')}</Link>
          </p>
        </div>
      </main>
    </>
  );
};

export default PolicyLayout;

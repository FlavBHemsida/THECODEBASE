import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import AdventureGate from '@/components/AdventureGate';
import { lockScroll } from '@/lib/scrollLock';
import { isJourneyPath, markSiteEntered } from '@/lib/siteGate';

const SiteEntryGate = () => {
  const [entered, setEntered] = useState(false);
  const { pathname } = useLocation();

  // /var-resa shows its own landing gate, so skip the site-wide one there.
  const skipGate = isJourneyPath(pathname);

  useEffect(() => {
    const release = entered || skipGate ? undefined : lockScroll();
    if (entered || skipGate) markSiteEntered();
    // Visiting /var-resa counts as having entered: "Hem" must not show the gate again.
    if (skipGate) setEntered(true);
    return () => release?.();
  }, [entered, skipGate]);

  return (
    <AnimatePresence>
      {!entered && !skipGate && (
        <AdventureGate key="site-gate" onEnter={() => setEntered(true)} zIndexClass="z-[9999]" />
      )}
    </AnimatePresence>
  );
};

export default SiteEntryGate;

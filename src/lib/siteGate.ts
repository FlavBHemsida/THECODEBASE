// Tracks whether the site entry gate has been passed (or skipped), so other
// overlays (e.g. CampaignPopup) can wait and never open hidden behind the gate.
let entered = false;
const listeners = new Set<() => void>();

export const isSiteEntered = () => entered;

export const markSiteEntered = () => {
  if (entered) return;
  entered = true;
  listeners.forEach((listener) => listener());
  listeners.clear();
};

/** Runs cb once when the gate is passed. Returns an unsubscribe function. */
export const onSiteEntered = (cb: () => void) => {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
};

/** Lowercase and strip trailing slashes so `/Var-Resa/` matches `/var-resa`. */
export const normalizePath = (pathname: string): string => {
  const p = pathname.toLowerCase().replace(/\/+$/, '');
  return p === '' ? '/' : p;
};

export const isJourneyPath = (pathname: string): boolean => normalizePath(pathname) === '/var-resa';

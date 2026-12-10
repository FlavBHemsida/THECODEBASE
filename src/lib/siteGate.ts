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

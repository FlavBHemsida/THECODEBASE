// Browsers can block storage entirely (Safari private mode, Chrome with cookies
// blocked, quota full). Then merely touching `localStorage`/`sessionStorage`
// throws, which would blank the whole page. These wrappers never throw: a read
// gives null and a write is silently skipped, so the site works, just without
// remembering things between visits.
type Kind = 'local' | 'session';

const store = (kind: Kind) => (kind === 'local' ? window.localStorage : window.sessionStorage);

export const safeGet = (kind: Kind, key: string): string | null => {
  try {
    return store(kind).getItem(key);
  } catch {
    return null;
  }
};

export const safeSet = (kind: Kind, key: string, value: string): void => {
  try {
    store(kind).setItem(key, value);
  } catch {
    /* storage blocked or full: ignore */
  }
};

// Counted body scroll lock shared by the navbar menu, popup and entry gate, so
// one overlay closing never unlocks the page while another is still open.
let locks = 0;

export const lockScroll = (): (() => void) => {
  if (typeof document === 'undefined') return () => {};
  locks += 1;
  document.body.style.overflow = 'hidden';
  let released = false;
  return () => {
    if (released) return;
    released = true;
    locks = Math.max(0, locks - 1);
    if (locks === 0) document.body.style.overflow = '';
  };
};

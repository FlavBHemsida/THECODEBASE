import { useEffect, useRef, type RefObject } from 'react';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Module-level registry so nested/overlapping modals cooperate:
// - inertCounts: how many open modals have marked an element inert. The
//   attribute is only removed when the last one releases it.
// - modalStack: open modals in opening order; only the top-most handles Escape.
const inertCounts = new Map<Element, number>();
const modalStack: symbol[] = [];

const acquireInert = (el: Element) => {
  const count = inertCounts.get(el);
  if (count !== undefined) {
    inertCounts.set(el, count + 1);
    return true;
  }
  if (el.hasAttribute('inert')) return false; // inert for a reason outside this hook: leave alone
  el.setAttribute('inert', '');
  inertCounts.set(el, 1);
  return true;
};

const releaseInert = (el: Element) => {
  const count = inertCounts.get(el);
  if (count === undefined) return;
  if (count <= 1) {
    inertCounts.delete(el);
    el.removeAttribute('inert');
  } else {
    inertCounts.set(el, count - 1);
  }
};

/**
 * Makes an overlay behave like a modal while `active`: moves focus into it,
 * traps Tab, optionally closes on Escape (top-most modal only), marks
 * everything outside it inert (ref-counted across modals), and restores focus
 * to the previously focused element afterwards.
 */
export const useModalFocus = (
  active: boolean,
  containerRef: RefObject<HTMLElement>,
  onEscape?: () => void,
) => {
  const onEscapeRef = useRef(onEscape);
  onEscapeRef.current = onEscape;

  useEffect(() => {
    const container = containerRef.current;
    if (!active || !container) return;

    const id = Symbol('modal');
    modalStack.push(id);
    const previouslyFocused = document.activeElement as HTMLElement | null;

    // Inert every sibling on the path from the container up to <body>.
    const inerted: Element[] = [];
    let node: HTMLElement | null = container;
    while (node && node !== document.body) {
      const parent: HTMLElement | null = node.parentElement;
      if (!parent) break;
      Array.from(parent.children).forEach((sibling) => {
        if (sibling === node) return;
        if (['SCRIPT', 'STYLE'].includes(sibling.tagName)) return;
        if (acquireInert(sibling)) inerted.push(sibling);
      });
      node = parent;
    }

    // getClientRects (not offsetParent): position:fixed elements have a null
    // offsetParent but are still visible and focusable.
    const focusables = () =>
      Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.getClientRects().length > 0 || el === document.activeElement,
      );

    if (!container.hasAttribute('tabindex')) container.setAttribute('tabindex', '-1');
    (focusables()[0] ?? container).focus({ preventScroll: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if (modalStack[modalStack.length - 1] !== id) return;
      if (e.key === 'Escape' && onEscapeRef.current) {
        e.stopPropagation();
        e.stopImmediatePropagation();
        onEscapeRef.current();
        return;
      }
      if (e.key !== 'Tab') return;
      const items = focusables();
      if (items.length === 0) {
        e.preventDefault();
        container.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;
      if (e.shiftKey && (current === first || !container.contains(current))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (current === last || !container.contains(current))) {
        e.preventDefault();
        first.focus();
      }
    };
    // Capture phase so the top-most modal sees Escape before page-level handlers.
    document.addEventListener('keydown', onKeyDown, true);

    return () => {
      document.removeEventListener('keydown', onKeyDown, true);
      const at = modalStack.indexOf(id);
      if (at >= 0) modalStack.splice(at, 1);
      inerted.forEach(releaseInert);
      if (previouslyFocused && document.contains(previouslyFocused)) previouslyFocused.focus({ preventScroll: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);
};

import { useCallback, useEffect, useRef, useState } from 'react';
import { safeGet, safeSet } from '@/lib/safeStorage';
import { postJson } from '@/lib/postJson';

const STORAGE_KEY = 'flavorboss-catering-basket';

// No real order needs more than this of one item. It also stops edited or
// corrupted storage from producing absurd quantities and totals.
export const MAX_QTY = 999;

export type QtyLimits = Record<string, number>;

// Floors, then clamps to 0..min(MAX_QTY, per-item max). Non-numbers become 0.
export const clampQty = (value: unknown, max?: number) => {
  const n = Math.floor(Number(value));
  if (!Number.isFinite(n)) return 0;
  const cap = max != null && max >= 0 ? Math.min(MAX_QTY, max) : MAX_QTY;
  return Math.min(cap, Math.max(0, n));
};

const GRILL_ID = 'grill_experience_base';
const GRILL_FLAT_FEE = 6000;
const GRILL_PER_PERSON_FROM = 40;

export const MIN_ORDER_VALUE = 4500;

// Price of one basket line. Grill Experience: 1-39 guests is a flat 6,000 kr
// (the price never falls as the group grows), 40+ is the per-person rate
// (see the item description in cateringItems.json).
export const getLineTotal = (id: string, qty: number, unitCost: number) => {
  if (id === GRILL_ID && qty >= 1 && qty < GRILL_PER_PERSON_FROM) return GRILL_FLAT_FEE;
  return unitCost * qty;
};

// Send-time re-check: basket must be non-empty and reach the minimum order.
export const isOfferValid = (entryCount: number, orderTotal: number) =>
  entryCount > 0 && orderTotal >= MIN_ORDER_VALUE;

// Empties the saved basket directly. Used after a successful send when the
// page (and so the hook's own save effect) may already be gone.
export const clearStoredBasket = () => {
  if (typeof window === 'undefined') return;
  safeSet('local', STORAGE_KEY, JSON.stringify({}));
  // The 'storage' event only fires in OTHER tabs, so tell hooks mounted in this
  // one to re-read (a remounted page would otherwise show the old basket).
  // Hooks only read on this event; they never dispatch it, so no loop.
  window.dispatchEvent(new Event('storage'));
};

const readStoredBasket = (limits: QtyLimits): Record<string, number> => {
  if (typeof window === 'undefined') return {};

  try {
    const raw = safeGet('local', STORAGE_KEY);
    if (!raw) return {};

    const parsed = JSON.parse(raw) as Record<string, unknown>;
    return Object.fromEntries(
      Object.entries(parsed)
        .map(([key, value]) => [key, clampQty(value, limits[key])] as const)
        .filter(([, value]) => value > 0),
    );
  } catch {
    return {};
  }
};

// `limits` maps item id to its own max quantity. It is the single place those
// caps are enforced: setQty, inc and stored data all go through clampQty.
export const useCateringBasket = (limits: QtyLimits = {}) => {
  const limitsRef = useRef(limits);
  limitsRef.current = limits;
  const [quantities, setQuantities] = useState<Record<string, number>>(() => readStoredBasket(limits));

  useEffect(() => {
    if (typeof window === 'undefined') return;
    safeSet('local', STORAGE_KEY, JSON.stringify(quantities));
  }, [quantities]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const syncFromStorage = () => setQuantities(readStoredBasket(limitsRef.current));

    window.addEventListener('storage', syncFromStorage);

    return () => {
      window.removeEventListener('storage', syncFromStorage);
    };
  }, []);

  const setQty = useCallback((id: string, value: number) => {
    // NaN / empty input means "no change", never "remove the row".
    if (typeof value !== 'number' || Number.isNaN(value)) return;
    setQuantities((current) => {
      const nextValue = clampQty(value, limitsRef.current[id]);
      if (nextValue === 0) {
        const { [id]: _removed, ...rest } = current;
        return rest;
      }

      return { ...current, [id]: nextValue };
    });
  }, []);

  const inc = useCallback((id: string) => {
    setQuantities((current) => ({ ...current, [id]: clampQty((current[id] || 0) + 1, limitsRef.current[id]) }));
  }, []);

  const dec = useCallback((id: string) => {
    setQuantities((current) => {
      const nextValue = Math.max(0, (current[id] || 0) - 1);
      if (nextValue === 0) {
        const { [id]: _removed, ...rest } = current;
        return rest;
      }

      return { ...current, [id]: nextValue };
    });
  }, []);

  const clear = useCallback(() => setQuantities({}), []);

  return {
    quantities,
    setQty,
    inc,
    dec,
    clear,
  };
};

export type OfferForm = {
  name: string; email: string; phone: string; guests: string; date: string;
  eventType: string; allergies: string; notes: string;
};

export const EMPTY_OFFER_FORM: OfferForm = {
  name: '', email: '', phone: '', guests: '', date: '', eventType: '', allergies: '', notes: '',
};

export type OfferEntry = { id: string; title: string; qty: number; cost: number; lineTotal: number };

// One id per send-attempt series: a retry after a timeout reuses it so the
// receiving workflow can tell it is the same request.
export const newRequestId = (): string => {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  } catch { /* fall through */ }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
};

export const MAX_GUESTS = 10000;

// Trims every string field (whitespace-only becomes '').
export const trimFields = <T extends Record<string, unknown>>(obj: T): T =>
  Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v]),
  ) as T;

// Whole number 1..max (rejects blanks, NaN, Infinity, decimals).
export const isValidGuestCount = (value: string, max = MAX_GUESTS) => {
  const trimmed = value.trim();
  if (trimmed === '') return false;
  if (!/^\d+$/.test(trimmed)) return false; // rejects 1e3, 2.0, 1.5, +5, -1
  const n = Number(trimmed);
  return n >= 1 && n <= max;
};

// Required fields must not be whitespace-only; guests must be a sane count.
export const isOfferFormValid = (form: OfferForm) => {
  const f = trimFields(form);
  return !!(f.name && f.email && f.date && f.eventType) && isValidGuestCount(f.guests);
};

export const OFFER_WEBHOOK_URL = 'https://flavorboss.app.n8n.cloud/webhook/MenyCatering';

// Sends the basket as an offer request. Returns 'invalid' (nothing sent) when
// the basket is empty or under the minimum, 'sent' once the server accepted it
// (the saved basket is emptied right here, so it also works after the page was
// left mid-request). Throws when the send fails; the basket is kept for a retry.
export const submitOffer = async (
  form: OfferForm,
  entries: OfferEntry[],
  orderTotal: number,
  send: (url: string, payload: unknown) => Promise<unknown> = postJson,
  requestId: string = newRequestId(),
): Promise<'invalid' | 'sent'> => {
  if (!isOfferValid(entries.length, orderTotal)) return 'invalid';
  const payload = {
    ...trimFields(form),
    request_id: requestId,
    items: entries.map(it => ({
      item_name: it.id,
      title: it.title,
      quantity: it.qty,
      unit_price: it.cost,
      line_total: it.lineTotal,
    })),
    order_total: orderTotal,
    submitted_at: new Date().toISOString(),
  };
  await send(OFFER_WEBHOOK_URL, payload);
  clearStoredBasket();
  return 'sent';
};

// Quantity-box typing rules. Returns null when the keystroke is rejected (not
// digits). Otherwise `commit` is the quantity to store now (or null for "no
// change": empty and "0" while typing never touch the basket) and `draft` is
// the text to keep in the box (null = show the stored quantity).
export const parseQtyTyping = (
  value: string,
  cap: number,
): { commit: number | null; draft: string | null } | null => {
  if (!/^\d*$/.test(value)) return null;
  const n = parseInt(value, 10);
  if (value !== '' && n >= 1) return { commit: n, draft: n > cap ? null : value };
  return { commit: null, draft: value };
};

// On blur / Enter: commit a non-empty draft (0 removes the row), else nothing.
export const qtyOnBlur = (draft: string | null): number | null =>
  draft !== null && draft !== '' ? parseInt(draft, 10) : null;

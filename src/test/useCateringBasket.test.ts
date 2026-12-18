import { beforeEach, describe, expect, it } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import {
  MAX_QTY, MIN_ORDER_VALUE, clampQty, clearStoredBasket, getLineTotal, isOfferValid, parseQtyTyping, qtyOnBlur,
  submitOffer, EMPTY_OFFER_FORM, useCateringBasket, newRequestId, isOfferFormValid, isValidGuestCount,
} from '@/hooks/useCateringBasket';
import { vi } from 'vitest';
import { localDateString } from '@/lib/localDate';

const KEY = 'flavorboss-catering-basket';

describe('useCateringBasket', () => {
  beforeEach(() => window.localStorage.clear());

  it('starts empty when nothing is saved', () => {
    const { result } = renderHook(() => useCateringBasket());
    expect(result.current.quantities).toEqual({});
  });

  it('does not crash on broken saved data', () => {
    window.localStorage.setItem(KEY, '{not json');
    const { result } = renderHook(() => useCateringBasket());
    expect(result.current.quantities).toEqual({});
  });

  it('cleans saved quantities: drops zero, negative and non-numbers, rounds down', () => {
    window.localStorage.setItem(KEY, JSON.stringify({ a: 2.7, b: 0, c: -3, d: 'x', e: 1 }));
    const { result } = renderHook(() => useCateringBasket());
    expect(result.current.quantities).toEqual({ a: 2, e: 1 });
  });

  it('caps absurd quantities from edited storage and from setQty/inc', () => {
    window.localStorage.setItem(KEY, JSON.stringify({ a: 1e9, b: 'Infinity', c: 5 }));
    const { result } = renderHook(() => useCateringBasket());
    expect(result.current.quantities).toEqual({ a: MAX_QTY, c: 5 });
    act(() => result.current.setQty('x', 1e12));
    expect(result.current.quantities.x).toBe(MAX_QTY);
    act(() => result.current.inc('x'));
    expect(result.current.quantities.x).toBe(MAX_QTY);
  });

  it('inc, dec and setQty change quantities, and removing the last one deletes the id', () => {
    const { result } = renderHook(() => useCateringBasket());
    act(() => result.current.inc('a'));
    act(() => result.current.inc('a'));
    expect(result.current.quantities).toEqual({ a: 2 });
    act(() => result.current.dec('a'));
    expect(result.current.quantities).toEqual({ a: 1 });
    act(() => result.current.dec('a'));
    expect(result.current.quantities).toEqual({});
    act(() => result.current.setQty('b', 5));
    expect(result.current.quantities).toEqual({ b: 5 });
    act(() => result.current.setQty('b', 0));
    expect(result.current.quantities).toEqual({});
  });

  it('saves to localStorage and clear() empties it', () => {
    const { result } = renderHook(() => useCateringBasket());
    act(() => result.current.inc('a'));
    expect(JSON.parse(window.localStorage.getItem(KEY) as string)).toEqual({ a: 1 });
    act(() => result.current.clear());
    expect(JSON.parse(window.localStorage.getItem(KEY) as string)).toEqual({});
  });

  it('enforces a per-item max in setQty, inc and stored data', () => {
    window.localStorage.setItem(KEY, JSON.stringify({ dj: 5, a: 3 }));
    const { result } = renderHook(() => useCateringBasket({ dj: 1 }));
    expect(result.current.quantities).toEqual({ dj: 1, a: 3 });
    act(() => result.current.setQty('dj', 50));
    expect(result.current.quantities.dj).toBe(1);
    act(() => result.current.inc('dj'));
    expect(result.current.quantities.dj).toBe(1);
    act(() => result.current.inc('a'));
    expect(result.current.quantities.a).toBe(4);
  });

  it('ignores NaN so an empty number box never deletes a row', () => {
    const { result } = renderHook(() => useCateringBasket());
    act(() => result.current.setQty('a', 4));
    act(() => result.current.setQty('a', parseInt('', 10)));
    expect(result.current.quantities).toEqual({ a: 4 });
    act(() => result.current.setQty('a', 0));
    expect(result.current.quantities).toEqual({});
  });
});

describe('clampQty', () => {
  it('floors, clamps to 0..MAX_QTY and respects a per-item max', () => {
    expect(clampQty(2.9)).toBe(2);
    expect(clampQty(-1)).toBe(0);
    expect(clampQty('abc')).toBe(0);
    expect(clampQty(5000)).toBe(MAX_QTY);
    expect(clampQty(5, 1)).toBe(1);
    expect(clampQty(5000, 5000)).toBe(MAX_QTY);
  });
});

describe('getLineTotal', () => {
  it('multiplies unit cost by quantity for normal items', () => {
    expect(getLineTotal('flavorbox', 3, 200)).toBe(600);
  });
  it('charges Grill Experience a flat 6000 for 13-39 guests, per person otherwise', () => {
    expect(getLineTotal('grill_experience_base', 13, 150)).toBe(6000);
    expect(getLineTotal('grill_experience_base', 39, 150)).toBe(6000);
    expect(getLineTotal('grill_experience_base', 40, 150)).toBe(6000);
    expect(getLineTotal('grill_experience_base', 50, 150)).toBe(7500);
  });
});

describe('localDateString', () => {
  it('uses local calendar fields, not UTC', () => {
    expect(localDateString(new Date(2026, 0, 5, 0, 30))).toBe('2026-01-05');
    expect(localDateString(new Date(2026, 11, 31, 23, 59))).toBe('2026-12-31');
  });
});

describe('Grill Experience pricing', () => {
  it('is a flat 6000 for 1-39 guests and never falls as the group grows', () => {
    expect(getLineTotal('grill_experience_base', 1, 150)).toBe(6000);
    expect(getLineTotal('grill_experience_base', 12, 150)).toBe(6000);
    expect(getLineTotal('grill_experience_base', 39, 150)).toBe(6000);
    expect(getLineTotal('grill_experience_base', 40, 150)).toBe(6000);
    expect(getLineTotal('grill_experience_base', 41, 150)).toBe(6150);
    expect(getLineTotal('grill_experience_base', 0, 150)).toBe(0);
    let prev = 0;
    for (let q = 1; q <= 80; q++) {
      const total = getLineTotal('grill_experience_base', q, 150);
      expect(total).toBeGreaterThanOrEqual(prev);
      prev = total;
    }
  });
});

describe('isOfferValid', () => {
  it('rejects an empty basket and one under the minimum', () => {
    expect(isOfferValid(0, 99999)).toBe(false);
    expect(isOfferValid(2, MIN_ORDER_VALUE - 1)).toBe(false);
    expect(isOfferValid(1, MIN_ORDER_VALUE)).toBe(true);
  });
});

describe('submitOffer', () => {
  beforeEach(() => window.localStorage.clear());
  const entries = [{ id: 'a', title: 'A', qty: 3, cost: 2000, lineTotal: 6000 }];

  it('rechecks the minimum and the empty basket without sending', async () => {
    const send = vi.fn();
    expect(await submitOffer(EMPTY_OFFER_FORM, [], 0, send)).toBe('invalid');
    expect(await submitOffer(EMPTY_OFFER_FORM, entries, 100, send)).toBe('invalid');
    expect(send).not.toHaveBeenCalled();
  });

  it('sends the payload keys n8n expects and empties the saved basket', async () => {
    window.localStorage.setItem(KEY, JSON.stringify({ a: 3 }));
    const send = vi.fn().mockResolvedValue({});
    expect(await submitOffer(EMPTY_OFFER_FORM, entries, 6000, send)).toBe('sent');
    const payload = send.mock.calls[0][1] as Record<string, unknown>;
    expect(payload.items).toEqual([{ item_name: 'a', title: 'A', quantity: 3, unit_price: 2000, line_total: 6000 }]);
    expect(payload.order_total).toBe(6000);
    expect(window.localStorage.getItem(KEY)).toBe('{}');
  });

  it('keeps the saved basket when the send fails', async () => {
    window.localStorage.setItem(KEY, JSON.stringify({ a: 3 }));
    const send = vi.fn().mockRejectedValue(new Error('down'));
    await expect(submitOffer(EMPTY_OFFER_FORM, entries, 6000, send)).rejects.toThrow('down');
    expect(window.localStorage.getItem(KEY)).toBe(JSON.stringify({ a: 3 }));
  });

  it('still empties the saved basket when the page was unmounted before the reply', async () => {
    window.localStorage.setItem(KEY, JSON.stringify({ a: 3 }));
    const { unmount } = renderHook(() => useCateringBasket());
    let resolve!: (v: unknown) => void;
    const send = vi.fn(() => new Promise(r => { resolve = r; }));
    const pending = submitOffer(EMPTY_OFFER_FORM, entries, 6000, send);
    unmount();
    resolve({});
    await pending;
    expect(window.localStorage.getItem(KEY)).toBe('{}');
  });

  it('clearStoredBasket writes an empty basket', () => {
    window.localStorage.setItem(KEY, JSON.stringify({ a: 1 }));
    clearStoredBasket();
    expect(window.localStorage.getItem(KEY)).toBe('{}');
  });
});

describe('quantity box typing rules', () => {
  it('rejects non-digits', () => {
    expect(parseQtyTyping('1e', 999)).toBeNull();
    expect(parseQtyTyping('-1', 999)).toBeNull();
  });
  it('empty and 0 never change the basket', () => {
    expect(parseQtyTyping('', 999)).toEqual({ commit: null, draft: '' });
    expect(parseQtyTyping('0', 999)).toEqual({ commit: null, draft: '0' });
  });
  it('commits 1+ and drops the draft when over the cap', () => {
    expect(parseQtyTyping('12', 999)).toEqual({ commit: 12, draft: '12' });
    expect(parseQtyTyping('5000', 999)).toEqual({ commit: 5000, draft: null });
  });
  it('on blur commits a filled draft (0 removes), ignores empty', () => {
    expect(qtyOnBlur('0')).toBe(0);
    expect(qtyOnBlur('7')).toBe(7);
    expect(qtyOnBlur('')).toBeNull();
    expect(qtyOnBlur(null)).toBeNull();
  });
});

describe('request_id, trimming and validation', () => {
  const entries = [{ id: 'a', title: 'A', qty: 1, cost: 5000, lineTotal: 5000 }];
  const form = { ...EMPTY_OFFER_FORM, name: '  Anna ', email: ' a@b.se ', guests: '20', date: '2030-01-01', eventType: 'privat', notes: ' hi ' };

  it('reuses the same request_id across a retry and keeps payload keys', async () => {
    const id = newRequestId();
    const payloads: Record<string, unknown>[] = [];
    const failing = vi.fn(async (_u: string, p: unknown) => { payloads.push(p as Record<string, unknown>); throw new Error('timeout'); });
    await expect(submitOffer(form, entries, 5000, failing, id)).rejects.toThrow();
    const ok = vi.fn(async (_u: string, p: unknown) => { payloads.push(p as Record<string, unknown>); });
    await expect(submitOffer(form, entries, 5000, ok, id)).resolves.toBe('sent');
    expect(payloads[0].request_id).toBe(id);
    expect(payloads[1].request_id).toBe(id);
    expect(Object.keys(payloads[1]).sort()).toEqual(
      [...Object.keys(EMPTY_OFFER_FORM), 'items', 'order_total', 'submitted_at', 'request_id'].sort(),
    );
    expect(payloads[1].name).toBe('Anna');
    expect(payloads[1].notes).toBe('hi');
  });

  it('generates distinct ids', () => {
    expect(newRequestId()).not.toBe(newRequestId());
  });

  it('validates required fields and guest counts', () => {
    expect(isOfferFormValid(form)).toBe(true);
    expect(isOfferFormValid({ ...form, name: '   ' })).toBe(false);
    expect(isOfferFormValid({ ...form, guests: '10001' })).toBe(false);
    expect(isOfferFormValid({ ...form, guests: 'Infinity' })).toBe(false);
    expect(isOfferFormValid({ ...form, guests: '1e999' })).toBe(false);
    expect(isOfferFormValid({ ...form, guests: '0' })).toBe(false);
    expect(isValidGuestCount('10000')).toBe(true);
  });

  it('clearStoredBasket notifies mounted hooks without looping', () => {
    window.localStorage.setItem(KEY, JSON.stringify({ a: 2 }));
    const { result } = renderHook(() => useCateringBasket());
    expect(result.current.quantities).toEqual({ a: 2 });
    const spy = vi.fn();
    window.addEventListener('storage', spy);
    act(() => clearStoredBasket());
    window.removeEventListener('storage', spy);
    expect(result.current.quantities).toEqual({});
    expect(spy).toHaveBeenCalledTimes(1);
  });
});

describe('isValidGuestCount digits only', () => {
  it.each(['1e3', '2.0', '1.5', '+5', '-1', '0', '', ' ', '10001', '0x10'])('rejects %j', (v) => {
    expect(isValidGuestCount(v)).toBe(false);
  });
  it.each(['1', '30', ' 12 ', '10000'])('accepts %j', (v) => {
    expect(isValidGuestCount(v)).toBe(true);
  });
});

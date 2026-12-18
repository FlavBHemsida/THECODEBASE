import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { safeGet, safeSet } from '@/lib/safeStorage';
import { useCateringBasket } from '@/hooks/useCateringBasket';

// Simulates Safari private mode / Chrome with cookies blocked: merely touching
// the storage object throws a SecurityError.
const blockStorage = () => {
  for (const key of ['localStorage', 'sessionStorage'] as const) {
    vi.spyOn(window, key, 'get').mockImplementation(() => {
      throw new DOMException('The operation is insecure.', 'SecurityError');
    });
  }
};

describe('safeStorage', () => {
  afterEach(() => vi.restoreAllMocks());

  it('reads and writes normally when storage works', () => {
    safeSet('session', 'k', 'v');
    expect(safeGet('session', 'k')).toBe('v');
    safeSet('local', 'k2', 'v2');
    expect(safeGet('local', 'k2')).toBe('v2');
  });

  it('never throws when storage is blocked: reads give null, writes are skipped', () => {
    blockStorage();
    expect(() => safeSet('local', 'k', 'v')).not.toThrow();
    expect(() => safeSet('session', 'k', 'v')).not.toThrow();
    expect(safeGet('local', 'k')).toBeNull();
    expect(safeGet('session', 'k')).toBeNull();
  });

  it('the catering basket still works (in memory) when storage is blocked', () => {
    blockStorage();
    const { result } = renderHook(() => useCateringBasket());
    expect(result.current.quantities).toEqual({});
  });
});

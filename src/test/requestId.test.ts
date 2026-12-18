import { describe, expect, it } from 'vitest';
import { requestIdFor } from '@/lib/requestId';

describe('requestIdFor', () => {
  let n = 0;
  const make = () => `id-${++n}`;

  it('creates an id the first time', () => {
    expect(requestIdFor(null, 'a', make).id).toMatch(/^id-/);
  });

  it('keeps the same id for a retry with identical content', () => {
    const first = requestIdFor(null, 'same', make);
    expect(requestIdFor(first, 'same', make)).toBe(first);
  });

  it('makes a new id when the content changed, so a correction is not dropped as a duplicate', () => {
    const first = requestIdFor(null, 'old content', make);
    const second = requestIdFor(first, 'corrected content', make);
    expect(second.id).not.toBe(first.id);
    expect(second.fingerprint).toBe('corrected content');
  });
});

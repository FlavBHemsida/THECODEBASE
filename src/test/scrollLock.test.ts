import { describe, it, expect } from 'vitest';
import { lockScroll } from '@/lib/scrollLock';

describe('scrollLock', () => {
  it('stays locked until every lock is released', () => {
    const a = lockScroll();
    const b = lockScroll();
    expect(document.body.style.overflow).toBe('hidden');
    a();
    expect(document.body.style.overflow).toBe('hidden');
    b();
    expect(document.body.style.overflow).toBe('');
  });

  it('release is idempotent', () => {
    const a = lockScroll();
    const b = lockScroll();
    a();
    a();
    expect(document.body.style.overflow).toBe('hidden');
    b();
    expect(document.body.style.overflow).toBe('');
  });
});

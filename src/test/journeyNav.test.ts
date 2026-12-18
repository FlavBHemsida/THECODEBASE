import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { clampIndex, createTransitionLock, findYearIndex, validYearParam } from '@/lib/journeyNav';

const years = ['2016', '2017', '2018'];

describe('clampIndex', () => {
  it('keeps in-range values', () => expect(clampIndex(1, 3)).toBe(1));
  it('clamps past the end (double-click Next)', () => expect(clampIndex(5, 3)).toBe(2));
  it('clamps below zero (double-click Back)', () => expect(clampIndex(-2, 3)).toBe(0));
  it('handles NaN and empty lists', () => {
    expect(clampIndex(NaN, 3)).toBe(0);
    expect(clampIndex(4, 0)).toBe(0);
  });
});

describe('year param validation', () => {
  it('finds valid years', () => expect(findYearIndex(years, '2017')).toBe(1));
  it('rejects invalid input', () => {
    expect(findYearIndex(years, 'abc')).toBe(-1);
    expect(findYearIndex(years, null)).toBe(-1);
    expect(validYearParam(years, '1999')).toBeUndefined();
  });
  it('returns the year when valid', () => expect(validYearParam(years, '2018')).toBe('2018'));
});

describe('createTransitionLock', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('locks and unlocks explicitly', () => {
    const l = createTransitionLock(1500);
    expect(l.isLocked()).toBe(false);
    l.lock();
    expect(l.isLocked()).toBe(true);
    l.unlock();
    expect(l.isLocked()).toBe(false);
  });
  it('releases itself after the timeout if exit never completes', () => {
    const l = createTransitionLock(1500);
    l.lock();
    vi.advanceTimersByTime(1499);
    expect(l.isLocked()).toBe(true);
    vi.advanceTimersByTime(2);
    expect(l.isLocked()).toBe(false);
  });
  it('re-locking restarts the timeout', () => {
    const l = createTransitionLock(1000);
    l.lock();
    vi.advanceTimersByTime(800);
    l.lock();
    vi.advanceTimersByTime(800);
    expect(l.isLocked()).toBe(true);
    vi.advanceTimersByTime(300);
    expect(l.isLocked()).toBe(false);
  });
  it('dispose cancels the pending timer', () => {
    const l = createTransitionLock(1000);
    l.lock();
    l.dispose();
    vi.advanceTimersByTime(5000);
    expect(l.isLocked()).toBe(true); // timer cancelled; component is gone anyway
  });
});

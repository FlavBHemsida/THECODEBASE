import { describe, expect, it } from 'vitest';
import { isJourneyPath, normalizePath } from '@/lib/siteGate';

describe('normalizePath', () => {
  it('lowercases and strips trailing slashes', () => {
    expect(normalizePath('/Var-Resa/')).toBe('/var-resa');
    expect(normalizePath('/')).toBe('/');
    expect(normalizePath('')).toBe('/');
  });
  it('matches the journey route variants', () => {
    expect(isJourneyPath('/var-resa')).toBe(true);
    expect(isJourneyPath('/VAR-RESA/')).toBe(true);
    expect(isJourneyPath('/var-resa/x')).toBe(false);
  });
});

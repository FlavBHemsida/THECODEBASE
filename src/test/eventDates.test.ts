import { describe, expect, it } from 'vitest';
import { eventCountLabel, formatEventDate, isPastEvent, isValidIsoDate, parseIsoDate } from '@/lib/eventDates';

describe('formatEventDate', () => {
  it('formats a same-month range in both languages', () => {
    expect(formatEventDate('2026-05-16', '2026-05-17', 'sv')).toBe('16–17 maj');
    expect(formatEventDate('2026-05-16', '2026-05-17', 'en')).toBe('16–17 May');
  });
  it('formats a cross-month range', () => {
    expect(formatEventDate('2026-07-30', '2026-08-01', 'sv')).toBe('30 juli – 1 augusti');
    expect(formatEventDate('2026-07-30', '2026-08-01', 'en')).toBe('30 July – 1 August');
  });
  it('adds the weekday for one-day events', () => {
    expect(formatEventDate('2026-07-03', undefined, 'sv', true)).toBe('Fredag 3 juli');
    expect(formatEventDate('2026-07-03', undefined, 'en', true)).toBe('Friday 3 July');
  });
});

describe('isPastEvent', () => {
  const today = new Date(2026, 4, 17, 15, 0);
  it('is not past on its last day', () => expect(isPastEvent('2026-05-17', today)).toBe(false));
  it('is past the day after', () => expect(isPastEvent('2026-05-16', today)).toBe(true));
});

describe('eventCountLabel', () => {
  it('uses the singular in English', () => expect(eventCountLabel(1, 'en')).toBe('1 event'));
  it('uses the plural in English', () => expect(eventCountLabel(3, 'en')).toBe('3 events'));
});

describe('isPastEvent across a year boundary', () => {
  it('is not past on its last day (2026-12-31)', () =>
    expect(isPastEvent('2026-12-31', new Date(2026, 11, 31, 23, 59))).toBe(false));
  it('is past on 2027-01-01', () => expect(isPastEvent('2026-12-31', new Date(2027, 0, 1, 0, 0))).toBe(true));
  it('a 2027 event is upcoming at the end of 2026', () =>
    expect(isPastEvent('2027-01-01', new Date(2026, 11, 31, 12, 0))).toBe(false));
});

describe('invalid ISO dates', () => {
  it('parses to an invalid date', () => {
    expect(Number.isNaN(parseIsoDate('nope').getTime())).toBe(true);
    expect(Number.isNaN(parseIsoDate('2026-02-31').getTime())).toBe(true);
    expect(isValidIsoDate('2026-02-28')).toBe(true);
  });
  it('is never past', () => expect(isPastEvent('garbage', new Date(2030, 0, 1))).toBe(false));
  it('formats to an empty string, never "NaN undefined"', () => {
    expect(formatEventDate('garbage', undefined, 'sv')).toBe('');
    expect(formatEventDate('2026-05-16', 'garbage', 'en')).toBe('16 May');
  });
});

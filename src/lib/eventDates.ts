// Date helpers for the pop-up schedule. Dates are ISO `YYYY-MM-DD` strings
// parsed as local dates, so the year and month come from the data itself.

const SV_MONTHS = ['januari', 'februari', 'mars', 'april', 'maj', 'juni', 'juli', 'augusti', 'september', 'oktober', 'november', 'december'];
const EN_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const SV_DAYS = ['söndag', 'måndag', 'tisdag', 'onsdag', 'torsdag', 'fredag', 'lördag'];
const EN_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export type Lang = 'sv' | 'en';

/** Parses a strict `YYYY-MM-DD` string as a local date. Returns an Invalid Date for anything else (incl. 2026-02-31). */
export const parseIsoDate = (iso: string): Date => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso ?? '');
  if (!match) return new Date(NaN);
  const [y, m, d] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d ? date : new Date(NaN);
};

export const isValidIsoDate = (iso: string): boolean => !Number.isNaN(parseIsoDate(iso).getTime());

/** An event is past once its last day (end of that day) is before `today`. An invalid date is never "past". */
export const isPastEvent = (endIso: string, today: Date = new Date()): boolean => {
  if (!isValidIsoDate(endIso)) return false;
  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return parseIsoDate(endIso).getTime() < startOfToday.getTime();
};

const monthName = (m: number, lang: Lang) => (lang === 'sv' ? SV_MONTHS[m] : EN_MONTHS[m]);

/** "16–17 maj" / "16–17 May", "30 juli – 1 augusti" / "30 July – 1 August", optional weekday for one-day events. */
export const formatEventDate = (startIso: string, endIso: string | undefined, lang: Lang, withWeekday = false): string => {
  const s = parseIsoDate(startIso);
  if (Number.isNaN(s.getTime())) return '';
  const parsedEnd = endIso && endIso !== startIso ? parseIsoDate(endIso) : null;
  const e = parsedEnd && !Number.isNaN(parsedEnd.getTime()) ? parsedEnd : null;
  const single = (d: Date) => `${d.getDate()} ${monthName(d.getMonth(), lang)}`;
  if (!e) {
    const base = single(s);
    if (!withWeekday) return base;
    const day = lang === 'sv' ? SV_DAYS[s.getDay()] : EN_DAYS[s.getDay()];
    return `${day.charAt(0).toUpperCase()}${day.slice(1)} ${base}`;
  }
  if (s.getMonth() === e.getMonth() && s.getFullYear() === e.getFullYear()) {
    return `${s.getDate()}–${e.getDate()} ${monthName(s.getMonth(), lang)}`;
  }
  return `${single(s)} – ${single(e)}`;
};

export const monthLabel = (m: number, lang: Lang): string => {
  const name = monthName(m, lang);
  return name.charAt(0).toUpperCase() + name.slice(1);
};

/** "1 event" / "3 events" in English; Swedish "event" is the same in both numbers. */
export const eventCountLabel = (n: number, lang: Lang): string =>
  `${n} ${lang === 'sv' || n === 1 ? 'event' : 'events'}`;

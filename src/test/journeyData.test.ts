import { describe, it, expect } from 'vitest';
import { JOURNEY_DATA } from '@/components/journey/TimelineJourney';

const links = (text = '') => [...text.matchAll(/\[[^\]]+\]\((https?:\/\/[^)\s]+)\)/g)].map((m) => m[1]);
const count = (text: string, marker: string) => text.split(`[[${marker}]]`).length - 1;

describe('journey data integrity', () => {
  for (const y of JOURNEY_DATA) {
    const sv = y.expandableTextSv ?? '';
    const en = y.expandableTextEn ?? '';
    const suppliedImages = y.expandableImages?.length ?? (y.expandableImage ? 1 : 0);

    it(`${y.year}: sv/en links match (count and URLs)`, () => {
      expect(links(en)).toEqual(links(sv));
    });

    it(`${y.year}: media markers equal supplied media in both languages`, () => {
      for (const text of [sv, en]) {
        if (!text) continue;
        expect(count(text, 'IMAGE') + 2 * count(text, 'IMAGES')).toBe(suppliedImages);
        expect(count(text, 'VIDEO')).toBe(y.expandableVideo ? 1 : 0);
      }
    });
  }
});

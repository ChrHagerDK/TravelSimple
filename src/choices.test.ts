import { expect, test } from 'vitest';
import { directionLinks, formatDistance } from './choices';
import { pickLanguage } from './texts';

test('sproget følger telefonen, ellers engelsk', () => {
  expect(pickLanguage(['da-DK', 'en'])).toBe('da');
  expect(pickLanguage(['de-AT'])).toBe('de');
  expect(pickLanguage(['fr-FR', 'de'])).toBe('de');
  expect(pickLanguage(['fr-FR'])).toBe('en');
  expect(pickLanguage([])).toBe('en');
});

test('afstande skrives i m og km', () => {
  expect(formatDistance(500)).toBe('500 m');
  expect(formatDistance(3000)).toBe('3 km');
});

test('rutelinks peger på stedet', () => {
  const links = directionLinks('abc', { lat: 41.9, lng: 12.5 });
  expect(links.google).toContain('destination=41.9%2C12.5&destination_place_id=abc');
  expect(links.apple).toContain('daddr=41.9%2C12.5');
  expect(directionLinks('abc').apple).toBeUndefined();
});

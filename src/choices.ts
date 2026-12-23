// De valg, brugeren kan træffe, og hvad de hedder hos Google.
import type { Texts } from './texts';

export type Category = 'restaurants' | 'experiences';
export type Sorting = 'POPULARITY' | 'DISTANCE';

/** Et punkt på jorden: breddegrad (lat) og længdegrad (lng). */
export type Point = { lat: number; lng: number };

/** Hvor vi søger. Uden navn betyder "der, hvor brugeren står". */
export type Area = { center: Point; name?: string };

type Kind = { label: keyof Texts; google: string[] };

// "google" er Googles egne navne for typer af steder.
export const KINDS: Record<Category, Kind[]> = {
  restaurants: [
    { label: 'all', google: ['restaurant'] },
    { label: 'italian', google: ['italian_restaurant'] },
    { label: 'pizza', google: ['pizza_restaurant'] },
    { label: 'seafood', google: ['seafood_restaurant'] },
    { label: 'cafe', google: ['cafe'] },
  ],
  experiences: [
    { label: 'all', google: ['tourist_attraction', 'museum', 'park'] },
    { label: 'sight', google: ['tourist_attraction'] },
    { label: 'museum', google: ['museum'] },
    { label: 'park', google: ['park'] },
  ],
};

export const DISTANCES = [500, 1000, 3000, 5000];

/** 500 bliver til "500 m", og 3000 bliver til "3 km". */
export const formatDistance = (meters: number) => (meters < 1000 ? `${meters} m` : `${meters / 1000} km`);

/** Links, der åbner ruten i brugerens kortapp. */
export function directionLinks(placeId: string, point?: Point) {
  const to = point ? `${point.lat},${point.lng}` : placeId;
  const google = new URLSearchParams({ api: '1', destination: to, destination_place_id: placeId });
  return {
    google: `https://www.google.com/maps/dir/?${google}`,
    // Apple kender ikke Googles id'er, så Apple-linket kræver et punkt.
    apple: point && `https://maps.apple.com/?${new URLSearchParams({ daddr: to })}`,
  };
}

// Googles færdige liste med billeder, stjerner og priser.
// Google tegner selv indholdet. Vi fortæller kun, hvad den skal søge efter.
import { useEffect, useRef, useState } from 'react';
import type { Point, Sorting } from '../choices';
import { findProblem, loadGoogle, type Problem } from '../google';
import { t } from '../texts';
import { ProblemMessage } from './ProblemMessage';

type Props = {
  center: Point;
  radius: number;
  types: string[];
  sorting: Sorting;
  onChoose: (place: google.maps.places.Place) => void;
  onWiden: () => void;
};

type Status = 'loading' | 'ready' | 'empty' | Problem;

export function GoogleList({ center, radius, types, sorting, onChoose, onWiden }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>('loading');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setStatus('loading');
    box.current?.replaceChildren();
    const fail = () => active && setStatus(findProblem());

    async function search() {
      try {
        await loadGoogle();
      } catch {
        return fail();
      }
      if (!active) return;
      const { places } = google.maps;
      const request = new places.PlaceNearbySearchRequestElement({
        locationRestriction: { center, radius },
        includedTypes: types,
        maxResultCount: 10,
        rankPreference: sorting,
      });
      const list = new places.PlaceSearchElement({ selectable: true });
      list.append(new places.PlaceAllContentElement(), request);
      list.addEventListener('gmp-load', () => active && setStatus(list.places.length ? 'ready' : 'empty'));
      list.addEventListener('gmp-error', fail);
      list.addEventListener('gmp-select', ({ place }) => onChoose(place));
      box.current?.replaceChildren(list);
    }

    // Vent et øjeblik, så flere hurtige tryk kun bliver til én søgning hos Google.
    const timer = setTimeout(search, 300);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [center, radius, types, sorting, attempt]);

  const showList = status === 'loading' || status === 'ready';

  return (
    <>
      {status === 'loading' && <p role="status">{t.loading}</p>}
      {status === 'empty' && (
        <div className="message" role="status">
          <h2>{t.emptyTitle}</h2>
          <p>{t.emptyText}</p>
          <button className="primary" onClick={onWiden}>
            {t.searchWide}
          </button>
        </div>
      )}
      {(status === 'offline' || status === 'failed' || status === 'key') && (
        <ProblemMessage problem={status} onRetry={() => setAttempt(attempt + 1)} />
      )}
      <div ref={box} hidden={!showList} />
    </>
  );
}

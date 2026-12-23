import { useEffect, useRef, useState } from 'react';
import { directionLinks } from '../choices';
import { findProblem, type Problem } from '../google';
import { t } from '../texts';
import { BackButton } from './BackButton';
import { Dialog } from './Dialog';
import { ProblemMessage } from './ProblemMessage';

export function PlaceDetails({ place, onBack }: { place: google.maps.places.Place; onBack: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [choosingMap, setChoosingMap] = useState(false);
  const [problem, setProblem] = useState<Problem>();
  const [attempt, setAttempt] = useState(0);
  const links = directionLinks(place.id, place.location?.toJSON());

  // Googles færdige stedkort
  useEffect(() => {
    const { places } = google.maps;
    const card = new places.PlaceDetailsElement();
    card.append(new places.PlaceDetailsPlaceRequestElement({ place }), new places.PlaceAllContentElement());
    card.addEventListener('gmp-error', () => setProblem(findProblem()));
    box.current?.replaceChildren(card);
  }, [place, attempt]);

  return (
    <section>
      <BackButton onClick={onBack} />
      <button className="primary" onClick={() => setChoosingMap(true)}>
        {t.directions}
      </button>
      {problem && (
        <ProblemMessage
          problem={problem}
          onRetry={() => {
            setProblem(undefined);
            setAttempt(attempt + 1);
          }}
        />
      )}
      <div ref={box} hidden={!!problem} />

      {choosingMap && (
        <Dialog title={t.chooseMap} onClose={() => setChoosingMap(false)}>
          <a className="primary" href={links.google} target="_blank" rel="noreferrer">
            Google Maps
          </a>
          {links.apple && (
            <a className="secondary" href={links.apple} target="_blank" rel="noreferrer">
              Apple Maps
            </a>
          )}
          <button onClick={() => setChoosingMap(false)}>{t.close}</button>
        </Dialog>
      )}
    </section>
  );
}

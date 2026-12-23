// Søgefeltet er Googles eget. Det foreslår byer, mens man skriver.
import { useEffect, useRef, useState } from 'react';
import type { Area } from '../choices';
import { findProblem, loadGoogle, type Problem } from '../google';
import { t } from '../texts';
import { BackButton } from './BackButton';
import { ProblemMessage } from './ProblemMessage';

export function CitySearch({ onBack, onChoose }: { onBack: () => void; onChoose: (area: Area) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [problem, setProblem] = useState<Problem>();
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true; // bliver falsk, hvis brugeren forlader skærmen
    const fail = () => active && setProblem(findProblem());

    loadGoogle().then(() => {
      if (!active) return;
      const field = new google.maps.places.PlaceAutocompleteElement({ includedPrimaryTypes: ['locality'] });
      field.placeholder = t.cityPlaceholder;
      field.addEventListener('gmp-error', fail);
      field.addEventListener('gmp-select', async ({ placePrediction }) => {
        try {
          const city = placePrediction.toPlace();
          await city.fetchFields({ fields: ['location'] });
          if (!active) return;
          if (!city.location) return fail();
          onChoose({ center: city.location.toJSON(), name: placePrediction.mainText?.text ?? placePrediction.text.text });
        } catch {
          fail();
        }
      });
      box.current?.replaceChildren(field);
    }, fail);

    return () => {
      active = false;
    };
    // onChoose er den samme handling hver gang, så kun "attempt" skal starte forfra.
  }, [attempt]);

  return (
    <section>
      <BackButton onClick={onBack} />
      <h1 tabIndex={-1}>{t.searchCity}</h1>
      {problem ? (
        <ProblemMessage
          problem={problem}
          onRetry={() => {
            setProblem(undefined);
            setAttempt(attempt + 1);
          }}
        />
      ) : (
        <>
          <p>{t.cityHelp}</p>
          <div className="city-field" ref={box} />
        </>
      )}
    </section>
  );
}

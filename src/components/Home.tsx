import { useEffect, useRef, useState } from 'react';
import type { Category, Point } from '../choices';
import { t } from '../texts';
import { Choices } from './Choices';
import { Dialog } from './Dialog';
import { DistanceChoices } from './DistanceChoices';
import { Rings } from './Rings';

type Props = {
  category: Category;
  onCategory: (category: Category) => void;
  radius: number;
  onRadius: (radius: number) => void;
  onLocation: (point: Point) => void;
  onNoLocation: () => void;
  onCity: () => void;
};

export function Home(props: Props) {
  const [asking, setAsking] = useState(false);
  const [locating, setLocating] = useState(false);

  // Går brugeren videre, mens vi leder, skal svaret ikke længere bruges.
  const onScreen = useRef(true);
  useEffect(() => {
    onScreen.current = true;
    return () => {
      onScreen.current = false;
    };
  }, []);

  function findMe() {
    setAsking(false);
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => onScreen.current && props.onLocation({ lat: coords.latitude, lng: coords.longitude }),
      () => onScreen.current && props.onNoLocation(),
      { timeout: 15_000, maximumAge: 60_000 },
    );
  }

  // Har brugeren sagt ja før, spørger vi ikke igen.
  async function start() {
    const permission = await navigator.permissions?.query({ name: 'geolocation' }).catch(() => undefined);
    if (permission?.state === 'granted') findMe();
    else setAsking(true);
  }

  return (
    <section>
      <p className="brand">Travel Simple</p>
      <h1 tabIndex={-1}>{t.title}</h1>
      <Choices
        big
        label={t.title}
        options={[
          { value: 'restaurants', text: t.restaurants },
          { value: 'experiences', text: t.experiences },
        ]}
        chosen={props.category}
        onChoose={props.onCategory}
      />
      <Rings radius={props.radius} />
      <DistanceChoices radius={props.radius} onRadius={props.onRadius} />
      <button className="primary" onClick={start} disabled={locating}>
        {locating ? t.locating : t.findNearby}
      </button>
      <button className="secondary" onClick={props.onCity}>
        {t.searchCity}
      </button>

      {asking && (
        <Dialog title={t.askTitle} onClose={() => setAsking(false)}>
          <p>{t.askText}</p>
          <button className="primary" onClick={findMe}>
            {t.allow}
          </button>
          <button className="secondary" onClick={props.onNoLocation}>
            {t.deny}
          </button>
        </Dialog>
      )}
    </section>
  );
}

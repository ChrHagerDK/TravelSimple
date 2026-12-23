// App husker brugerens valg og bestemmer, hvilken skærm der vises.
import { useEffect, useRef, useState } from 'react';
import type { Area, Category } from './choices';
import { CitySearch } from './components/CitySearch';
import { Home } from './components/Home';
import { Message } from './components/Message';
import { PlaceDetails } from './components/PlaceDetails';
import { Results } from './components/Results';
import { t } from './texts';

type Screen = 'home' | 'city' | 'results' | 'place' | 'noLocation';

export function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [category, setCategory] = useState<Category>('restaurants');
  const [radius, setRadius] = useState(1000);
  const [area, setArea] = useState<Area>();
  const [place, setPlace] = useState<google.maps.places.Place>();

  const listScroll = useRef(0); // hvor langt nede på listen brugeren var

  // Browserens egen tilbageknap skal virke som knappen "Tilbage" i appen.
  useEffect(() => {
    history.scrollRestoration = 'manual';
    history.replaceState('home', '');
    const onBack = (event: PopStateEvent) => setScreen(event.state ?? 'home');
    addEventListener('popstate', onBack);
    return () => removeEventListener('popstate', onBack);
  }, []);

  // Hver ny skærm starter øverst, og skærmlæsere får overskriften læst op.
  useEffect(() => {
    if (screen === 'results' && place) {
      scrollTo(0, listScroll.current); // tilbage til samme sted på listen
      return;
    }
    scrollTo(0, 0);
    document.querySelector<HTMLElement>('main > :not([hidden]) h1')?.focus({ preventScroll: true });
  }, [screen, place]);

  function goTo(next: Screen) {
    history.pushState(next, '');
    setScreen(next);
  }

  function showResults(next: Area) {
    setPlace(undefined);
    setArea(next);
    goTo('results');
  }

  const back = () => history.back();

  return (
    <main>
      {screen === 'home' && (
        <Home
          category={category}
          onCategory={setCategory}
          radius={radius}
          onRadius={setRadius}
          onLocation={(center) => showResults({ center })}
          onNoLocation={() => goTo('noLocation')}
          onCity={() => goTo('city')}
        />
      )}

      {screen === 'city' && <CitySearch onBack={back} onChoose={showResults} />}

      {/* Listen bliver liggende, mens man ser et sted. Så skal den ikke hentes igen. */}
      {area && (screen === 'results' || screen === 'place') && (
        <Results
          hidden={screen === 'place'}
          area={area}
          category={category}
          radius={radius}
          onRadius={setRadius}
          onBack={back}
          onChoose={(chosen) => {
            listScroll.current = scrollY;
            setPlace(chosen);
            goTo('place');
          }}
        />
      )}

      {screen === 'place' && place && <PlaceDetails place={place} onBack={back} />}

      {screen === 'noLocation' && (
        <Message title={t.noLocationTitle} text={t.noLocationText} onBack={back}>
          <button className="primary" onClick={() => goTo('city')}>
            {t.searchCity}
          </button>
        </Message>
      )}
    </main>
  );
}

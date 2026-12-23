// Forbindelsen til Google. Resten af appen behøver ikke vide, hvordan den virker.
import { language } from './texts';

export type Problem = 'offline' | 'failed' | 'key';

let loading: Promise<void> | undefined;
let keyRejected = false;

/** Henter Googles kode første gang, der er brug for den. */
export function loadGoogle(): Promise<void> {
  loading ??= new Promise<void>((resolve, reject) => {
    const key = import.meta.env.VITE_GOOGLE_MAPS_KEY;
    if (!key) return reject(new Error('Google-nøglen mangler'));
    // Google kalder selv disse to funktioner, så de skal ligge på window.
    Object.assign(window, {
      googleReady: () => google.maps.importLibrary('places').then(() => resolve(), reject),
      gm_authFailure: () => {
        keyRejected = true;
      },
    });
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?${new URLSearchParams({
      key,
      loading: 'async',
      callback: 'googleReady',
      libraries: 'places',
      language,
      v: 'weekly',
    })}`;
    script.onerror = () => {
      script.remove();
      reject(new Error('Googles kode kunne ikke hentes'));
    };
    document.head.append(script);
  }).catch((error) => {
    loading = undefined; // så "Prøv igen" faktisk prøver igen
    throw error;
  });
  return loading;
}

/** Oversætter en fejl til noget, vi kan forklare brugeren. */
export function findProblem(): Problem {
  if (!import.meta.env.VITE_GOOGLE_MAPS_KEY || keyRejected) return 'key';
  return navigator.onLine ? 'failed' : 'offline';
}

// Ringene på forsiden. Den grønne ring viser den valgte afstand.
import { DISTANCES } from '../choices';

const SIZES = [32, 58, 88, 118];

export function Rings({ radius }: { radius: number }) {
  const rings = DISTANCES.map((distance, index) => ({ distance, size: SIZES[index] })).reverse();
  return (
    <svg className="rings" viewBox="-170 -124 340 248" aria-hidden="true">
      {rings.map(({ distance, size }) => (
        <circle
          key={distance}
          r={size}
          className={distance === radius ? 'ring chosen' : distance < radius ? 'ring inside' : 'ring'}
        />
      ))}
      <path className="pin" d="M0 10C-13-6-15-12-15-18a15 15 0 0130 0c0 6-2 12-15 28z" />
      <circle className="pin-hole" cy="-18" r="5.5" />
    </svg>
  );
}

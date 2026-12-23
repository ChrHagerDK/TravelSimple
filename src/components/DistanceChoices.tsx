import { DISTANCES, formatDistance } from '../choices';
import { t } from '../texts';
import { Choices } from './Choices';

export function DistanceChoices({ radius, onRadius }: { radius: number; onRadius: (radius: number) => void }) {
  return (
    <Choices
      label={t.distance}
      options={DISTANCES.map((value) => ({ value, text: formatDistance(value) }))}
      chosen={radius}
      onChoose={onRadius}
    />
  );
}

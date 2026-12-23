import { useState } from 'react';
import { KINDS, type Area, type Category, type Sorting } from '../choices';
import { t } from '../texts';
import { BackButton } from './BackButton';
import { Choices } from './Choices';
import { DistanceChoices } from './DistanceChoices';
import { GoogleList } from './GoogleList';

type Props = {
  hidden: boolean;
  area: Area;
  category: Category;
  radius: number;
  onRadius: (radius: number) => void;
  onBack: () => void;
  onChoose: (place: google.maps.places.Place) => void;
};

export function Results({ hidden, area, category, radius, onRadius, onBack, onChoose }: Props) {
  const kinds = KINDS[category];
  const [kind, setKind] = useState(0); // nummeret på den valgte type
  const [sorting, setSorting] = useState<Sorting>('POPULARITY');

  return (
    <section hidden={hidden}>
      <BackButton onClick={onBack} />
      <h1 tabIndex={-1}>
        {t[category]} {area.name ? `${t.in} ${area.name}` : t.nearby}
      </h1>
      <DistanceChoices radius={radius} onRadius={onRadius} />
      <Choices
        label={t.type}
        options={kinds.map(({ label }, value) => ({ value, text: t[label] }))}
        chosen={kind}
        onChoose={setKind}
      />
      <Choices
        label={t.sorting}
        options={[
          { value: 'POPULARITY', text: t.popular },
          { value: 'DISTANCE', text: t.closest },
        ]}
        chosen={sorting}
        onChoose={setSorting}
      />
      <GoogleList
        center={area.center}
        radius={radius}
        types={kinds[kind].google}
        sorting={sorting}
        onChoose={onChoose}
        onWiden={() => {
          onRadius(5000);
          setKind(0);
        }}
      />
    </section>
  );
}

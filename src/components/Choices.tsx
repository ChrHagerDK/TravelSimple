// En række knapper, hvor man vælger én ting, for eksempel afstanden.
type Props<Value> = {
  label: string; // læses op af skærmlæsere
  options: { value: Value; text: string }[];
  chosen: Value;
  onChoose: (value: Value) => void;
  big?: boolean;
};

export function Choices<Value extends string | number>({ label, options, chosen, onChoose, big }: Props<Value>) {
  return (
    <div className={big ? 'choices big' : 'choices'} role="group" aria-label={label}>
      {options.map(({ value, text }) => (
        <button key={value} aria-pressed={value === chosen} onClick={() => onChoose(value)}>
          {text}
        </button>
      ))}
    </div>
  );
}

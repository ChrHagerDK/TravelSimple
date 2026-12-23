import { t } from '../texts';

export function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button className="back" onClick={onClick}>
      ‹ {t.back}
    </button>
  );
}

import type { Problem } from '../google';
import { t } from '../texts';

const WORDS: Record<Problem, [title: string, text: string]> = {
  offline: [t.offlineTitle, t.offlineText],
  failed: [t.failedTitle, t.failedText],
  key: [t.keyTitle, t.keyText],
};

export function ProblemMessage({ problem, onRetry }: { problem: Problem; onRetry: () => void }) {
  const [title, text] = WORDS[problem];
  return (
    <div className="message" role="alert">
      <h2>{title}</h2>
      <p>{text}</p>
      <button className="primary" onClick={onRetry}>
        {t.retry}
      </button>
    </div>
  );
}

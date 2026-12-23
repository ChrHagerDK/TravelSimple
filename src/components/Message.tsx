// En hel skærm med en besked, for eksempel når noget gik galt.
import type { ReactNode } from 'react';
import { BackButton } from './BackButton';

type Props = { title: string; text: string; onBack?: () => void; children?: ReactNode };

export function Message({ title, text, onBack, children }: Props) {
  return (
    <section>
      {onBack && <BackButton onClick={onBack} />}
      <div className="message" role="status">
        <h1 tabIndex={-1}>{title}</h1>
        <p>{text}</p>
        {children}
      </div>
    </section>
  );
}

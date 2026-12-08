import type { ReactNode } from 'react';
import { pad } from '../data/site';
import { Reveal } from './Reveal';
import styles from './SectionHeading.module.css';

type SectionHeadingProps = {
  /** id do <h2>, para o aria-labelledby da seção. */
  id: string;
  /** Número da seção: vira "01 /", "02 /"... */
  index: number;
  eyebrow: string;
  title: ReactNode;
  /** Texto curto à direita do título. */
  note?: string;
};

/** Cabeçalho de seção: "01 / RÓTULO", título em caixa alta e nota técnica à direita. */
export function SectionHeading({ id, index, eyebrow, title, note }: SectionHeadingProps) {
  return (
    <Reveal className={styles.heading}>
      <div>
        <p className={styles.eyebrow}>
          {pad(index)} / {eyebrow}
        </p>
        <h2 id={id} className={`display ${styles.title}`}>
          {title}
        </h2>
      </div>
      {note && <p className={styles.note}>{note}</p>}
    </Reveal>
  );
}

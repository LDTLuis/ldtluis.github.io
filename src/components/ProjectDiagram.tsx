import type { CSSProperties } from 'react';
import type { Dictionary } from '../i18n/translations';
import styles from './ProjectDiagram.module.css';

type Diagram = Dictionary['project']['items'][keyof Dictionary['project']['items']]['diagram'];

/** Esquema do fluxo de um projeto: título, etapas em caixas e rodapé técnico. */
export function ProjectDiagram({ diagram }: { diagram: Diagram }) {
  return (
    <div className={styles.diagram}>
      <div className={styles.row}>
        <span>{diagram.title}</span>
        <span className={styles.strong}>{diagram.tag}</span>
      </div>
      <ol className={styles.nodes} style={{ '--cols': diagram.nodes.length } as CSSProperties}>
        {diagram.nodes.map((node, i) => (
          <li key={node.top} className={`${styles.node} ${i === diagram.active ? styles.nodeActive : ''}`}>
            {node.top}
            <span className={styles.nodeBottom}>{node.bottom}</span>
          </li>
        ))}
      </ol>
      <div className={`${styles.row} ${styles.footer}`}>
        <span>{diagram.footer[0]}</span>
        <span>{diagram.footer[1]}</span>
      </div>
    </div>
  );
}

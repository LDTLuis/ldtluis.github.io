import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { pad } from '../data/site';
import { useI18n } from '../i18n/LanguageProvider';
import styles from './Skills.module.css';

export function Skills() {
  const { t } = useI18n();
  const s = t.skills;

  return (
    <section id="competencias" className={styles.section} aria-labelledby="competencias-titulo">
      <div className="container">
        <SectionHeading id="competencias-titulo" index={2} eyebrow={s.eyebrow} title={s.title} note={s.note} />

        <Reveal>
          <div className={styles.matrix}>
            {s.columns.map((column, i) => (
              <article key={column.label} className={styles.column}>
                <div>
                  <div className={styles.columnHead}>
                    <span>
                      [{pad(i + 1)}] {column.label}
                    </span>
                    <span className={styles.tag}>{column.tag}</span>
                  </div>
                  <h3 className={styles.columnTitle}>{column.title}</h3>
                  <p className={styles.columnText}>{column.text}</p>
                </div>
                <ul className={styles.items}>
                  {column.items.map((entry) => (
                    <li key={entry.name} className={styles.item}>
                      <span className={styles.itemName}>{entry.name}</span>
                      <span className={styles.itemDetail}>{entry.detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <dl className={styles.strip}>
            {s.strip.map((entry) => (
              <div key={entry.label} className={styles.stripItem}>
                <dt className="label">{entry.label}</dt>
                <dd className={styles.stripValue}>{entry.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

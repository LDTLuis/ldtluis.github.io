import { useCallback, useState, useSyncExternalStore } from 'react';
import { CaseDrawer } from '../components/CaseDrawer';
import { ProjectDiagram } from '../components/ProjectDiagram';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { pad, projects } from '../data/site';
import { useI18n } from '../i18n/LanguageProvider';
import styles from './Project.module.css';

const hoverQuery = '(hover: hover)';

/** Se o aparelho tem cursor (mouse/trackpad); em telas de toque não existe "passar o cursor". */
function useCanHover() {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(hoverQuery);
      media.addEventListener('change', onChange);
      return () => media.removeEventListener('change', onChange);
    },
    () => window.matchMedia(hoverQuery).matches,
  );
}

/** Índice de projetos: lista editorial à direita, prévia esquemática à esquerda e painel com o estudo de caso. */
export function Project() {
  const { t } = useI18n();
  const [active, setActive] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const close = useCallback(() => setOpenIndex(null), []);
  const canHover = useCanHover();

  const current = projects[active];
  const text = t.project.items[current.id];

  return (
    <section id="projetos" className={styles.section} aria-labelledby="projetos-titulo">
      <div className="container">
        <SectionHeading
          id="projetos-titulo"
          index={1}
          eyebrow={t.project.eyebrow}
          title={t.project.title}
          note={`[${canHover ? t.project.hint : t.project.hintTouch}]`}
        />

        <div className={styles.grid}>
          <Reveal className={styles.previewCol}>
            <div className={`crosshair ${styles.preview}`} aria-live="polite">
              <div className={styles.previewHead}>
                <span className={styles.previewCode}>
                  {pad(active + 1)} / {text.title.split(' — ')[0]}
                </span>
                <span className={styles.badge}>{text.metricBadge}</span>
              </div>
              <ProjectDiagram diagram={text.diagram} />
              <p className={styles.summary}>{text.summary}</p>
              <div className={styles.previewFoot}>
                <ul className={styles.stack}>
                  {current.stack.map((tech) => (
                    <li key={tech} className="chip">
                      {tech}
                    </li>
                  ))}
                </ul>
                <button type="button" className={`${styles.details} tap`} onClick={() => setOpenIndex(active)}>
                  {t.project.details} →
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal className={styles.listCol}>
            <ol className={styles.list}>
              {projects.map((project, i) => {
                const item = t.project.items[project.id];
                const isActive = i === active;
                return (
                  <li key={project.id}>
                    <button
                      type="button"
                      className={`${styles.row} ${isActive ? styles.rowActive : ''}`}
                      aria-current={isActive ? 'true' : undefined}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() => {
                        setActive(i);
                        setOpenIndex(i);
                      }}
                    >
                      <span className={styles.rowBar} aria-hidden="true" />
                      <span className={styles.rowMain}>
                        <span className={styles.rowIndex}>{pad(i + 1)}</span>
                        <span>
                          <span className={`display ${styles.rowTitle}`}>{item.title}</span>
                          <span className={styles.rowDesc}>{item.shortDesc}</span>
                        </span>
                      </span>
                      <span className={styles.rowMeta}>
                        <span className={styles.rowYear}>[{project.year}]</span>
                        <span className={styles.rowCta}>
                          {t.project.viewCase} <span className={styles.arrow}>→</span>
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </Reveal>
        </div>
      </div>

      <CaseDrawer
        project={openIndex === null ? null : projects[openIndex]}
        index={openIndex ?? 0}
        onClose={close}
      />
    </section>
  );
}

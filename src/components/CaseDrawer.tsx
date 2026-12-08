import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { ProjectItem } from '../data/site';
import { pad } from '../data/site';
import { useI18n } from '../i18n/LanguageProvider';
import styles from './CaseDrawer.module.css';

type CaseDrawerProps = {
  project: ProjectItem | null;
  index: number;
  onClose: () => void;
};

/**
 * Painel lateral com o resumo do estudo de caso de um projeto.
 * Vai direto para o <body>: dentro do <main> (z-index 1) ele ficaria abaixo do cabeçalho.
 */
export function CaseDrawer({ project, index, onClose }: CaseDrawerProps) {
  const { t } = useI18n();
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = project !== null;

  // Aberto: trava a rolagem, fecha com Esc e devolve o foco a quem abriu.
  useEffect(() => {
    if (!open) return;
    const trigger = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      trigger?.focus();
    };
  }, [open, onClose]);

  const text = project ? t.project.items[project.id] : null;

  return createPortal(
    <AnimatePresence>
      {project && text && (
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(event) => event.target === event.currentTarget && onClose()}
        >
          <motion.div
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="caso-titulo"
            initial={{ x: 32, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 24, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <div>
              <div className={styles.top}>
                <span className={styles.index}>
                  {t.project.caseLabel} · {pad(index + 1)}
                </span>
                <button ref={closeRef} type="button" className={styles.close} aria-label={t.project.closeLabel} onClick={onClose}>
                  [{t.project.close}]
                </button>
              </div>

              <header className={styles.head}>
                <p className={styles.meta}>
                  [{project.year}] · {text.status}
                </p>
                <h3 id="caso-titulo" className={`display ${styles.title}`}>
                  {text.title}
                </h3>
                <p className={styles.subtitle}>{text.shortDesc}</p>
              </header>

              {project.image && (
                <div className={styles.shot}>
                  <img src={project.image} alt={`${t.project.screenshot}: ${text.title}`} loading="lazy" />
                </div>
              )}

              <dl className={styles.metrics}>
                {text.metrics.map((metric) => (
                  <div key={metric.label} className={styles.metric}>
                    <dt className={styles.metricLabel}>{metric.label}</dt>
                    <dd className={styles.metricValue}>{metric.value}</dd>
                  </div>
                ))}
              </dl>

              <div className={styles.body}>
                <section>
                  <h4 className={styles.sectionTitle}>01. {t.project.sections.context}</h4>
                  <p className={styles.prose}>{text.problem}</p>
                </section>
                <section>
                  <h4 className={styles.sectionTitle}>02. {t.project.sections.decisions}</h4>
                  <ul className={styles.decisions}>
                    {text.decisions.map((decision) => (
                      <li key={decision.label} className={styles.decision}>
                        <span className={styles.decisionLabel}>{decision.label}</span>
                        <span className={styles.prose}>{decision.text}</span>
                      </li>
                    ))}
                  </ul>
                </section>
                <section>
                  <h4 className={styles.sectionTitle}>03. {t.project.sections.stack}</h4>
                  <ul className={styles.stack}>
                    {project.stack.map((tech) => (
                      <li key={tech} className="chip chip-lg">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>

            <div className={styles.footer}>
              <div className={styles.actions}>
                {project.actions.map((action) => (
                  <a
                    key={action.label}
                    href={action.href}
                    className={`btn ${action.primary ? 'btn-primary' : 'btn-outline'}`}
                    {...(action.external && { target: '_blank', rel: 'noreferrer' })}
                  >
                    {t.project.actions[action.label]} {action.external ? '↗' : '→'}
                    {action.external && <span className="sr-only">{t.a11y.newTab}</span>}
                  </a>
                ))}
              </div>
              <button type="button" className={styles.backLink} onClick={onClose}>
                {t.project.backToIndex}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

import { Reveal } from '../components/Reveal';
import { pad, profile } from '../data/site';
import { useCopyEmail } from '../hooks/useCopyEmail';
import { useI18n } from '../i18n/LanguageProvider';
import styles from './Contact.module.css';

/** Contato e rodapé, iguais na página inicial e nas páginas internas. */
export function Contact({ index = 4 }: { index?: number }) {
  const { t } = useI18n();
  const c = t.contact;
  const { copied, copy } = useCopyEmail(2400);

  return (
    <footer id="contato" className={styles.footer} aria-labelledby="contato-titulo">
      <div className="container">
        <div className={styles.grid}>
          <Reveal className={styles.intro}>
            <p className={styles.eyebrow}>
              {pad(index)} / {c.eyebrow}
            </p>
            <h2 id="contato-titulo" className={`display ${styles.title}`}>
              {c.title}
              <span className="dot-accent">.</span>
            </h2>
            <p className={styles.text}>{c.text}</p>
          </Reveal>

          <Reveal delay={0.08} className={styles.actions}>
            <button
              type="button"
              className={`btn btn-light ${styles.copy} ${copied ? styles.copied : ''}`}
              onClick={copy}
            >
              <span aria-live="polite">{copied ? c.emailCopied : `${c.copyEmail} · ${profile.email}`}</span>
              <span aria-hidden="true">{copied ? '✓' : '⧉'}</span>
            </button>
            <div className={styles.links}>
              <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-outline">
                GitHub ↗<span className="sr-only">{t.a11y.newTab}</span>
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline">
                LinkedIn ↗<span className="sr-only">{t.a11y.newTab}</span>
              </a>
            </div>
          </Reveal>
        </div>

        <div className={styles.bottom}>
          <p>
            {c.updated}: <span className={styles.strong}>{c.updatedValue}</span> · {profile.fullName.toUpperCase()}
          </p>
          <p className={styles.bottomRight}>
            <span>{profile.site.toUpperCase()}</span>
            <a href="#inicio" className={`${styles.top} tap`}>
              {t.footer.backToTop} ↑
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

import { Reveal } from '../components/Reveal';
import { displayUrl, pad, profile } from '../data/site';
import { useI18n } from '../i18n/LanguageProvider';
import styles from './About.module.css';

export function About() {
  const { t } = useI18n();
  const a = t.about;

  return (
    <section id="sobre" className={styles.section} aria-labelledby="sobre-titulo">
      <div className={`container ${styles.grid}`}>
        <Reveal className={styles.heading}>
          <p className={styles.eyebrow}>
            {pad(3)} / {a.eyebrow}
          </p>
          <h2 id="sobre-titulo" className={`display ${styles.title}`}>
            {a.title}
          </h2>
        </Reveal>

        <div className={styles.content}>
          <Reveal className={styles.text}>
            {a.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <ol className={styles.timeline}>
              {a.timeline.map((job) => (
                <li key={`${job.role}-${job.period}`} className={styles.job}>
                  <span>
                    {job.role} <span className={styles.company}>· {job.company}</span>
                  </span>
                  <span className={job.current ? styles.periodCurrent : styles.period}>{job.period}</span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.08} className={styles.card}>
            <p className={`label ${styles.cardTitle}`}>{a.paramsTitle}</p>
            <dl className={styles.params}>
              {a.params.map((param) => (
                <div key={param.label} className={styles.param}>
                  <dt>{param.label}</dt>
                  <dd>{param.value}</dd>
                </div>
              ))}
              <div className={styles.param}>
                <dt>{t.resume}</dt>
                <dd className={styles.resumes}>
                  {profile.resumes.map((resume) => (
                    <a
                      key={resume.lang}
                      href={resume.href}
                      download={resume.fileName}
                      hrefLang={resume.lang}
                      className="text-link tap"
                      aria-label={`${t.a11y.resumeIn} ${t.languageNames[resume.lang]}`}
                    >
                      {resume.short} ↧
                    </a>
                  ))}
                </dd>
              </div>
              <div className={styles.param}>
                <dt>{a.repository}</dt>
                <dd>
                  <a href={profile.github} target="_blank" rel="noreferrer" className={`${styles.repo} tap`}>
                    {displayUrl(profile.github)} ↗<span className="sr-only">{t.a11y.newTab}</span>
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

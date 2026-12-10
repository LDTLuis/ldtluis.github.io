import { MotionConfig, motion, type Variants } from 'motion/react';
import { Header } from '../components/Header';
import { PageFrame } from '../components/PageFrame';
import { Reveal, reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { base, pad } from '../data/site';
import { useI18n } from '../i18n/LanguageProvider';
import { Contact } from '../sections/Contact';
import cs from './CaseStudy.module.css';
import styles from './Damiq.module.css';
import { damiqContent } from './damiqContent';

const ease = [0.2, 0.7, 0.2, 1] as const;

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const stack = ['Java 21', 'JavaFX', 'Spring', 'Spring Boot', 'React', 'Python', 'PostgreSQL', 'SQLite'];

/** Estudo de caso do DAMIQ; os textos ficam em damiqContent.ts, por idioma. */
export function Damiq() {
  const { t, lang } = useI18n();
  const c = damiqContent[lang];
  const a = c.architecture;
  const backHref = `${base}#projetos`;

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#conteudo">
        {t.a11y.skip}
      </a>
      <PageFrame />
      <Header back={{ label: t.caseStudy.back, href: backHref }} />

      <main id="conteudo" className="page-main">
        {/* Abertura */}
        <section id="inicio" className={cs.hero} aria-labelledby="estudo-titulo">
          <div className={`container ${cs.heroGrid}`}>
            <motion.div className={`${cs.heroText} ${styles.heroTextWide}`} variants={list} initial="hidden" animate="show">
              <motion.p variants={item} className={cs.eyebrow}>
                <span className={cs.eyebrowStrong}>[{c.eyebrow}]</span>
                <span className={styles.statusTag}>
                  <span className={styles.pulse} aria-hidden="true" />
                  {c.status}
                </span>
              </motion.p>
              <motion.h1 variants={item} id="estudo-titulo" className={`display ${cs.title}`}>
                DAMIQ<span className="dot-accent">.</span>
              </motion.h1>
              <motion.p variants={item} className={styles.subtitle}>
                {c.subtitle}
              </motion.p>
              <motion.p variants={item} className={cs.intro}>
                {c.intro}
              </motion.p>
              <motion.dl variants={item} className={cs.facts}>
                {c.facts.map((fact) => (
                  <div key={fact.label} className={cs.fact}>
                    <dt className="label">{fact.label}</dt>
                    <dd className={cs.factValue}>{fact.value}</dd>
                  </div>
                ))}
              </motion.dl>
              <motion.ul variants={item} className={cs.heroStack}>
                {stack.map((tech) => (
                  <li key={tech} className="chip">
                    {tech}
                  </li>
                ))}
              </motion.ul>
            </motion.div>

            <motion.div
              className={styles.heroShotWide}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease }}
            >
              <figure className={`crosshair ${cs.window}`}>
                <figcaption className={cs.windowBar}>
                  <span className={cs.lights} aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>
                  <span>{c.shotLabel}</span>
                  <span className={cs.windowDomain}>DAMIQ Desktop</span>
                </figcaption>
                <div className={cs.windowBody}>
                  <img
                    src={`${base}projetos/damiq-visao-geral.webp`}
                    srcSet={`${base}projetos/damiq-visao-geral.webp 1920w, ${base}projetos/damiq-visao-geral-2x.webp 3168w`}
                    sizes="(min-width: 1440px) 1380px, 100vw"
                    alt={c.shotAlt}
                    width={1920}
                    height={1165}
                  />
                </div>
              </figure>
            </motion.div>
          </div>
        </section>

        {/* Números */}
        <section className={cs.numbersSection} aria-label={c.numbersLabel}>
          <div className="container">
            <dl className={cs.numbers}>
              {c.numbers.map((n, i) => (
                <motion.div key={n.label} {...reveal(i * 0.04)} className={cs.number}>
                  <dt className={cs.numberLabel}>{n.label}</dt>
                  <dd className={`display ${cs.numberValue}`}>{n.value}</dd>
                </motion.div>
              ))}
            </dl>
          </div>
        </section>

        {/* 01 · Problema */}
        <section className={cs.section} aria-labelledby="problema-titulo">
          <div className="container">
            <SectionHeading id="problema-titulo" index={1} eyebrow={c.problem.eyebrow} title={c.problem.title} />
            <Reveal className={cs.prose}>
              {c.problem.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
          </div>
        </section>

        {/* 02 · Arquitetura */}
        <section className={cs.section} aria-labelledby="arquitetura-titulo">
          <div className="container">
            <SectionHeading id="arquitetura-titulo" index={2} eyebrow={a.eyebrow} title={a.title} note={a.note} />
            <Reveal className={`crosshair ${cs.archPanel}`}>
              <figure className={styles.diagram} aria-label={a.diagramLabel}>
                <div className={styles.node}>
                  <p className="label">{a.central.label}</p>
                  <h3 className={styles.nodeTitle}>{a.central.title}</h3>
                  <div className={styles.subNodes}>
                    <span className={styles.subNode}>
                      Web <em>React</em>
                    </span>
                    <span className={styles.subNode}>
                      API <em>Spring Boot</em>
                    </span>
                  </div>
                  <span className={styles.db}>{a.central.db}</span>
                </div>

                <div className={styles.link} aria-hidden="true">
                  <span className={`${styles.linkMain} ${styles.fwd}`}>{a.links.registry}</span>
                  <span className={`${styles.linkNext} ${styles.back}`}>{a.links.sync}</span>
                </div>

                <div className={`${styles.node} ${styles.nodeMain}`}>
                  <p className="label">{a.desktop.label}</p>
                  <h3 className={styles.nodeTitle}>{a.desktop.title}</h3>
                  <ul className={styles.nodeList}>
                    {a.desktop.items.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <span className={styles.db}>{a.desktop.db}</span>
                </div>

                <div className={styles.link} aria-hidden="true">
                  <span className={`${styles.linkMain} ${styles.fwd}`}>{a.links.readings}</span>
                  <span className={`${styles.linkMain} ${styles.back}`}>{a.links.results}</span>
                </div>

                <div className={styles.node}>
                  <p className="label">{a.motor.label}</p>
                  <h3 className={styles.nodeTitle}>{a.motor.title}</h3>
                  <ul className={styles.nodeList}>
                    {a.motor.items.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <span className={styles.db}>{a.motor.db}</span>
                </div>
              </figure>

              <div className={cs.integrations}>
                <p className="label">{a.flowLabel}</p>
                <ul className={styles.flowList}>
                  {a.flow.map((f) => (
                    <li key={f.route} className={styles.flow}>
                      <span className={`${styles.flowRoute} ${f.next ? styles.flowNext : ''}`}>{f.route}</span>
                      <span className={styles.flowText}>{f.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 03 · As três partes */}
        <section className={cs.section} aria-labelledby="partes-titulo">
          <div className="container">
            <SectionHeading id="partes-titulo" index={3} eyebrow={c.parts.eyebrow} title={c.parts.title} />
            <ol className={cs.challenges}>
              {c.parts.items.map((part, i) => (
                <motion.li key={part.name} {...reveal()} className={cs.challenge}>
                  <div className={cs.challengeHead}>
                    <p className={cs.challengeMeta}>
                      <span className={cs.challengeIndex}>{pad(i + 1)}</span>
                      <span className={part.live ? styles.live : undefined}>{part.status}</span>
                    </p>
                    <h3 className={`display ${styles.partTitle}`}>{part.name}</h3>
                    <p className={styles.partSummary}>{part.summary}</p>
                    <ul className={cs.heroStack}>
                      {part.stack.map((tech) => (
                        <li key={tech} className="chip">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={styles.partBody}>
                    <ul className={styles.points}>
                      {part.points.map((p) => (
                        <li key={p.title} className={styles.point}>
                          <h4 className={cs.cellTitle}>{p.title}</h4>
                          <p className={cs.cellText}>{p.text}</p>
                        </li>
                      ))}
                    </ul>
                    <div className={styles.partArch}>
                      <h4 className="label">{c.parts.archLabel}</h4>
                      <p>{part.architecture}</p>
                    </div>
                    {part.note && (
                      <p className={styles.partNote}>
                        <span className="label">{c.parts.noteLabel}</span> {part.note}
                      </p>
                    )}
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        {/* 04 · Decisões */}
        <section className={cs.section} aria-labelledby="decisoes-titulo">
          <div className="container">
            <SectionHeading id="decisoes-titulo" index={4} eyebrow={c.decisions.eyebrow} title={c.decisions.title} />
            <ol className={cs.challenges}>
              {c.decisions.items.map((d, i) => (
                <motion.li key={d.title} {...reveal()} className={cs.challenge}>
                  <div className={cs.challengeHead}>
                    <p className={cs.challengeMeta}>
                      <span className={cs.challengeIndex}>{pad(i + 1)}</span>
                      <span>{d.tag}</span>
                    </p>
                    <h3 className={`display ${cs.challengeTitle}`}>{d.title}</h3>
                  </div>
                  <div className={`${cs.challengeBody} ${styles.decisionBody}`}>
                    <div className={cs.challengeCol}>
                      <h4 className="label">{c.decisions.problemLabel}</h4>
                      <p>{d.problem}</p>
                    </div>
                    <div className={cs.challengeCol}>
                      <h4 className={`label ${cs.solutionLabel}`}>{c.decisions.decisionLabel}</h4>
                      <p>{d.decision}</p>
                    </div>
                    <div className={cs.challengeCol}>
                      <h4 className="label">{c.decisions.whyLabel}</h4>
                      <p>{d.why}</p>
                    </div>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        {/* 05 · Estado */}
        <section className={cs.section} aria-labelledby="estado-titulo">
          <div className="container">
            <SectionHeading id="estado-titulo" index={5} eyebrow={c.state.eyebrow} title={c.state.title} />
            <Reveal className={styles.status}>
              <div className={styles.statusCol}>
                <h3 className={`label ${styles.live}`}>{c.state.todayLabel}</h3>
                <ul>
                  {c.state.today.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              <div className={styles.statusCol}>
                <h3 className="label">{c.state.nextLabel}</h3>
                <ul>
                  {c.state.next.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 06 · Aprendizados */}
        <section className={cs.section} aria-labelledby="aprendizados-titulo">
          <div className="container">
            <SectionHeading id="aprendizados-titulo" index={6} eyebrow={c.learnings.eyebrow} title={c.learnings.title} />
            <Reveal>
              <ol className={`${cs.matrix} ${cs.matrix3}`}>
                {c.learnings.items.map((l, i) => (
                  <li key={l.title} className={cs.cell}>
                    <span className={`display ${cs.learningIndex}`}>{pad(i + 1)}</span>
                    <h3 className={cs.cellTitle}>{l.title}</h3>
                    <p className={cs.learningText}>{l.text}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* Chamada final */}
        <section className={cs.ctaSection} aria-labelledby="cta-titulo">
          <Reveal className={`container ${cs.cta}`}>
            <div>
              <h2 id="cta-titulo" className={`display ${cs.ctaTitle}`}>
                {c.cta.title}
              </h2>
              <p className={cs.ctaText}>{c.cta.text}</p>
            </div>
            <div className={cs.ctaActions}>
              <a href="#contato" className="btn btn-primary">
                {c.cta.contact}
              </a>
              <a href={backHref} className="btn btn-outline">
                ← {t.caseStudy.back}
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      <Contact index={7} />
    </MotionConfig>
  );
}

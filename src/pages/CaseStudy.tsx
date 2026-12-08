import { MotionConfig, motion, type Variants } from 'motion/react';
import { Header } from '../components/Header';
import { PageFrame } from '../components/PageFrame';
import { Reveal, reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { base, featuredProject as project, pad } from '../data/site';
import { useI18n } from '../i18n/LanguageProvider';
import { Contact } from '../sections/Contact';
import styles from './CaseStudy.module.css';

const ease = [0.2, 0.7, 0.2, 1] as const;

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export function CaseStudy() {
  const { t } = useI18n();
  const cs = t.caseStudy;
  const backHref = `${base}#projetos`;

  return (
    // "user": respeita a opção "reduzir movimento" do sistema
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#conteudo">
        {t.a11y.skip}
      </a>
      <PageFrame />
      <Header back={{ label: cs.back, href: backHref }} />

      <main id="conteudo" className="page-main">
        {/* Abertura */}
        <section id="inicio" className={styles.hero} aria-labelledby="estudo-titulo">
          <div className={`container ${styles.heroGrid}`}>
            <motion.div className={styles.heroText} variants={list} initial="hidden" animate="show">
              <motion.p variants={item} className={styles.eyebrow}>
                <span className={styles.eyebrowStrong}>
                  [{cs.eyebrow} · {project.year}]
                </span>
                <span>{project.domain}</span>
              </motion.p>
              <motion.h1 variants={item} id="estudo-titulo" className={`display ${styles.title}`}>
                {project.name}
                <span className="dot-accent">.</span>
              </motion.h1>
              <motion.p variants={item} className={styles.intro}>
                {cs.intro}
              </motion.p>
              <motion.dl variants={item} className={styles.facts}>
                {cs.facts.map((fact) => (
                  <div key={fact.label} className={styles.fact}>
                    <dt className="label">{fact.label}</dt>
                    <dd className={styles.factValue}>{fact.value}</dd>
                  </div>
                ))}
              </motion.dl>
              <motion.div variants={item} className={styles.heroActions}>
                <a href={project.url} className="btn btn-primary" target="_blank" rel="noreferrer">
                  {cs.cta.visit} ↗<span className="sr-only">{t.a11y.newTab}</span>
                </a>
                <ul className={styles.heroStack}>
                  {project.stack.map((tech) => (
                    <li key={tech} className="chip">
                      {tech}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>

            <motion.div
              className={styles.heroShot}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease }}
            >
              <figure className={`crosshair ${styles.window}`}>
                <figcaption className={styles.windowBar}>
                  <span className={styles.lights} aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>
                  <span>{cs.gallery.home}</span>
                  <span className={styles.windowDomain}>{project.domain}</span>
                </figcaption>
                <div className={styles.windowBody}>
                  <img src={project.screenshots.desktop} alt={cs.gallery.home} width={1440} height={900} />
                </div>
              </figure>
            </motion.div>
          </div>
        </section>

        {/* Números */}
        <section className={styles.numbersSection} aria-label={cs.eyebrow}>
          <div className="container">
            <dl className={styles.numbers}>
              {cs.numbers.map((n, i) => (
                <motion.div key={n.label} {...reveal(i * 0.05)} className={styles.number}>
                  <dt className={styles.numberLabel}>{n.label}</dt>
                  <dd className={`display ${styles.numberValue}`}>{n.value}</dd>
                </motion.div>
              ))}
            </dl>
          </div>
        </section>

        {/* 01 · Contexto */}
        <section className={styles.section} aria-labelledby="contexto-titulo">
          <div className="container">
            <SectionHeading id="contexto-titulo" index={1} eyebrow={cs.context.eyebrow} title={cs.context.title} />
            <Reveal className={styles.prose}>
              {cs.context.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
          </div>
        </section>

        {/* 02 · Solução */}
        <section className={styles.section} aria-labelledby="solucao-titulo">
          <div className="container">
            <SectionHeading id="solucao-titulo" index={2} eyebrow={cs.features.eyebrow} title={cs.features.title} />
            <Reveal>
              <ul className={`${styles.matrix} ${styles.matrix3}`}>
                {cs.features.items.map((feature, i) => (
                  <li key={feature.title} className={styles.cell}>
                    <span className={styles.cellIndex}>[{pad(i + 1)}]</span>
                    <h3 className={styles.cellTitle}>{feature.title}</h3>
                    <p className={styles.cellText}>{feature.text}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* 03 · Arquitetura */}
        <section className={styles.section} aria-labelledby="arquitetura-titulo">
          <div className="container">
            <SectionHeading
              id="arquitetura-titulo"
              index={3}
              eyebrow={cs.architecture.eyebrow}
              title={cs.architecture.title}
            />
            <Reveal className={`crosshair ${styles.archPanel}`}>
              <p className={styles.archText}>{cs.architecture.text}</p>

              <ol className={styles.layers}>
                {cs.architecture.layers.map((layer, i) => (
                  <li key={layer.name} className={`${styles.layer} ${i === 1 ? styles.layerMain : ''}`}>
                    <span className="label">
                      [{pad(i + 1)}] {layer.name}
                    </span>
                    <h3 className={styles.layerDetail}>{layer.detail}</h3>
                    <ul className={styles.layerItems}>
                      {layer.items.map((name) => (
                        <li key={name}>{name}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>

              <div className={styles.integrations}>
                <p className="label">{cs.architecture.integrationsLabel}</p>
                <ul className={styles.integrationList}>
                  {cs.architecture.integrations.map((integration) => (
                    <li key={integration.name} className={styles.integration}>
                      <span>{integration.name}</span>
                      <span className={styles.integrationRole}>{integration.role}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className={styles.hosting}>{cs.architecture.hosting}</p>
            </Reveal>
          </div>
        </section>

        {/* 04 · Desafios */}
        <section className={styles.section} aria-labelledby="desafios-titulo">
          <div className="container">
            <SectionHeading id="desafios-titulo" index={4} eyebrow={cs.challenges.eyebrow} title={cs.challenges.title} />
            <ol className={styles.challenges}>
              {cs.challenges.items.map((challenge, i) => (
                <motion.li key={challenge.title} {...reveal()} className={styles.challenge}>
                  <div className={styles.challengeHead}>
                    <p className={styles.challengeMeta}>
                      <span className={styles.challengeIndex}>{pad(i + 1)}</span>
                      <span>{challenge.tag}</span>
                    </p>
                    <h3 className={`display ${styles.challengeTitle}`}>{challenge.title}</h3>
                  </div>
                  <div className={styles.challengeBody}>
                    <div className={styles.challengeCol}>
                      <h4 className="label">{cs.challenges.problemLabel}</h4>
                      <p>{challenge.problem}</p>
                    </div>
                    <div className={styles.challengeCol}>
                      <h4 className={`label ${styles.solutionLabel}`}>{cs.challenges.solutionLabel}</h4>
                      <p>{challenge.solution}</p>
                    </div>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        {/* 05 · Qualidade */}
        <section className={styles.section} aria-labelledby="qualidade-titulo">
          <div className="container">
            <SectionHeading id="qualidade-titulo" index={5} eyebrow={cs.quality.eyebrow} title={cs.quality.title} />
            <Reveal>
              <ul className={`${styles.matrix} ${styles.matrix4}`}>
                {cs.quality.items.map((q, i) => (
                  <li key={q.title} className={styles.cell}>
                    <span className={styles.cellIndex}>[{pad(i + 1)}]</span>
                    <h3 className={styles.cellTitle}>{q.title}</h3>
                    <p className={styles.cellText}>{q.text}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* 06 · Telas */}
        <section className={styles.section} aria-labelledby="telas-titulo">
          <div className="container">
            <SectionHeading id="telas-titulo" index={6} eyebrow={cs.gallery.eyebrow} title={cs.gallery.title} />
            <div className={styles.gallery}>
              {project.gallery.map((shot, i) => (
                <Reveal key={shot.key} delay={i * 0.06}>
                  <figure className={styles.window}>
                    <figcaption className={styles.windowBar}>
                      <span>
                        [{pad(i + 1)}] {cs.gallery[shot.key]}
                      </span>
                    </figcaption>
                    <div className={styles.windowBody}>
                      <img src={shot.src} alt={cs.gallery[shot.key]} loading="lazy" />
                    </div>
                  </figure>
                </Reveal>
              ))}
              <Reveal delay={0.12} className={styles.mobileShot}>
                <figure className={styles.window}>
                  <figcaption className={styles.windowBar}>
                    <span>[{pad(project.gallery.length + 1)}] {cs.gallery.mobile}</span>
                  </figcaption>
                  <div className={styles.windowBody}>
                    <img src={project.screenshots.mobile} alt={cs.gallery.mobile} loading="lazy" />
                  </div>
                </figure>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 07 · Aprendizados */}
        <section className={styles.section} aria-labelledby="aprendizados-titulo">
          <div className="container">
            <SectionHeading id="aprendizados-titulo" index={7} eyebrow={cs.learnings.eyebrow} title={cs.learnings.title} />
            <Reveal>
              <ol className={`${styles.matrix} ${styles.matrix3}`}>
                {cs.learnings.items.map((text, i) => (
                  <li key={text} className={styles.cell}>
                    <span className={`display ${styles.learningIndex}`}>{pad(i + 1)}</span>
                    <p className={styles.learningText}>{text}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* Chamada final */}
        <section className={styles.ctaSection} aria-labelledby="cta-titulo">
          <Reveal className={`container ${styles.cta}`}>
            <div>
              <h2 id="cta-titulo" className={`display ${styles.ctaTitle}`}>
                {cs.cta.title}
              </h2>
              <p className={styles.ctaText}>{cs.cta.text}</p>
            </div>
            <div className={styles.ctaActions}>
              <a href={project.url} className="btn btn-primary" target="_blank" rel="noreferrer">
                {cs.cta.visit} ↗<span className="sr-only">{t.a11y.newTab}</span>
              </a>
              <a href={backHref} className="btn btn-outline">
                ← {cs.back}
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      <Contact index={8} />
    </MotionConfig>
  );
}

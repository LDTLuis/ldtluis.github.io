import { motion, type Variants } from 'motion/react';
import { Icon } from '../components/Icon';
import { ResumeMenu } from '../components/ResumeMenu';
import { casaBaliIntegrations, featuredProject as project } from '../data/site';
import { useI18n } from '../i18n/LanguageProvider';
import styles from './Hero.module.css';

const ease = [0.2, 0.7, 0.2, 1] as const;

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export function Hero() {
  const { t } = useI18n();
  const panel = t.hero.panel;
  const lines = t.hero.titleLines;

  return (
    <section id="inicio" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <motion.div className={styles.text} variants={list} initial="hidden" animate="show">
          <motion.p variants={item} className={styles.eyebrow}>
            <span className={styles.eyebrowStrong}>[{t.hero.eyebrow}]</span>
            <span>{t.hero.location}</span>
          </motion.p>

          <motion.h1 variants={item} id="hero-title" className={`display ${styles.title}`}>
            {lines.map((line, i) => (
              <span key={line} className={styles.line}>
                {line}
                {i === lines.length - 1 && <span className="dot-accent">.</span>}
              </span>
            ))}
          </motion.h1>

          <motion.div variants={item} className={styles.below}>
            <p className={styles.lead}>{t.hero.lead}</p>
            <div className={styles.side}>
              <div>
                <span className="label">{t.hero.stackLabel}</span>
                <span className={styles.stack}>{t.hero.stackValue}</span>
              </div>
              <div className={styles.links}>
                <a href="#projetos" className={`${styles.cta} tap`}>
                  {t.hero.cta} <span aria-hidden="true">↓</span>
                </a>
                <ResumeMenu triggerClassName={`${styles.resume} tap`} />
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.aside
          className={styles.panelWrap}
          aria-labelledby="painel-titulo"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease }}
        >
          <div className={`crosshair ${styles.panel}`}>
            <div className={styles.bar}>
              <div className={styles.barTitle}>
                <span className={styles.lights} aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
                <span id="painel-titulo">{panel.title}</span>
              </div>
              <a href={project.caseStudyUrl} className={`${styles.barLink} tap`}>
                [{panel.caseStudy} →]
              </a>
            </div>

            <div className={styles.block}>
              <div className={styles.blockHead}>
                <span>{panel.quality}</span>
                <span className={styles.blockHeadStrong}>{panel.ci}</span>
              </div>
              <dl className={styles.stats}>
                {panel.stats.map((stat) => (
                  <div key={stat.label} className={styles.stat}>
                    <dt className={styles.statLabel}>{stat.label}</dt>
                    <dd className={styles.statValue}>{stat.value}</dd>
                  </div>
                ))}
              </dl>
              <div className={styles.blockFoot}>
                <span>
                  <span className={styles.footLabel}>{panel.testsLabel}:</span> <strong>{panel.testsValue}</strong>
                </span>
                <span>
                  <span className={styles.footLabel}>{panel.dbLabel}:</span> <strong>{panel.dbValue}</strong>
                </span>
              </div>
            </div>

            <div className={styles.block}>
              <div className={styles.blockHead}>
                <span>{panel.architecture}</span>
                <span className={styles.blockHeadStrong}>{panel.integrationsCount}</span>
              </div>
              <ol className={styles.layers}>
                {panel.layers.map((layer, i) => (
                  <li key={layer.label} className={`${styles.layer} ${i === 1 ? styles.layerMain : ''}`}>
                    <span className={styles.layerLabel}>{layer.label}</span>
                    <span className={styles.layerValue}>{layer.value}</span>
                  </li>
                ))}
              </ol>
              <p className={styles.integrations}>{casaBaliIntegrations.join(' · ')}</p>
            </div>

            <a href={project.url} target="_blank" rel="noreferrer" className={styles.visit}>
              {project.domain}
              <Icon name="arrowUpRight" size={14} strokeWidth={2} />
              <span className="sr-only">{t.a11y.newTab}</span>
            </a>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}

import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { base, navItems, pad, profile } from '../data/site';
import { useActiveSection } from '../hooks/useActiveSection';
import { useI18n } from '../i18n/LanguageProvider';
import { Icon } from './Icon';
import { LanguageSwitch } from './LanguageSwitch';
import { LocalClock } from './LocalClock';
import styles from './Header.module.css';

const SECTION_IDS = navItems.map((item) => item.id);
const NO_SECTIONS: string[] = [];

type HeaderProps = {
  /** Páginas internas: troca o menu por um link de volta ao portfólio. */
  back?: { label: string; href: string };
};

export function Header({ back }: HeaderProps) {
  const { t } = useI18n();
  const active = useActiveSection(back ? NO_SECTIONS : SECTION_IDS);
  const [menuOpen, setMenuOpen] = useState(false);

  // Fecha o menu ao voltar para a largura de desktop.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)');
    const onChange = () => desktop.matches && setMenuOpen(false);
    desktop.addEventListener('change', onChange);
    return () => desktop.removeEventListener('change', onChange);
  }, []);

  // Menu aberto: trava a rolagem da página e fecha com Esc.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href={back ? base : '#inicio'} className={styles.brand} aria-label={t.a11y.home} onClick={closeMenu}>
          <span className={styles.mark} aria-hidden="true" />
          <span className={styles.name}>{profile.name.toUpperCase()}</span>
          <span className={styles.tagline}>— {t.header.tagline}</span>
        </a>

        {back ? (
          <a href={back.href} className={`${styles.back} tap`}>
            <Icon name="arrowLeft" size={14} strokeWidth={2} />
            {back.label}
          </a>
        ) : (
          <nav className={styles.nav} aria-label={t.a11y.mainNav}>
            {navItems.map((item, i) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`${styles.navLink} ${active === item.id ? styles.navActive : ''}`}
                aria-current={active === item.id ? 'location' : undefined}
              >
                <span className={styles.navIndex}>{pad(i + 1)} /</span>
                {t.nav[item.key]}
              </a>
            ))}
          </nav>
        )}

        <div className={styles.actions}>
          <LocalClock className={styles.clock} />
          <p className={styles.status}>
            <span className="live-dot" aria-hidden="true" />
            <span className={styles.statusLong}>{t.header.available}</span>
            <span className={styles.statusShort}>{t.header.availableShort}</span>
          </p>
          <LanguageSwitch />
          {!back && (
            <button
              type="button"
              className={`${styles.menuButton} tap`}
              aria-expanded={menuOpen}
              aria-controls="menu-celular"
              aria-label={menuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <Icon name={menuOpen ? 'close' : 'menu'} size={18} strokeWidth={2} />
            </button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="menu-celular"
            className={styles.mobileMenu}
            aria-label={t.a11y.mainNav}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
          >
            {navItems.map((item, i) => (
              <a key={item.id} href={`#${item.id}`} className={styles.mobileLink} onClick={closeMenu}>
                <span className={styles.navIndex}>{pad(i + 1)} /</span>
                {t.nav[item.key]}
              </a>
            ))}
            <div className={styles.mobileResumes}>
              <span className="label">{t.resume}</span>
              {profile.resumes.map((resume) => (
                <a
                  key={resume.lang}
                  href={resume.href}
                  download={resume.fileName}
                  hrefLang={resume.lang}
                  className="btn btn-outline"
                  aria-label={`${t.a11y.resumeIn} ${t.languageNames[resume.lang]}`}
                  onClick={closeMenu}
                >
                  PDF · {resume.short}
                  <Icon name="download" size={14} strokeWidth={2} />
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

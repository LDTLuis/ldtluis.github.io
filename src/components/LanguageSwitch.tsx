import { useI18n } from '../i18n/LanguageProvider';
import type { Lang } from '../i18n/translations';
import styles from './LanguageSwitch.module.css';

const options: ReadonlyArray<{ value: Lang; label: string; name: string }> = [
  { value: 'pt', label: 'PT', name: 'Português' },
  { value: 'en', label: 'EN', name: 'English' },
];

export function LanguageSwitch() {
  const { lang, setLang, t } = useI18n();

  return (
    <div className={styles.switch} role="group" aria-label={t.a11y.language}>
      {options.map((option) => {
        const selected = option.value === lang;
        return (
          <button
            key={option.value}
            type="button"
            lang={option.value === 'pt' ? 'pt-BR' : 'en'}
            className={`${styles.option} ${selected ? styles.selected : ''} tap`}
            aria-pressed={selected}
            aria-label={option.name}
            onClick={() => setLang(option.value)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

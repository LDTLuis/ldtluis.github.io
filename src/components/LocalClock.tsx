import { useEffect, useState } from 'react';
import { useI18n } from '../i18n/LanguageProvider';

/** Goiás segue o horário de Brasília. */
const TIME_ZONE = 'America/Sao_Paulo';

const format = new Intl.DateTimeFormat('pt-BR', {
  timeZone: TIME_ZONE,
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

/** Hora atual em Goiânia (UTC-03:00), atualizada a cada segundo. */
export function LocalClock({ className = '' }: { className?: string }) {
  const { t } = useI18n();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <span className={className} title={t.a11y.localTime}>
      <span className="sr-only">{t.a11y.localTime}: </span>
      UTC-03:00 <time dateTime={now.toISOString()}>{format.format(now)}</time>
    </span>
  );
}

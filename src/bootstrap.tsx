import { StrictMode, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';

import '@fontsource/archivo-black/400.css';
import '@fontsource/inter/300.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/700.css';
import './styles/global.css';

import { LanguageProvider, type PageTitle } from './i18n/LanguageProvider';

/** Monta uma página do site com fontes, estilos globais e idioma. */
export function mount(page: ReactNode, title?: PageTitle) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <LanguageProvider title={title}>{page}</LanguageProvider>
    </StrictMode>,
  );
}

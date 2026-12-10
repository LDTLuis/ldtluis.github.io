import type { Dictionary } from '../i18n/translations';

/** Endereço base do site: '/' tanto no dev quanto no GitHub Pages. */
export const base = import.meta.env.BASE_URL;

/** Dados pessoais e links. */
export const profile = {
  name: 'Luis Borges',
  fullName: 'Luis Felipe Oliveira Borges',
  email: 'proff0lfob@gmail.com',
  github: 'https://github.com/LDTLuis',
  linkedin: 'https://www.linkedin.com/in/lfobproff',
  site: 'ldtluis.github.io',
  /** Currículo em PDF por idioma (arquivos em public/); o nome do idioma vem de t.languageNames. */
  resumes: [
    { lang: 'pt', short: 'PT', href: `${base}${encodeURIComponent('Currículo Luis Borges.pdf')}`, fileName: 'Currículo Luis Borges.pdf' },
    { lang: 'en', short: 'EN', href: `${base}${encodeURIComponent('CV Luis Borges.pdf')}`, fileName: 'CV Luis Borges.pdf' },
  ] as const,
};

/** Seções da página inicial, na ordem do menu (numeradas 01, 02...). */
export const navItems: ReadonlyArray<{ id: string; key: keyof Dictionary['nav'] }> = [
  { id: 'projetos', key: 'projects' },
  { id: 'competencias', key: 'skills' },
  { id: 'sobre', key: 'about' },
  { id: 'contato', key: 'contact' },
];

/** "1" → "01" */
export const pad = (n: number) => String(n).padStart(2, '0');

/** Integrações do Casa Bali, na ordem do painel do início. */
export const casaBaliIntegrations = ['Mercado Pago', 'Asaas', 'Trinks', 'AWS SNS', 'Google Agenda', 'Resend', 'Cloudinary'];

/** Botão do estudo de caso; o texto fica em t.project.actions[label]. */
export type ProjectAction = {
  label: keyof Dictionary['project']['actions'];
  href: string;
  primary?: boolean;
  /** Abre em nova aba, com o aviso para leitores de tela. */
  external?: boolean;
};

export type ProjectItem = {
  /** Chave dos textos do projeto em t.project.items. */
  id: keyof Dictionary['project']['items'];
  year: number;
  stack: string[];
  image: string | null;
  actions: ProjectAction[];
};

/** Projeto principal: aparece no início e tem estudo de caso próprio. */
export const featuredProject = {
  name: 'Spa Casa Bali',
  url: 'https://spacasabali.com',
  domain: 'spacasabali.com',
  caseStudyUrl: `${base}estudo-de-caso/spa-casa-bali/`,
  year: 2026,
  stack: ['Java 21', 'Spring Boot 4', 'PostgreSQL', 'React 19', 'TypeScript', 'Vite', 'Railway'],
  screenshots: {
    desktop: `${base}projetos/spa-casa-bali-desktop.webp`,
    mobile: `${base}projetos/spa-casa-bali-mobile.webp`,
  },
  /** Telas do estudo de caso; `key` aponta para a legenda em t.caseStudy.gallery. */
  gallery: [
    { key: 'catalog', src: `${base}projetos/spa-casa-bali-catalogo.webp` },
    { key: 'club', src: `${base}projetos/spa-casa-bali-club-de-horas.webp` },
  ] as const,
};

const qaRepo = 'https://github.com/LDTLuis/verzel-store-qa';

/** Índice de projetos, na ordem em que aparecem. */
export const projects: ProjectItem[] = [
  {
    id: 'casaBali',
    year: featuredProject.year,
    stack: ['Java 21', 'Spring Boot 4', 'PostgreSQL', 'React 19', 'TypeScript'],
    image: featuredProject.screenshots.desktop,
    actions: [
      { label: 'visit', href: featuredProject.url, primary: true, external: true },
      { label: 'caseStudy', href: featuredProject.caseStudyUrl },
    ],
  },
  {
    id: 'damiq',
    year: 2026,
    stack: ['Java 21', 'JavaFX', 'Spring', 'Python', 'React', 'PostgreSQL', 'SQLite'],
    image: `${base}projetos/damiq-visao-geral.webp`,
    actions: [{ label: 'caseStudy', href: `${base}estudo-de-caso/damiq/`, primary: true }],
  },
  {
    id: 'qaEcommerce',
    year: 2026,
    stack: ['Playwright', 'TypeScript', 'Gherkin', 'Postman', 'GitHub Actions'],
    image: `${base}projetos/qa-ecommerce-desktop.webp`,
    actions: [
      { label: 'repository', href: qaRepo, primary: true, external: true },
      { label: 'bugs', href: `${qaRepo}/blob/main/docs/04-bugs.md`, external: true },
    ],
  },
  {
    id: 'appRh',
    year: 2025,
    stack: ['Java', 'Spring Boot', 'Spring Security', 'Selenium'],
    image: null,
    actions: [{ label: 'repository', href: 'https://github.com/LDTLuis/AppRH-Java-Spring', primary: true, external: true }],
  },
];

/** "https://github.com/usuario" → "github.com/usuario" */
export function displayUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}

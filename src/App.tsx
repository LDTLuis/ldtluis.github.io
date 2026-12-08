import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { PageFrame } from './components/PageFrame';
import { useI18n } from './i18n/LanguageProvider';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Hero } from './sections/Hero';
import { Project } from './sections/Project';
import { Skills } from './sections/Skills';

export default function App() {
  const { t } = useI18n();

  return (
    // "user": respeita a opção "reduzir movimento" do sistema
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#conteudo">
        {t.a11y.skip}
      </a>
      <PageFrame />
      <Header />
      <main id="conteudo" className="page-main">
        <Hero />
        <Project />
        <Skills />
        <About />
      </main>
      <Contact />
    </MotionConfig>
  );
}

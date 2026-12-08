import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { findEducationPage } from './data/educationPages';
import { href, navigate, useRoute } from './router';
import { CommandPalette } from './components/CommandPalette';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Goals } from './components/Goals';
import { LangProvider, useContent, useLang } from './i18n';
import { Experience } from './components/Experience';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { HYPER_EVENT, triggerHyperMode, useKonami, usePauseOffscreen } from './components/fx/effects';
import { Intro, IntroContext, shouldPlayIntro } from './components/fx/Intro';
import { BackToTop } from './components/fx/Extras';
import { StackLine } from './components/fx/StackLine';
import { AnimatePresence, motion } from 'framer-motion';
import { findExperience, findProject, profile } from './data/profile';
import type { Domain } from './types';
import { scrollToTarget, startSmoothScroll } from './lib/smoothScroll';
import { Colophon } from './components/Colophon';

const ExperiencePage = lazy(() => import('./pages/ExperiencePage').then((m) => ({ default: m.ExperiencePage })));
const ProjectPage = lazy(() => import('./pages/ProjectPage').then((m) => ({ default: m.ProjectPage })));
const EducationPage = lazy(() => import('./pages/EducationPage').then((m) => ({ default: m.EducationPage })));

/** Plain paper, with a whisper of fibre so the large flat areas don't look digital. */
function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-paper">
      {/* Plain opacity rather than a blend mode: a blended full-screen layer is recomposited on every scroll frame. */}
      <div className="grain absolute inset-0 opacity-[0.05]" />
    </div>
  );
}

function HyperToast() {
  const { t } = useLang();
  const [on, setOn] = useState(false);
  useEffect(() => {
    let t = 0;
    const show = () => {
      setOn(true);
      window.clearTimeout(t);
      t = window.setTimeout(() => setOn(false), 6000);
    };
    window.addEventListener(HYPER_EVENT, show);
    return () => {
      window.removeEventListener(HYPER_EVENT, show);
      window.clearTimeout(t);
    };
  }, []);
  return (
    <AnimatePresence>
      {on && (
        <motion.div
          role="status"
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.9 }}
          className="panel fixed bottom-6 left-1/2 z-[90] -translate-x-1/2 rounded-full px-5 py-2.5 font-mono text-sm text-accent shadow-[0_18px_40px_-18px_rgb(27_25_21/0.35)]"
        >
          {t('hyper.toast')}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Portfolio />
    </LangProvider>
  );
}

function Portfolio() {
  const { t } = useLang();
  useKonami(triggerHyperMode);
  usePauseOffscreen();
  useEffect(() => startSmoothScroll(), []);
  const route = useRoute();
  const content = useContent();

  // Tab title and meta description follow the language and the page being viewed.
  useEffect(() => {
    const site = profile.name;
    let title = t('meta.title');
    if (route.name === 'experience') {
      const exp = content.findExperience(route.id);
      if (exp) title = `${exp.role}, ${exp.company.name} | ${site}`;
    } else if (route.name === 'project') {
      const project = content.findProject(route.id);
      if (project) title = `${project.title} | ${site}`;
    } else if (route.name === 'education') {
      const page = findEducationPage(route.id);
      if (page) title = `${page.name} | ${site}`;
    }
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'));
  }, [route, content, t]);
  const [filter, setFilter] = useState<Domain | 'All'>('All');
  const [contactOpen, setContactOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const previousRoute = useRef(route.name);
  // Decided once, on arrival: later visits to home never replay the intro.
  const [playIntro] = useState(shouldPlayIntro);
  const [revealed, setRevealed] = useState(!playIntro);
  const reveal = useCallback(() => setRevealed(true), []);

  const openContact = useCallback(() => setContactOpen(true), []);
  const closeContact = useCallback(() => setContactOpen(false), []);
  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);
  const openExperience = useCallback((id: string) => navigate(href.experience(id)), []);
  const openProject = useCallback((id: string) => navigate(href.project(id)), []);
  const filterProjects = useCallback((domain: Domain | 'All') => {
    setFilter(domain);
    navigate(href.section('projects'));
  }, []);

  // Scroll management between the home page and detail pages.
  useLayoutEffect(() => {
    const fromPage = previousRoute.current !== 'home';
    previousRoute.current = route.name;
    if (route.name !== 'home') {
      scrollToTarget(0, true);
      return;
    }
    if (route.anchor) {
      const el = document.getElementById(route.anchor);
      if (el) scrollToTarget(el, fromPage);
    } else if (fromPage) {
      scrollToTarget(0, true);
    }
  }, [route]);

  const page = (() => {
    if (route.name === 'experience') {
      if (findExperience(route.id)) return <ExperiencePage key={route.id} id={route.id} />;
    }
    if (route.name === 'project') {
      if (findProject(route.id)) return <ProjectPage key={route.id} id={route.id} />;
    }
    if (route.name === 'education' && findEducationPage(route.id)) return <EducationPage key={route.id} id={route.id} />;
    return null;
  })();

  // Ctrl/Cmd + K toggles the command palette from anywhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <IntroContext.Provider value={revealed}>
      {playIntro && <Intro onReveal={reveal} />}
      <button
        type="button"
        onClick={() => document.getElementById('main')?.focus()}
        className="sr-only z-50 rounded-lg bg-white px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {t('skip')}
      </button>
      <Backdrop />
      <HyperToast />
      <Navbar key={route.name} onHome={route.name === 'home'} onFilter={filterProjects} onOpenExperience={openExperience} onFocusProject={openProject} onContact={openContact} onPalette={openPalette} />
      <main id="main" tabIndex={-1} className="outline-none">
        {page ? (
          <Suspense fallback={<div className="min-h-screen" />}>
            {/* Detail pages come in like a turned page: a short rise and fade. */}
            <motion.div key={page.key} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
              {page}
            </motion.div>
          </Suspense>
        ) : (
          <>
            <Hero onContact={openContact} />
            <StackLine />
            <Experience />
            <Projects filter={filter} onFilter={setFilter} />
            <Skills />
            <Education />
            <Goals onContact={openContact} />
          </>
        )}
      </main>
      <CommandPalette open={paletteOpen} onClose={closePalette} onOpenExperience={openExperience} onFocusProject={openProject} onContact={openContact} />
      <BackToTop />
      {/* The page closes on night-blue stock: contact, then the colophon. */}
      <div className="theme-night">
        <Contact open={contactOpen} onOpen={openContact} onClose={closeContact} />
        <Colophon onPalette={openPalette} />
      </div>
    </IntroContext.Provider>
  );
}

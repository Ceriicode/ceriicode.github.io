import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { Locale, ProjectItem, ResolvedTheme, ThemePreference } from './types/portfolio';
import { UI_COPY } from './data/site';
import { LEGAL_COPY, type LegalTab } from './data/legal';
import { CursorGlow } from './components/CursorGlow';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { DisciplinesSection } from './components/DisciplinesSection';
import { ManifestoSection } from './components/ManifestoSection';
import { ContactFooter } from './components/ContactFooter';
import { ProjectModal } from './components/ProjectModal';
import { CommandPalette } from './components/CommandPalette';
import { LegalModal } from './components/LegalModal';
import { PrivacyBanner } from './components/PrivacyBanner';
import { VideoShowcaseModal, type ActiveVideoState } from './components/VideoShowcaseModal';
import { Toast } from './components/Toast';

export function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    try {
      const saved = window.localStorage.getItem('ceriicode-locale');
      return saved === 'en' ? 'en' : 'tr';
    } catch {
      return 'tr';
    }
  });

  const [themePref, setThemePref] = useState<ThemePreference>(() => {
    try {
      const saved = window.localStorage.getItem('ceriicode-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore storage restrictions
    }
    return 'system';
  });

  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(() => {
    if (typeof window === 'undefined') return 'dark';
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });

  const resolvedTheme: ResolvedTheme = themePref === 'system' ? systemTheme : themePref;

  const [privacyAck, setPrivacyAck] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('ceriicode-privacy-ack') === '1';
    } catch {
      return false;
    }
  });

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeVideo, setActiveVideo] = useState<ActiveVideoState | null>(null);
  const [legalTab, setLegalTab] = useState<LegalTab | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  const handleSetLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      setLocale(next);
      try {
        window.localStorage.setItem('ceriicode-locale', next);
      } catch {
        // ignore storage restrictions
      }
      showToast(UI_COPY[next].contact.toastLangSwitched);
    },
    [locale, showToast]
  );

  const handleToggleLocale = useCallback(() => {
    handleSetLocale(locale === 'tr' ? 'en' : 'tr');
  }, [locale, handleSetLocale]);

  const handleToggleTheme = useCallback(() => {
    const next: ResolvedTheme = resolvedTheme === 'dark' ? 'light' : 'dark';
    setThemePref(next);
    try {
      window.localStorage.setItem('ceriicode-theme', next);
    } catch {
      // ignore storage restrictions
    }
    const label =
      next === 'light'
        ? locale === 'tr'
          ? 'Aydınlık tema aktif'
          : 'Light theme active'
        : locale === 'tr'
          ? 'Karanlık tema aktif'
          : 'Dark theme active';
    showToast(label);
  }, [resolvedTheme, locale, showToast]);

  const handleAcceptPrivacy = useCallback(() => {
    setPrivacyAck(true);
    try {
      window.localStorage.setItem('ceriicode-privacy-ack', '1');
    } catch {
      // ignore storage restrictions
    }
  }, []);

  const handleClearLocalData = useCallback(() => {
    try {
      window.localStorage.removeItem('ceriicode-locale');
      window.localStorage.removeItem('ceriicode-theme');
      window.localStorage.removeItem('ceriicode-privacy-ack');
    } catch {
      // ignore storage restrictions
    }
    setThemePref('system');
    setPrivacyAck(false);
    showToast(LEGAL_COPY[locale].resetStorageDone);
  }, [locale, showToast]);

  const handleCopyEmail = useCallback(
    (email: string) => {
      const done = () => showToast(`${UI_COPY[locale].contact.toastCopied}: ${email}`);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done).catch(() => {
          const ta = document.createElement('textarea');
          ta.value = email;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          done();
        });
      } else {
        done();
      }
    },
    [locale, showToast]
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const onChange = (e: MediaQueryListEvent) => {
      setSystemTheme(e.matches ? 'light' : 'dark');
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add(resolvedTheme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', resolvedTheme === 'light' ? '#f6f2ea' : '#09090b');
    }
  }, [resolvedTheme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="film-grain relative min-h-screen bg-[#09090b] text-[#f4f0e8]">
        <CursorGlow />

        <Navbar
          locale={locale}
          resolvedTheme={resolvedTheme}
          onToggleTheme={handleToggleTheme}
          onToggleLocale={handleSetLocale}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        <main id="main-content" className="relative z-10">
          <Hero
            locale={locale}
            resolvedTheme={resolvedTheme}
            onOpenPalette={() => setPaletteOpen(true)}
          />
          <ProjectsSection
            locale={locale}
            onSelectProject={setSelectedProject}
            onPlayVideo={setActiveVideo}
            onNotify={showToast}
          />
          <DisciplinesSection locale={locale} />
          <ManifestoSection locale={locale} />
        </main>

        <ContactFooter
          locale={locale}
          onCopyEmail={handleCopyEmail}
          onOpenLegal={setLegalTab}
          onNotify={showToast}
        />

        <ProjectModal
          project={selectedProject}
          locale={locale}
          onClose={() => setSelectedProject(null)}
          onSelectProject={setSelectedProject}
          onPlayVideo={setActiveVideo}
        />

        <VideoShowcaseModal
          active={activeVideo}
          locale={locale}
          onClose={() => setActiveVideo(null)}
        />

        <LegalModal
          activeTab={legalTab}
          locale={locale}
          onChangeTab={setLegalTab}
          onClose={() => setLegalTab(null)}
          onClearLocalData={handleClearLocalData}
        />

        <CommandPalette
          open={paletteOpen}
          locale={locale}
          resolvedTheme={resolvedTheme}
          onClose={() => setPaletteOpen(false)}
          onSelectProject={setSelectedProject}
          onToggleLocale={handleToggleLocale}
          onToggleTheme={handleToggleTheme}
          onCopyEmail={handleCopyEmail}
          onOpenLegal={setLegalTab}
        />

        <PrivacyBanner
          visible={!privacyAck && !legalTab && !selectedProject && !activeVideo && !paletteOpen}
          locale={locale}
          onAccept={handleAcceptPrivacy}
          onOpenLegal={setLegalTab}
        />

        <Toast message={toastMessage} />
      </div>
    </MotionConfig>
  );
}

export default App;

import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { Locale, ProjectItem, ResolvedTheme, ThemePreference } from './types/portfolio';
import { UI_COPY } from './data/site';
import { PROJECTS } from './data/projects';
import { LEGAL_COPY, type LegalTab } from './data/legal';
import { CursorGlow } from './components/CursorGlow';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { DisciplinesSection } from './components/DisciplinesSection';
import { ManifestoSection } from './components/ManifestoSection';
import { ProcessFaqSection } from './components/ProcessFaqSection';
import { ContactFooter } from './components/ContactFooter';
import { PrivacyBanner } from './components/PrivacyBanner';
import { Toast } from './components/Toast';
import type { ActiveVideoState } from './components/VideoShowcaseModal';

const ProjectModal = lazy(() =>
  import('./components/ProjectModal').then((m) => ({ default: m.ProjectModal }))
);
const VideoShowcaseModal = lazy(() =>
  import('./components/VideoShowcaseModal').then((m) => ({ default: m.VideoShowcaseModal }))
);
const LegalModal = lazy(() =>
  import('./components/LegalModal').then((m) => ({ default: m.LegalModal }))
);
const CommandPalette = lazy(() =>
  import('./components/CommandPalette').then((m) => ({ default: m.CommandPalette }))
);

const PROJECT_ALIASES: Record<string, string> = {
  randevupro: 'randevupro',
  ajandam: 'ajandam',
  noter: 'noter-ruhsat-qr',
  'noter-qr': 'noter-ruhsat-qr',
  'ruhsat-qr': 'noter-ruhsat-qr',
  denetim: 'dijital-denetim-analiz',
  guvenlik: 'dijital-denetim-analiz',
  mobil: 'ceriicode-mobil-oyunlar',
  itch: 'ceriicode-itch-koleksiyonu',
  'ozel-projeler': 'ozel-gunler-kisiye-ozel-oyunlar',
  ozel: 'ozel-gunler-kisiye-ozel-oyunlar',
};

function findProjectFromLocation(): ProjectItem | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  let key = (params.get('proje') || params.get('project') || '').trim().toLowerCase();
  if (!key && window.location.hash.startsWith('#proje/')) {
    key = decodeURIComponent(window.location.hash.slice('#proje/'.length)).trim().toLowerCase();
  }
  if (!key) return null;
  const mapped = PROJECT_ALIASES[key] ?? key;
  return PROJECTS.find((p) => p.id.toLowerCase() === mapped || p.slug.toLowerCase() === mapped) ?? null;
}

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

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(() =>
    findProjectFromLocation()
  );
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

  const handleSelectProject = useCallback((project: ProjectItem | null) => {
    setSelectedProject(project);
    try {
      const url = new URL(window.location.href);
      if (project) {
        url.searchParams.set('proje', project.id);
      } else {
        url.searchParams.delete('proje');
        url.searchParams.delete('project');
      }
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
    } catch {
      // ignore history errors in sandboxed iframes
    }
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

  const copyToClipboard = useCallback(
    (text: string, feedbackMsg: string) => {
      const done = () => showToast(feedbackMsg);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(() => {
          const ta = document.createElement('textarea');
          ta.value = text;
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
    [showToast]
  );

  const handleCopyEmail = useCallback(
    (email: string) => {
      copyToClipboard(email, `${UI_COPY[locale].contact.toastCopied}: ${email}`);
    },
    [locale, copyToClipboard]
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
            onSelectProject={handleSelectProject}
            onPlayVideo={setActiveVideo}
            onNotify={showToast}
          />
          <DisciplinesSection locale={locale} />
          <ManifestoSection locale={locale} />
          <ProcessFaqSection locale={locale} />
        </main>

        <ContactFooter
          locale={locale}
          onCopyEmail={handleCopyEmail}
          onOpenLegal={setLegalTab}
          onNotify={showToast}
        />

        <Suspense fallback={null}>
          {selectedProject && (
            <ProjectModal
              project={selectedProject}
              locale={locale}
              onClose={() => handleSelectProject(null)}
              onSelectProject={handleSelectProject}
              onPlayVideo={setActiveVideo}
              onCopyText={copyToClipboard}
            />
          )}

          {activeVideo && (
            <VideoShowcaseModal
              active={activeVideo}
              locale={locale}
              onClose={() => setActiveVideo(null)}
            />
          )}

          {legalTab && (
            <LegalModal
              activeTab={legalTab}
              locale={locale}
              onChangeTab={setLegalTab}
              onClose={() => setLegalTab(null)}
              onClearLocalData={handleClearLocalData}
            />
          )}

          {paletteOpen && (
            <CommandPalette
              open={paletteOpen}
              locale={locale}
              resolvedTheme={resolvedTheme}
              onClose={() => setPaletteOpen(false)}
              onSelectProject={handleSelectProject}
              onToggleLocale={handleToggleLocale}
              onToggleTheme={handleToggleTheme}
              onCopyEmail={handleCopyEmail}
              onOpenLegal={setLegalTab}
            />
          )}
        </Suspense>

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

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';
import type { Locale, ResolvedTheme } from '../types/portfolio';
import { SITE_CONFIG, UI_COPY } from '../data/site';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  locale: Locale;
  resolvedTheme: ResolvedTheme;
  onToggleTheme: () => void;
  onToggleLocale: (next: Locale) => void;
  onOpenPalette: () => void;
}

const SECTION_IDS = ['work', 'disciplines', 'approach', 'contact'] as const;

export function Navbar({
  locale,
  resolvedTheme,
  onToggleTheme,
  onToggleLocale,
  onOpenPalette,
}: NavbarProps) {
  const copy = UI_COPY[locale].nav;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [timeStr, setTimeStr] = useState('');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 180;
      let current = '';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('tr-TR', {
          timeZone: SITE_CONFIG.timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(now);
        setTimeStr(`${formatted} TRT`);
      } catch {
        setTimeStr('IST');
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 15000);
    return () => window.clearInterval(id);
  }, []);

  const navLinks = [
    { id: 'work', href: '#work', index: '01', label: copy.work },
    { id: 'disciplines', href: '#disciplines', index: '02', label: copy.disciplines },
    { id: 'approach', href: '#approach', index: '03', label: copy.approach },
    { id: 'contact', href: '#contact', index: '04', label: copy.contact },
  ];

  const themeLabel =
    resolvedTheme === 'dark'
      ? locale === 'tr'
        ? 'Aydınlık temaya geç'
        : 'Switch to light theme'
      : locale === 'tr'
        ? 'Karanlık temaya geç'
        : 'Switch to dark theme';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled || mobileOpen
          ? 'border-b border-[#f4f0e8]/10 bg-[#09090b]/86 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#f4f0e8] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#09090b]"
      >
        {copy.skipToContent}
      </a>

      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="absolute inset-x-0 top-0 h-[1.5px] origin-left bg-gradient-to-r from-[#d89b5b]/60 via-[#d89b5b] to-[#f4f0e8]"
      />

      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-8 lg:px-10">
        {/* Brand Identity */}
        <a
          href="#top"
          className="group flex min-h-[44px] items-center gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#d89b5b]"
        >
          <BrandMark className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="text-[13px] font-semibold tracking-[-0.01em] text-[#f4f0e8]">
              {SITE_CONFIG.personName}
            </span>
            <span className="mt-1 font-mono-tech text-[10px] tracking-[0.18em] text-[#a19c93]">
              {SITE_CONFIG.studioName.toUpperCase()}
              {timeStr ? (
                <span className="ml-2 hidden text-[#65625b] sm:inline">· {timeStr}</span>
              ) : null}
            </span>
          </div>
        </a>

        {/* Center Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'true' : undefined}
                className={`group flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] transition-colors ${
                  isActive
                    ? 'bg-[#f4f0e8]/[0.07] text-[#f4f0e8]'
                    : 'text-[#a19c93] hover:bg-[#f4f0e8]/[0.04] hover:text-[#f4f0e8]'
                }`}
              >
                <span
                  className={`font-mono-tech text-[10px] transition-colors ${
                    isActive ? 'text-[#d89b5b]' : 'text-[#65625b] group-hover:text-[#d89b5b]'
                  }`}
                >
                  {item.index}
                </span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Theme + Language + Command + Mobile Menu */}
        <div className="flex items-center gap-2">
          {/* Light / Dark Theme Switch */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#f4f0e8]/12 bg-[#101014]/90 text-[#f4f0e8] transition-all hover:border-[#d89b5b]/60 hover:text-[#d89b5b]"
          >
            {resolvedTheme === 'dark' ? (
              <Sun className="h-4 w-4 text-[#d89b5b]" />
            ) : (
              <Moon className="h-4 w-4 text-[#a8611e]" />
            )}
          </button>

          {/* TR / EN Segmented Switch */}
          <div
            role="group"
            aria-label="Language switch"
            className="flex items-center rounded-full border border-[#f4f0e8]/10 bg-[#101014]/90 p-0.5"
          >
            {(['tr', 'en'] as const).map((lang) => {
              const active = locale === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onToggleLocale(lang)}
                  className={`relative min-h-[32px] min-w-[34px] rounded-full px-2.5 py-1 font-mono-tech text-[11px] tracking-[0.12em] uppercase transition-colors ${
                    active ? 'text-[#09090b]' : 'text-[#a19c93] hover:text-[#f4f0e8]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="locale-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#f4f0e8]"
                    />
                  )}
                  <span className="relative z-10">{lang}</span>
                </button>
              );
            })}
          </div>

          {/* ⌘K Trigger */}
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden items-center gap-2 rounded-full border border-[#f4f0e8]/12 bg-[#101014]/90 px-3 py-1.5 text-xs text-[#a19c93] transition-all hover:border-[#d89b5b]/45 hover:text-[#f4f0e8] sm:flex"
            aria-label={`${copy.command} (⌘K)`}
          >
            <Command className="h-3.5 w-3.5 text-[#d89b5b]" />
            <span className="hidden lg:inline">{copy.command}</span>
            <kbd className="rounded border border-[#f4f0e8]/12 bg-[#09090b] px-1.5 py-0.5 font-mono-tech text-[10px] text-[#a19c93]">
              ⌘K
            </kbd>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#f4f0e8]/12 bg-[#101014] text-[#f4f0e8] md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#f4f0e8]/10 bg-[#09090b]/98 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-5">
              {navLinks.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[48px] items-center justify-between rounded-xl px-3.5 py-3 text-base transition-colors ${
                      isActive
                        ? 'bg-[#f4f0e8]/[0.07] text-[#f4f0e8]'
                        : 'text-[#d6d1c8] hover:bg-[#f4f0e8]/[0.04]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono-tech text-xs text-[#d89b5b]">{item.index}</span>
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPalette();
                }}
                className="mt-2 flex min-h-[48px] items-center justify-between rounded-xl border border-[#f4f0e8]/10 bg-[#101014] px-3.5 py-3 text-sm text-[#a19c93]"
              >
                <span className="flex items-center gap-2">
                  <Command className="h-4 w-4 text-[#d89b5b]" />
                  {copy.command}
                </span>
                <span className="font-mono-tech text-[11px] text-[#65625b]">⌘K</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

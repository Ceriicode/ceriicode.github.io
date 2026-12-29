import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUp,
  Compass,
  Copy,
  FolderKanban,
  Globe,
  Moon,
  Search,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';
import type { Locale, ProjectItem, ResolvedTheme } from '../types/portfolio';
import type { LegalTab } from '../data/legal';
import { SITE_CONFIG, UI_COPY } from '../data/site';
import { PROJECTS } from '../data/projects';

interface CommandPaletteProps {
  open: boolean;
  locale: Locale;
  resolvedTheme: ResolvedTheme;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onToggleLocale: () => void;
  onToggleTheme: () => void;
  onCopyEmail: (email: string) => void;
  onOpenLegal: (tab: LegalTab) => void;
}

interface PaletteCommand {
  id: string;
  group: 'nav' | 'projects' | 'actions';
  label: string;
  meta?: string;
  keywords: string;
  icon: 'nav' | 'project' | 'lang' | 'theme' | 'copy' | 'legal' | 'top';
  run: () => void;
}

export function CommandPalette({
  open,
  locale,
  resolvedTheme,
  onClose,
  onSelectProject,
  onToggleLocale,
  onToggleTheme,
  onCopyEmail,
  onOpenLegal,
}: CommandPaletteProps) {
  const copy = UI_COPY[locale].palette;
  const navCopy = UI_COPY[locale].nav;
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<PaletteCommand[]>(() => {
    const jumpTo = (selector: string) => {
      onClose();
      const target = document.querySelector(selector);
      target?.scrollIntoView({ behavior: 'smooth' });
    };

    const navCommands: PaletteCommand[] = [
      {
        id: 'nav-work',
        group: 'nav',
        label: navCopy.work,
        meta: '01',
        keywords: 'work projects calismalar projeler',
        icon: 'nav',
        run: () => jumpTo('#work'),
      },
      {
        id: 'nav-disciplines',
        group: 'nav',
        label: navCopy.disciplines,
        meta: '02',
        keywords: 'disciplines stack skills disiplinler teknoloji',
        icon: 'nav',
        run: () => jumpTo('#disciplines'),
      },
      {
        id: 'nav-approach',
        group: 'nav',
        label: navCopy.approach,
        meta: '03',
        keywords: 'approach about manifesto hakkimda yaklasim',
        icon: 'nav',
        run: () => jumpTo('#approach'),
      },
      {
        id: 'nav-contact',
        group: 'nav',
        label: navCopy.contact,
        meta: '04',
        keywords: 'contact email iletisim mail',
        icon: 'nav',
        run: () => jumpTo('#contact'),
      },
    ];

    const projectCommands: PaletteCommand[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'projects',
      label: p.title[locale],
      meta: p.index,
      keywords: `${p.title.tr} ${p.title.en} ${p.stack.join(' ')} ${p.category}`,
      icon: 'project',
      run: () => {
        onClose();
        onSelectProject(p);
      },
    }));

    const actionCommands: PaletteCommand[] = [
      {
        id: 'act-theme',
        group: 'actions',
        label: copy.actionTheme,
        meta: resolvedTheme === 'dark' ? 'LIGHT' : 'DARK',
        keywords: 'theme tema dark light aydinlik karanlik mode',
        icon: 'theme',
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'act-lang',
        group: 'actions',
        label: copy.actionLang,
        meta: locale === 'tr' ? 'EN' : 'TR',
        keywords: 'language dil english turkce tr en',
        icon: 'lang',
        run: () => {
          onToggleLocale();
          onClose();
        },
      },
      {
        id: 'act-copy-studio',
        group: 'actions',
        label: copy.actionCopyStudio,
        meta: 'MAIL',
        keywords: 'copy email ceriicode mail kopyala',
        icon: 'copy',
        run: () => {
          onCopyEmail(SITE_CONFIG.emails.studio.address);
          onClose();
        },
      },
      {
        id: 'act-copy-games',
        group: 'actions',
        label: copy.actionCopyGames,
        meta: 'GAMES',
        keywords: 'copy games email ceriicodegames oyun',
        icon: 'copy',
        run: () => {
          onCopyEmail(SITE_CONFIG.emails.games.address);
          onClose();
        },
      },
      {
        id: 'act-legal',
        group: 'actions',
        label: copy.actionLegal,
        meta: 'KVKK',
        keywords: 'kvkk privacy cookie security gizlilik cerez guvenlik',
        icon: 'legal',
        run: () => {
          onClose();
          onOpenLegal('kvkk');
        },
      },
      {
        id: 'act-top',
        group: 'actions',
        label: copy.actionTop,
        meta: 'TOP',
        keywords: 'top up yukari bas',
        icon: 'top',
        run: () => {
          onClose();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
      },
    ];

    return [...navCommands, ...projectCommands, ...actionCommands];
  }, [
    locale,
    resolvedTheme,
    navCopy,
    copy,
    onClose,
    onSelectProject,
    onToggleLocale,
    onToggleTheme,
    onCopyEmail,
    onOpenLegal,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.keywords.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 25);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  const renderIcon = (icon: PaletteCommand['icon']) => {
    switch (icon) {
      case 'nav':
        return <Compass className="h-4 w-4" />;
      case 'project':
        return <FolderKanban className="h-4 w-4" />;
      case 'lang':
        return <Globe className="h-4 w-4" />;
      case 'theme':
        return resolvedTheme === 'dark' ? (
          <Sun className="h-4 w-4" />
        ) : (
          <Moon className="h-4 w-4" />
        );
      case 'copy':
        return <Copy className="h-4 w-4" />;
      case 'legal':
        return <ShieldCheck className="h-4 w-4" />;
      case 'top':
        return <ArrowUp className="h-4 w-4" />;
    }
  };

  const groups: Array<{ key: PaletteCommand['group']; title: string }> = [
    { key: 'nav', title: copy.groupNav },
    { key: 'projects', title: copy.groupProjects },
    { key: 'actions', title: copy.groupActions },
  ];

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh] sm:pt-[15vh]"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#050507]/75 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-[#f4f0e8]/14 bg-[#0f0f14] shadow-[0_24px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Input Header */}
            <div className="flex items-center gap-3 border-b border-[#f4f0e8]/10 px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[#d89b5b]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.placeholder}
                className="w-full bg-transparent text-sm text-[#f4f0e8] placeholder-[#65625b] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label={copy.hintClose}
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#f4f0e8]/10 text-[#a19c93] hover:text-[#f4f0e8]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-12 text-center text-sm text-[#65625b]">{copy.noResults}</div>
              ) : (
                groups.map((grp) => {
                  const items = filtered.filter((c) => c.group === grp.key);
                  if (!items.length) return null;
                  return (
                    <div key={grp.key} className="mb-2 last:mb-0">
                      <p className="px-3 py-2 font-mono-tech text-[10px] tracking-[0.2em] text-[#65625b] uppercase">
                        {grp.title}
                      </p>
                      <div className="space-y-0.5">
                        {items.map((cmd) => {
                          const flatIndex = filtered.findIndex((x) => x.id === cmd.id);
                          const isActive = flatIndex === activeIndex;
                          return (
                            <button
                              key={cmd.id}
                              type="button"
                              onMouseEnter={() => setActiveIndex(flatIndex)}
                              onClick={cmd.run}
                              className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                                isActive
                                  ? 'bg-[#d89b5b]/15 text-[#f4f0e8]'
                                  : 'text-[#a19c93] hover:text-[#f4f0e8]'
                              }`}
                            >
                              <span className="flex items-center gap-3">
                                <span className={isActive ? 'text-[#d89b5b]' : 'text-[#65625b]'}>
                                  {renderIcon(cmd.icon)}
                                </span>
                                <span>{cmd.label}</span>
                              </span>

                              <span className="flex items-center gap-2">
                                {cmd.meta && (
                                  <span className="font-mono-tech text-[10px] text-[#65625b]">
                                    {cmd.meta}
                                  </span>
                                )}
                                {isActive && <ArrowRight className="h-3.5 w-3.5 text-[#d89b5b]" />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-[#f4f0e8]/10 bg-[#0b0b0f] px-4 py-2.5 font-mono-tech text-[10px] text-[#65625b]">
              <div className="flex items-center gap-4">
                <span>↑↓ {copy.hintNavigate}</span>
                <span>↵ {copy.hintSelect}</span>
              </div>
              <span>ESC {copy.hintClose}</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

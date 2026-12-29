import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Maximize2, Play, X } from 'lucide-react';
import type { GameEntry, GamePlatform, Locale } from '../types/portfolio';
import { GAMES_CATALOG } from '../data/games';
import { UI_COPY } from '../data/site';
import { useIsMobile } from '../hooks/useViewport';
import {
  AppleIcon,
  GooglePlayIcon,
  ItchIoIcon,
  SpecialSparkIcon,
} from './PlatformIcons';
import type { ActiveVideoState } from './VideoShowcaseModal';

interface GamesCatalogProps {
  locale: Locale;
  onNotify: (msg: string) => void;
  onPlayVideo: (video: ActiveVideoState) => void;
}

export function GamesCatalog({ locale, onNotify, onPlayVideo }: GamesCatalogProps) {
  const copy = UI_COPY[locale].work;
  const [platform, setPlatform] = useState<GamePlatform>('google-play');
  const [previewGame, setPreviewGame] = useState<GameEntry | null>(null);
  const isMobile = useIsMobile();

  const items = GAMES_CATALOG.filter((g) => g.platform === platform);

  useEffect(() => {
    if (!previewGame) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewGame(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewGame]);

  const tabs: Array<{
    id: GamePlatform;
    label: string;
    subtitle: string;
    accentRing: string;
    renderEmblem: () => React.ReactNode;
  }> = [
    {
      id: 'google-play',
      label: copy.gamesTabPlay,
      subtitle: 'Android',
      accentRing: 'ring-[#32D74B]/50 border-[#32D74B]/60',
      renderEmblem: () => <GooglePlayIcon className="h-5 w-5 shrink-0" />,
    },
    {
      id: 'app-store',
      label: copy.gamesTabAppStore,
      subtitle: 'iPhone & iPad',
      accentRing: 'ring-[#d89b5b]/50 border-[#d89b5b]/60',
      renderEmblem: () => <AppleIcon className="h-5 w-5 shrink-0" />,
    },
    {
      id: 'itch',
      label: copy.gamesTabItch,
      subtitle: 'Web / Indie',
      accentRing: 'ring-[#FA5C5C]/50 border-[#FA5C5C]/60',
      renderEmblem: () => <ItchIoIcon className="h-5 w-5 shrink-0" />,
    },
    {
      id: 'special',
      label: copy.gamesTabSpecial,
      subtitle: locale === 'tr' ? 'Hediye & Özel' : 'Bespoke',
      accentRing: 'ring-[#E08B7A]/50 border-[#E08B7A]/60',
      renderEmblem: () => <SpecialSparkIcon className="h-5 w-5 shrink-0" />,
    },
  ];

  const previewCover = previewGame
    ? isMobile
      ? (previewGame.imageMobile ?? previewGame.imageDesktop)
      : (previewGame.imageDesktop ?? previewGame.imageMobile)
    : undefined;

  return (
    <div id="games-catalog" className="mt-20 rounded-2xl border border-[#f4f0e8]/12 bg-[#0d0d12] p-5 sm:p-9">
      {/* Header + 4 Prominent Brand-Emblem Platform Tabs */}
      <div className="flex flex-col gap-6 border-b border-[#f4f0e8]/10 pb-7">
        <div className="max-w-2xl">
          <p className="font-mono-tech text-[10px] tracking-[0.22em] text-[#d89b5b] uppercase">
            {copy.gamesKicker}
          </p>
          <h3 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-[#f4f0e8] sm:text-3xl">
            {copy.gamesTitle}{' '}
            <span className="font-serif-editorial font-normal italic text-[#d89b5b]">
              {copy.gamesTitleAccent}
            </span>
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#a19c93]">{copy.gamesSubtitle}</p>
        </div>

        {/* Prominent 4-Tab Platform Switcher with Real Store Emblems */}
        <div
          role="tablist"
          aria-label="Platform catalog tabs"
          className="grid grid-cols-2 gap-2.5 lg:grid-cols-4"
        >
          {tabs.map((tab) => {
            const active = platform === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setPlatform(tab.id)}
                className={`group relative flex min-h-[76px] flex-col items-start justify-center gap-2 rounded-2xl border px-3.5 py-3 text-left transition-all duration-300 sm:min-h-[64px] sm:flex-row sm:items-center sm:justify-start sm:gap-3.5 sm:px-4 ${
                  active
                    ? `${tab.accentRing} bg-[#14141b] ring-1 shadow-[0_12px_34px_rgba(0,0,0,0.32)]`
                    : 'border-[#f4f0e8]/10 bg-[#09090b]/70 hover:border-[#f4f0e8]/25 hover:bg-[#111116]'
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10 ${
                    active
                      ? 'border-[#d89b5b]/45 bg-[#09090b] text-[#f4f0e8]'
                      : 'border-[#f4f0e8]/10 bg-[#101014] text-[#a19c93]'
                  }`}
                >
                  {tab.renderEmblem()}
                </div>
                <div className="min-w-0">
                  <p
                    className={`text-[13px] leading-snug font-semibold transition-colors sm:text-sm ${
                      active ? 'text-[#f4f0e8]' : 'text-[#d6d1c8] group-hover:text-[#f4f0e8]'
                    }`}
                  >
                    {tab.label}
                  </p>
                  <p className="mt-0.5 font-mono-tech text-[10px] tracking-[0.12em] text-[#a19c93] uppercase">
                    {tab.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* App Store Release Prep Notice */}
      {platform === 'app-store' && (
        <div className="mt-6 flex items-center gap-3 rounded-xl border border-[#d89b5b]/25 bg-[#d89b5b]/[0.06] px-4 py-3 text-xs text-[#d6d1c8]">
          <AppleIcon className="h-4 w-4 shrink-0 text-[#d89b5b]" />
          <p>
            {locale === 'tr'
              ? 'iPhone ve iPad ekran görüntülerini büyütmek için herhangi bir kart görseline tıklayabilirsin — imzalı paketler App Store Connect yayın sürecinde.'
              : 'Click any card screenshot to inspect full-size iPhone & iPad previews — signed builds are in App Store Connect release prep.'}
          </p>
        </div>
      )}

      {/* Cards Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={platform}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((game) => {
            const isLive = game.status === 'live' && Boolean(game.href);
            const coverSrc = isMobile
              ? (game.imageMobile ?? game.imageDesktop)
              : (game.imageDesktop ?? game.imageMobile);

            return (
              <div
                key={game.id}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#f4f0e8]/10 bg-[#111116] text-left transition-all duration-300 hover:border-[#d89b5b]/50 hover:bg-[#15151c]"
              >
                <div>
                  {coverSrc && (
                    <button
                      type="button"
                      onClick={() => setPreviewGame(game)}
                      aria-label={`${game.title[locale]} — ${locale === 'tr' ? 'Ekran görüntüsünü büyüt' : 'Preview screenshot'}`}
                      className={`media-stage-dark relative block w-full overflow-hidden border-b border-[#f4f0e8]/10 bg-[#09090b] text-left ${
                        isMobile ? 'aspect-[4/5]' : 'aspect-[16/10]'
                      }`}
                    >
                      <img
                        src={coverSrc}
                        alt={game.title[locale]}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090b]/75 via-transparent to-transparent"
                      />
                      <span className="media-overlay-badge absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full border border-[#f4f0e8]/20 bg-[#09090b]/82 px-2.5 py-0.5 font-mono-tech text-[9px] tracking-[0.1em] text-[#f4f0e8] backdrop-blur-md transition-colors group-hover:border-[#d89b5b]/60 group-hover:text-[#d89b5b]">
                        <Maximize2 className="h-2.5 w-2.5" />
                        <span>{locale === 'tr' ? 'ÖNİZLE' : 'PREVIEW'}</span>
                      </span>
                      <span className="media-overlay-badge absolute right-2.5 bottom-2.5 rounded-full border border-[#f4f0e8]/20 bg-[#09090b]/80 px-2 py-0.5 font-mono-tech text-[9px] tracking-[0.12em] text-[#f4f0e8] backdrop-blur-md">
                        {isMobile ? 'MOBİL 4:5' : 'PC 16:10'}
                      </span>
                    </button>
                  )}

                  <div className="p-5 pb-0">
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#d89b5b] uppercase">
                        {game.genre[locale]}
                      </span>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 font-mono-tech text-[9px] tracking-[0.12em] uppercase ${
                          isLive
                            ? 'border-emerald-400/30 bg-emerald-500/12 text-emerald-300'
                            : 'border-[#d89b5b]/35 bg-[#d89b5b]/12 text-[#d89b5b]'
                        }`}
                      >
                        {isLive ? (locale === 'tr' ? 'Yayında' : 'Live') : 'iOS'}
                      </span>
                    </div>

                    <h4 className="mt-2.5 text-base font-semibold tracking-[-0.015em] text-[#f4f0e8] transition-colors group-hover:text-[#d89b5b]">
                      {game.title[locale]}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#a19c93]">
                      {game.summary[locale]}
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-3 border-t border-[#f4f0e8]/8 p-5 pt-3.5">
                  <div className="flex flex-wrap gap-1.5">
                    {game.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[#f4f0e8]/10 bg-[#09090b]/80 px-1.5 py-0.5 font-mono-tech text-[10px] text-[#7c7870]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {game.video ? (
                      <button
                        type="button"
                        onClick={() =>
                          onPlayVideo({
                            title: game.title[locale],
                            subtitle: copy.watchTrailer,
                            video: game.video!,
                          })
                        }
                        className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[#d89b5b]/45 bg-[#d89b5b]/10 px-3 py-1 text-[11px] font-medium text-[#d89b5b] transition-colors hover:bg-[#d89b5b] hover:text-[#09090b]"
                      >
                        <Play className="h-3 w-3 fill-current" />
                        <span>{copy.watchTrailer}</span>
                      </button>
                    ) : (
                      <span />
                    )}

                    {isLive ? (
                      <a
                        href={game.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[34px] items-center gap-1.5 text-xs font-medium text-[#f4f0e8] transition-colors hover:text-[#d89b5b]"
                      >
                        {game.platform === 'google-play' && <GooglePlayIcon className="h-3.5 w-3.5" />}
                        {game.platform === 'itch' && <ItchIoIcon className="h-3.5 w-3.5" />}
                        <span>{game.storeLabel[locale]}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#d89b5b]" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onNotify(copy.gamesIosSoonToast)}
                        className="inline-flex min-h-[34px] items-center gap-1.5 text-xs font-medium text-[#a19c93] transition-colors hover:text-[#d89b5b]"
                      >
                        <AppleIcon className="h-3.5 w-3.5" />
                        <span>{game.storeLabel[locale]}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Catalog Screenshot & Details Lightbox */}
      <AnimatePresence>
        {previewGame && previewCover && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewGame(null)}
            className="fixed inset-0 z-[65] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="media-stage-dark relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#f4f0e8]/18 bg-[#0c0c10] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#f4f0e8]/10 bg-[#111116] px-5 py-3.5">
                <div className="min-w-0 pr-3">
                  <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[#d89b5b] uppercase">
                    {previewGame.genre[locale]}
                  </p>
                  <p className="truncate text-base font-semibold text-[#f4f0e8]">
                    {previewGame.title[locale]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewGame(null)}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#f4f0e8]/16 bg-[#09090b] text-[#f4f0e8] hover:border-[#d89b5b] hover:text-[#d89b5b]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center justify-center bg-black p-3">
                <img
                  src={previewCover}
                  alt={previewGame.title[locale]}
                  className="max-h-[58vh] w-auto max-w-full rounded-lg object-contain"
                />
              </div>

              <div className="space-y-3 border-t border-[#f4f0e8]/10 bg-[#111116] px-5 py-4">
                <p className="text-xs leading-relaxed text-[#d6d1c8] sm:text-sm">
                  {previewGame.summary[locale]}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex flex-wrap gap-1.5">
                    {previewGame.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[#f4f0e8]/12 bg-[#09090b] px-2 py-0.5 font-mono-tech text-[10px] text-[#a19c93]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {previewGame.video && (
                      <button
                        type="button"
                        onClick={() => {
                          const g = previewGame;
                          setPreviewGame(null);
                          onPlayVideo({
                            title: g.title[locale],
                            subtitle: copy.watchTrailer,
                            video: g.video!,
                          });
                        }}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#d89b5b]/50 bg-[#d89b5b]/15 px-3.5 py-1 text-xs font-medium text-[#d89b5b] hover:bg-[#d89b5b] hover:text-[#09090b]"
                      >
                        <Play className="h-3 w-3 fill-current" />
                        <span>{copy.watchTrailer}</span>
                      </button>
                    )}
                    {previewGame.status === 'live' && previewGame.href && (
                      <a
                        href={previewGame.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#f4f0e8] px-4 py-1 text-xs font-semibold text-[#09090b] hover:bg-[#d89b5b]"
                      >
                        <span>{previewGame.storeLabel[locale]}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

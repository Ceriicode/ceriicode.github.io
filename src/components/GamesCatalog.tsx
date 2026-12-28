import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Gamepad2, Smartphone } from 'lucide-react';
import type { GamePlatform, Locale } from '../types/portfolio';
import { GAMES_CATALOG } from '../data/games';
import { UI_COPY } from '../data/site';

interface GamesCatalogProps {
  locale: Locale;
  onNotify: (msg: string) => void;
}

export function GamesCatalog({ locale, onNotify }: GamesCatalogProps) {
  const copy = UI_COPY[locale].work;
  const [platform, setPlatform] = useState<GamePlatform>('mobile');

  const mobileCount = GAMES_CATALOG.filter((g) => g.platform === 'mobile').length;
  const itchCount = GAMES_CATALOG.filter((g) => g.platform === 'itch').length;
  const items = GAMES_CATALOG.filter((g) => g.platform === platform);

  return (
    <div id="games-catalog" className="mt-20 rounded-2xl border border-[#f4f0e8]/10 bg-[#0d0d12] p-6 sm:p-9">
      {/* Header + Platform Switcher */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#f4f0e8]/10 pb-7 lg:flex-row lg:items-end">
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

        {/* Mobile vs itch.io Tabs */}
        <div
          role="tablist"
          aria-label="Game platforms"
          className="inline-flex flex-wrap items-center gap-1 self-start rounded-full border border-[#f4f0e8]/10 bg-[#09090b] p-1 lg:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={platform === 'mobile'}
            onClick={() => setPlatform('mobile')}
            className={`relative inline-flex min-h-[38px] items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              platform === 'mobile' ? 'text-[#09090b]' : 'text-[#a19c93] hover:text-[#f4f0e8]'
            }`}
          >
            {platform === 'mobile' && (
              <motion.span
                layoutId="games-tab-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-[#f4f0e8]"
              />
            )}
            <Smartphone className="relative z-10 h-3.5 w-3.5" />
            <span className="relative z-10">{copy.gamesTabMobile}</span>
            <span
              className={`relative z-10 font-mono-tech text-[10px] ${
                platform === 'mobile' ? 'text-[#09090b]/70' : 'text-[#65625b]'
              }`}
            >
              ({mobileCount})
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={platform === 'itch'}
            onClick={() => setPlatform('itch')}
            className={`relative inline-flex min-h-[38px] items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              platform === 'itch' ? 'text-[#09090b]' : 'text-[#a19c93] hover:text-[#f4f0e8]'
            }`}
          >
            {platform === 'itch' && (
              <motion.span
                layoutId="games-tab-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-[#f4f0e8]"
              />
            )}
            <Gamepad2 className="relative z-10 h-3.5 w-3.5" />
            <span className="relative z-10">{copy.gamesTabItch}</span>
            <span
              className={`relative z-10 font-mono-tech text-[10px] ${
                platform === 'itch' ? 'text-[#09090b]/70' : 'text-[#65625b]'
              }`}
            >
              ({itchCount})
            </span>
          </button>
        </div>
      </div>

      {/* Games Grid */}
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
            const cardClass =
              'group flex flex-col justify-between rounded-xl border border-[#f4f0e8]/10 bg-[#111116] p-5 text-left transition-all duration-300 hover:border-[#d89b5b]/50 hover:bg-[#15151c]';

            const inner = (
              <>
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#d89b5b] uppercase">
                      {game.genre[locale]}
                    </span>
                    <span
                      className={`shrink-0 rounded-full border px-2 py-0.5 font-mono-tech text-[9px] tracking-[0.12em] uppercase ${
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

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#f4f0e8]/8 pt-3.5">
                  <div className="flex flex-wrap gap-1.5">
                    {game.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[#f4f0e8]/8 bg-[#09090b]/80 px-1.5 py-0.5 font-mono-tech text-[10px] text-[#7c7870]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-[#d89b5b]">
                    <span>{game.storeLabel[locale]}</span>
                    {isLive && (
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    )}
                  </span>
                </div>
              </>
            );

            return isLive ? (
              <a
                key={game.id}
                href={game.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cardClass}
              >
                {inner}
              </a>
            ) : (
              <button
                key={game.id}
                type="button"
                onClick={() => onNotify(copy.gamesIosSoonToast)}
                className={cardClass}
              >
                {inner}
              </button>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

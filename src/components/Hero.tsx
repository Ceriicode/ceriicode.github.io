import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
import type { Locale, ResolvedTheme } from '../types/portfolio';
import { SITE_CONFIG, UI_COPY } from '../data/site';
import { ArchitecturalCanvas } from './ArchitecturalCanvas';
import { MagneticButton } from './MagneticButton';

interface HeroProps {
  locale: Locale;
  resolvedTheme: ResolvedTheme;
  onOpenPalette: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ locale, resolvedTheme, onOpenPalette }: HeroProps) {
  const copy = UI_COPY[locale].hero;
  const availability = SITE_CONFIG.availability[locale];

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      {/* Subtle architectural grid background fading out vertically */}
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black_30%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Top Availability & Eyebrow Row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="mb-10 flex flex-wrap items-center justify-between gap-4"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#f4f0e8]/10 bg-[#101014]/80 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-xs tracking-[0.02em] text-[#d6d1c8]">{availability}</span>
          </div>

          <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[#65625b] uppercase">
            {copy.eyebrow}
          </span>
        </motion.div>

        {/* Main 12-Col Editorial Grid */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 Columns: Monumental Typography */}
          <div className="lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease: EASE }}
              className="text-[clamp(2.55rem,5.4vw,4.95rem)] leading-[1.03] font-semibold tracking-[-0.038em] text-[#f4f0e8]"
            >
              <span className="block">{copy.line1}</span>
              <span className="mt-1.5 block">
                {copy.line2Prefix}{' '}
                <span className="font-serif-editorial font-normal italic text-[#d89b5b]">
                  {copy.line2Accent}
                </span>
                {copy.line2Suffix
                  ? copy.line2Suffix.startsWith('.')
                    ? copy.line2Suffix
                    : ` ${copy.line2Suffix}`
                  : ''}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18, ease: EASE }}
              className="mt-7 max-w-xl text-base leading-relaxed text-[#a19c93] sm:text-lg"
            >
              {copy.lead}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28, ease: EASE }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                href="#work"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#f4f0e8] px-6 py-3.5 text-sm font-semibold text-[#09090b] transition-all hover:bg-[#d89b5b] hover:text-[#09090b]"
              >
                <span>{copy.ctaPrimary}</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#f4f0e8]/16 bg-[#101014]/80 px-6 py-3.5 text-sm font-medium text-[#f4f0e8] transition-all hover:border-[#d89b5b]/55 hover:bg-[#16161c]"
              >
                <span>{copy.ctaSecondary}</span>
                <ArrowUpRight className="h-4 w-4 text-[#d89b5b] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>

              <button
                type="button"
                onClick={onOpenPalette}
                className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-mono-tech tracking-[0.12em] text-[#65625b] transition-colors hover:text-[#d89b5b]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>⌘K</span>
              </button>
            </motion.div>
          </div>

          {/* Right 5 Columns: Interactive Architectural Field */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.22, ease: EASE }}
            className="lg:col-span-5"
          >
            <ArchitecturalCanvas caption={copy.canvasCaption} theme={resolvedTheme} />
          </motion.div>
        </div>

        {/* Bottom Architectural Metadata Rail */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.38, ease: EASE }}
          className="mt-14 grid grid-cols-1 gap-6 border-t border-[#f4f0e8]/10 pt-6 sm:grid-cols-3 lg:mt-14"
        >
          <div>
            <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#65625b] uppercase">
              {copy.metaRoleLabel}
            </p>
            <p className="mt-2 text-sm text-[#e8e3da]">{copy.metaRoleValue}</p>
          </div>

          <div>
            <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#65625b] uppercase">
              {copy.metaFocusLabel}
            </p>
            <p className="mt-2 text-sm text-[#e8e3da]">{copy.metaFocusValue}</p>
          </div>

          <div className="flex flex-col justify-between sm:items-end">
            <div className="sm:text-right">
              <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#65625b] uppercase">
                {copy.metaBaseLabel}
              </p>
              <p className="mt-2 text-sm text-[#e8e3da]">
                {SITE_CONFIG.location[locale]} ·{' '}
                <span className="font-mono-tech text-xs text-[#a19c93]">41.00°N</span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

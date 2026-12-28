import { AnimatePresence, motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import type { Locale } from '../types/portfolio';
import { LEGAL_COPY, type LegalTab } from '../data/legal';

interface PrivacyBannerProps {
  visible: boolean;
  locale: Locale;
  onAccept: () => void;
  onOpenLegal: (tab: LegalTab) => void;
}

export function PrivacyBanner({
  visible,
  locale,
  onAccept,
  onOpenLegal,
}: PrivacyBannerProps) {
  const copy = LEGAL_COPY[locale];

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          role="region"
          aria-label={copy.bannerDetails}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-4 bottom-4 left-4 z-40 sm:right-5 sm:bottom-5 sm:left-auto sm:max-w-sm"
          style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
        >
          <div className="rounded-2xl border border-[#f4f0e8]/12 bg-[#0e0e13]/95 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.75)] backdrop-blur-xl">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-3.5 w-3.5 text-[#d89b5b]" />
              <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#d89b5b]">
                {copy.bannerBadge}
              </span>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-[#d6d1c8]">{copy.bannerText}</p>

            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onAccept}
                className="min-h-[36px] rounded-full bg-[#f4f0e8] px-4 py-1.5 text-xs font-semibold text-[#09090b] transition-colors hover:bg-[#d89b5b]"
              >
                {copy.bannerAccept}
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('kvkk')}
                className="min-h-[36px] rounded-full border border-[#f4f0e8]/14 px-3.5 py-1.5 text-xs text-[#a19c93] transition-colors hover:border-[#d89b5b]/50 hover:text-[#f4f0e8]"
              >
                {copy.bannerDetails}
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

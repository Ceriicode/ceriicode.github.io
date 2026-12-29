import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Film, Monitor, Smartphone, X } from 'lucide-react';
import type { Locale, ProjectVideo } from '../types/portfolio';
import { useIsMobile } from '../hooks/useViewport';

export interface ActiveVideoState {
  title: string;
  subtitle?: string;
  video: ProjectVideo;
}

interface VideoShowcaseModalProps {
  active: ActiveVideoState | null;
  locale: Locale;
  onClose: () => void;
}

export function VideoShowcaseModal({ active, locale, onClose }: VideoShowcaseModalProps) {
  const isMobileViewport = useIsMobile();
  const [format, setFormat] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    if (active) {
      setFormat(isMobileViewport ? 'mobile' : 'desktop');
    }
  }, [active, isMobileViewport]);

  useEffect(() => {
    if (!active) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [active, onClose]);

  const isPortrait = format === 'mobile';
  const currentSrc = active
    ? isPortrait
      ? active.video.srcMobile
      : active.video.srcDesktop
    : '';

  return (
    <AnimatePresence>
      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#050507]/88 backdrop-blur-lg"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={`relative z-10 flex w-full flex-col overflow-hidden rounded-2xl border border-[#f4f0e8]/14 bg-[#0c0c10] shadow-[0_30px_110px_rgba(0,0,0,0.9)] ${
              isPortrait ? 'max-w-[430px]' : 'max-w-4xl'
            }`}
          >
            {/* Header with Desktop 16:9 / Mobile 9:16 format switch */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f4f0e8]/10 bg-[#0c0c10]/95 px-4 py-3.5 sm:px-5">
              <div className="flex min-w-0 items-center gap-2.5">
                <Film className="h-4 w-4 shrink-0 text-[#d89b5b]" />
                <div className="min-w-0">
                  <h2
                    id="video-modal-title"
                    className="truncate text-sm font-semibold text-[#f4f0e8]"
                  >
                    {active.title}
                  </h2>
                  <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[#a19c93] uppercase">
                    {active.subtitle ? `${active.subtitle} · ` : ''}
                    {active.video.duration} · {isPortrait ? '9:16 MOBİL' : '16:9 PC'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div
                  role="group"
                  aria-label="Video orientation"
                  className="flex items-center rounded-full border border-[#f4f0e8]/12 bg-[#14141a] p-0.5"
                >
                  <button
                    type="button"
                    onClick={() => setFormat('desktop')}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium transition-colors ${
                      !isPortrait
                        ? 'bg-[#f4f0e8] text-[#09090b]'
                        : 'text-[#a19c93] hover:text-[#f4f0e8]'
                    }`}
                  >
                    <Monitor className="h-3 w-3" />
                    <span>PC</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormat('mobile')}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium transition-colors ${
                      isPortrait
                        ? 'bg-[#f4f0e8] text-[#09090b]'
                        : 'text-[#a19c93] hover:text-[#f4f0e8]'
                    }`}
                  >
                    <Smartphone className="h-3 w-3" />
                    <span>{locale === 'tr' ? 'Mobil' : 'Mobile'}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={locale === 'tr' ? 'Videoyu kapat' : 'Close video'}
                  className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-full border border-[#f4f0e8]/12 bg-[#14141a] px-3 py-1 text-xs text-[#f4f0e8] transition-colors hover:border-[#d89b5b] hover:text-[#d89b5b]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Video Stage (stays deep black in both light and dark themes) */}
            <div className="media-stage-dark flex items-center justify-center bg-black">
              <video
                key={currentSrc}
                src={currentSrc}
                poster={active.video.poster}
                controls
                autoPlay
                playsInline
                preload="auto"
                className={
                  isPortrait
                    ? 'max-h-[75vh] w-auto max-w-full bg-black'
                    : 'aspect-video max-h-[75vh] w-full bg-black'
                }
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

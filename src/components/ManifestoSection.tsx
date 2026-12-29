import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import type { Locale } from '../types/portfolio';
import { PRINCIPLES, UI_COPY } from '../data/site';
import { BrandMark } from './BrandMark';

interface ManifestoSectionProps {
  locale: Locale;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function ManifestoSection({ locale }: ManifestoSectionProps) {
  const copy = UI_COPY[locale].approach;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      vid.pause();
      setPlaying(false);
    }
  }, []);

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = !muted;
    vid.muted = nextMuted;
    setMuted(nextMuted);
    if (!nextMuted) {
      vid.currentTime = 0;
      vid.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setPlaying(false);
    }
  };

  return (
    <section id="approach" className="relative border-t border-[#f4f0e8]/8 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Top Row: Section Kicker & Monumental Editorial Quote */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono-tech text-[11px] tracking-[0.22em] text-[#d89b5b] uppercase">
              {copy.kicker}
            </p>
            <h2 className="mt-4 text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-[#f4f0e8] sm:text-4xl">
              {copy.title}{' '}
              <span className="font-serif-editorial font-normal italic text-[#d89b5b]">
                {copy.titleAccent}
              </span>{' '}
              {copy.titleSuffix}
            </h2>
          </div>

          <motion.blockquote
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.75, ease: EASE }}
            className="lg:col-span-8"
          >
            <p className="font-serif-editorial text-3xl leading-[1.2] italic text-[#f4f0e8] sm:text-4xl lg:text-[2.75rem]">
              “{copy.quote}”
            </p>
          </motion.blockquote>
        </div>

        {/* 3 Engineering Principles */}
        <div className="mt-16 grid grid-cols-1 gap-6 border-t border-[#f4f0e8]/10 pt-12 md:grid-cols-3">
          {PRINCIPLES.map((principle, idx) => (
            <motion.div
              key={principle.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE }}
              className="flex flex-col justify-between rounded-2xl border border-[#f4f0e8]/8 bg-[#0e0e12]/70 p-6 sm:p-7"
            >
              <div>
                <span className="font-mono-tech text-xs tracking-[0.2em] text-[#d89b5b]">
                  {principle.index}
                </span>
                <h3 className="mt-5 text-lg font-semibold tracking-[-0.015em] text-[#f4f0e8]">
                  {principle.title[locale]}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#a19c93]">
                  {principle.description[locale]}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Personal Studio Profile Card with Sharp Vertical Portrait Video */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mt-14 grid grid-cols-1 items-center gap-8 overflow-hidden rounded-2xl border border-[#f4f0e8]/10 bg-gradient-to-br from-[#121218] via-[#0e0e12] to-[#0b0b0e] p-7 sm:p-10 lg:grid-cols-12"
        >
          {/* Left: Bio + Facts */}
          <div className="flex flex-col justify-between lg:col-span-8">
            <div>
              <div className="flex items-center gap-3.5">
                <BrandMark className="h-11 w-11 shrink-0" />
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#d89b5b] uppercase">
                    {copy.bioTitle}
                  </p>
                  <p className="mt-0.5 text-lg font-semibold text-[#f4f0e8]">
                    Mehmet Çakır · Ceriicode
                  </p>
                </div>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-[#d6d1c8] sm:text-base">{copy.bioP1}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#a19c93] sm:text-base">{copy.bioP2}</p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {copy.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col justify-between rounded-xl border border-[#f4f0e8]/8 bg-[#09090b]/70 p-3.5"
                >
                  <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#65625b]">
                    {fact.label}
                  </span>
                  <span className="mt-2 text-xs font-medium text-[#f4f0e8] sm:text-[13px]">
                    {fact.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Crisp Vertical Portrait Clip (260px sharp 9:16 frame) */}
          <div className="flex justify-center lg:col-span-4 lg:justify-end">
            <div className="media-stage-dark group relative w-full max-w-[260px] overflow-hidden rounded-2xl border border-[#d89b5b]/30 bg-[#09090b] shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
              <div className="relative aspect-[9/16] w-full overflow-hidden">
                <video
                  ref={videoRef}
                  src="./videos/mehmet-portre.mp4"
                  poster="./videos/mehmet-portre.jpg"
                  autoPlay
                  loop
                  muted={muted}
                  playsInline
                  preload="metadata"
                  onClick={toggleMute}
                  className="h-full w-full cursor-pointer object-cover"
                />

                {/* Subtle editorial vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090b]/85 via-transparent to-[#09090b]/30"
                />

                {/* Top pill */}
                <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between">
                  <span className="media-overlay-badge inline-flex items-center gap-1.5 rounded-full border border-[#f4f0e8]/14 bg-[#09090b]/72 px-2.5 py-1 font-mono-tech text-[9px] tracking-[0.16em] text-[#f4f0e8] backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#d89b5b]" />
                    CERIICODE
                  </span>
                  <span className="media-overlay-badge rounded-full border border-[#f4f0e8]/12 bg-[#09090b]/72 px-2 py-0.5 font-mono-tech text-[9px] text-[#a19c93] backdrop-blur-md">
                    0:05
                  </span>
                </div>

                {/* Bottom Controls */}
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={
                      muted
                        ? locale === 'tr'
                          ? 'Sesi aç'
                          : 'Unmute clip'
                        : locale === 'tr'
                          ? 'Sesi kapat'
                          : 'Mute clip'
                    }
                    className="media-overlay-badge inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[#d89b5b]/45 bg-[#09090b]/82 px-3 py-1 text-[11px] font-medium text-[#f4f0e8] backdrop-blur-md transition-colors hover:bg-[#d89b5b] hover:text-[#09090b]"
                  >
                    {muted ? (
                      <>
                        <VolumeX className="h-3.5 w-3.5 text-[#d89b5b]" />
                        <span>{locale === 'tr' ? 'Sesi Aç' : 'Sound'}</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5" />
                        <span>{locale === 'tr' ? 'Ses Açık' : 'Unmuted'}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={
                      playing
                        ? locale === 'tr'
                          ? 'Duraklat'
                          : 'Pause'
                        : locale === 'tr'
                          ? 'Oynat'
                          : 'Play'
                    }
                    className="media-overlay-badge flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#f4f0e8]/16 bg-[#09090b]/82 text-[#f4f0e8] backdrop-blur-md transition-colors hover:border-[#d89b5b] hover:text-[#d89b5b]"
                  >
                    {playing ? (
                      <Pause className="h-3.5 w-3.5" />
                    ) : (
                      <Play className="h-3.5 w-3.5 fill-current" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import type { Locale } from '../types/portfolio';
import { PRINCIPLES, UI_COPY } from '../data/site';
import { BrandMark } from './BrandMark';

interface ManifestoSectionProps {
  locale: Locale;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function ManifestoSection({ locale }: ManifestoSectionProps) {
  const copy = UI_COPY[locale].approach;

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

        {/* Personal Studio Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mt-14 grid grid-cols-1 gap-8 overflow-hidden rounded-2xl border border-[#f4f0e8]/10 bg-gradient-to-br from-[#121218] via-[#0e0e12] to-[#0b0b0e] p-7 sm:p-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3.5">
              <BrandMark className="h-11 w-11" />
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

          <div className="grid grid-cols-2 gap-4 border-t border-[#f4f0e8]/10 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            {copy.facts.map((fact) => (
              <div
                key={fact.label}
                className="flex flex-col justify-between rounded-xl border border-[#f4f0e8]/8 bg-[#09090b]/70 p-4"
              >
                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#65625b]">
                  {fact.label}
                </span>
                <span className="mt-3 text-sm font-medium text-[#f4f0e8]">{fact.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

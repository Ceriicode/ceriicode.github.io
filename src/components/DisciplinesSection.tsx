import { motion } from 'framer-motion';
import { Code2, Cpu, Gamepad2 } from 'lucide-react';
import type { Locale } from '../types/portfolio';
import { DISCIPLINES, STACK_GROUPS, UI_COPY } from '../data/site';

interface DisciplinesSectionProps {
  locale: Locale;
}

const EASE = [0.22, 1, 0.36, 1] as const;
const ICONS = [Code2, Cpu, Gamepad2];

export function DisciplinesSection({ locale }: DisciplinesSectionProps) {
  const copy = UI_COPY[locale].disciplines;

  return (
    <section id="disciplines" className="relative border-t border-[#f4f0e8]/8 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="font-mono-tech text-[11px] tracking-[0.22em] text-[#d89b5b] uppercase">
            {copy.kicker}
          </p>
          <h2 className="mt-4 text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-[#f4f0e8] sm:text-5xl">
            {copy.title}{' '}
            <span className="font-serif-editorial font-normal italic text-[#d89b5b]">
              {copy.titleAccent}
            </span>{' '}
            {copy.titleSuffix}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#a19c93]">{copy.subtitle}</p>
        </div>

        {/* 3 Architectural Pillars */}
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#f4f0e8]/10 bg-[#f4f0e8]/10 lg:grid-cols-3">
          {DISCIPLINES.map((item, idx) => {
            const Icon = ICONS[idx] ?? Code2;
            return (
              <motion.div
                key={item.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE }}
                className="group relative flex flex-col justify-between bg-[#0d0d11] p-7 transition-colors duration-500 hover:bg-[#121218] sm:p-9"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs tracking-[0.2em] text-[#d89b5b]">
                      {item.index}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#f4f0e8]/10 bg-[#14141b] text-[#a19c93] transition-colors duration-300 group-hover:border-[#d89b5b]/45 group-hover:text-[#d89b5b]">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <h3 className="mt-7 text-xl font-semibold tracking-[-0.02em] text-[#f4f0e8] sm:text-2xl">
                    {item.title[locale]}
                  </h3>
                  <p className="mt-2 font-serif-editorial text-lg italic text-[#d89b5b]/90">
                    {item.headline[locale]}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#a19c93]">
                    {item.description[locale]}
                  </p>
                </div>

                <div className="mt-8 border-t border-[#f4f0e8]/8 pt-5">
                  <div className="flex flex-wrap gap-2">
                    {item.capabilities[locale].map((cap) => (
                      <span
                        key={cap}
                        className="rounded-full border border-[#f4f0e8]/10 bg-[#09090b]/80 px-3 py-1 text-[11px] text-[#d6d1c8]"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Typographic Stack Matrix */}
        <div className="mt-16 rounded-2xl border border-[#f4f0e8]/10 bg-[#0e0e12] p-6 sm:p-9">
          <div className="flex flex-col justify-between gap-3 border-b border-[#f4f0e8]/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-tech text-[10px] tracking-[0.22em] text-[#d89b5b] uppercase">
                {copy.stackKicker}
              </p>
              <h3 className="mt-2 text-xl font-medium tracking-[-0.02em] text-[#f4f0e8] sm:text-2xl">
                {copy.stackTitle}
              </h3>
            </div>
            <span className="font-mono-tech text-[11px] text-[#65625b]">STACK // 2026</span>
          </div>

          <div className="divide-y divide-[#f4f0e8]/8">
            {STACK_GROUPS.map((group) => (
              <div
                key={group.index}
                className="grid grid-cols-1 gap-4 py-5 md:grid-cols-12 md:items-center"
              >
                <div className="flex items-center gap-3 md:col-span-4">
                  <span className="font-mono-tech text-xs text-[#d89b5b]">[{group.index}]</span>
                  <span className="text-sm font-medium text-[#f4f0e8]">
                    {group.category[locale]}
                  </span>
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-2 md:col-span-8">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech text-xs text-[#a19c93] transition-colors hover:text-[#f4f0e8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

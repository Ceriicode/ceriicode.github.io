import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Copy, Gamepad2, Github, Mail, ShieldCheck } from 'lucide-react';
import type { Locale } from '../types/portfolio';
import { SITE_CONFIG, UI_COPY } from '../data/site';
import { LEGAL_COPY, type LegalTab } from '../data/legal';
import { BrandMark } from './BrandMark';

interface ContactFooterProps {
  locale: Locale;
  onCopyEmail: (email: string) => void;
  onOpenLegal: (tab: LegalTab) => void;
  onNotify: (msg: string) => void;
}

function StoreIcon({ id }: { id: string }) {
  if (id === 'google-play') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M3.61 1.814L13.793 12 3.61 22.186a1.52 1.52 0 0 1-.61-1.22V3.034c0-.49.235-.933.61-1.22zm1.42-.58l11.27 6.494-2.507 2.508L5.03 1.234zm12.48 7.193l2.92 1.682c.76.438.76 1.344 0 1.782l-2.92 1.682-2.752-2.573 2.752-2.573zM5.03 22.766l8.763-9.002 2.507 2.508-11.27 6.494z" />
      </svg>
    );
  }
  if (id === 'app-store') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.68-.83 1.14-1.98 1.01-3.13-.98.04-2.17.65-2.87 1.48-.63.72-1.18 1.9-1.03 3.02 1.09.08 2.21-.55 2.89-1.37z" />
      </svg>
    );
  }
  if (id === 'github') {
    return <Github className="h-4 w-4" />;
  }
  return <Gamepad2 className="h-4 w-4" />;
}

export function ContactFooter({
  locale,
  onCopyEmail,
  onOpenLegal,
  onNotify,
}: ContactFooterProps) {
  const copy = UI_COPY[locale].contact;
  const legalCopy = LEGAL_COPY[locale];
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (email: string) => {
    onCopyEmail(email);
    setCopiedKey(email);
    window.setTimeout(() => {
      setCopiedKey((curr) => (curr === email ? null : curr));
    }, 2000);
  };

  const channels = [SITE_CONFIG.emails.studio, SITE_CONFIG.emails.games];
  const legalTabs: LegalTab[] = ['kvkk', 'cookies', 'security'];

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-[#f4f0e8]/10 bg-[#070709] pt-24 pb-12 sm:pt-32"
      style={{ paddingBottom: 'calc(3rem + env(safe-area-inset-bottom, 0px))' }}
    >
      {/* Subtle warm top horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72"
        style={{
          background:
            'radial-gradient(ellipse 60% 100% at 50% 0%, rgba(216,155,91,0.11) 0%, rgba(7,7,9,0) 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Monumental Closing Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="font-mono-tech text-[11px] tracking-[0.22em] text-[#d89b5b] uppercase">
            {copy.kicker}
          </p>
          <h2 className="mt-5 text-4xl leading-[1.04] font-semibold tracking-[-0.038em] text-[#f4f0e8] sm:text-6xl lg:text-7xl">
            <span className="block">{copy.titleLine1}</span>
            <span className="mt-1 block">
              {copy.titleLine2Prefix}{' '}
              <span className="font-serif-editorial font-normal italic text-[#d89b5b]">
                {copy.titleLine2Accent}
              </span>
            </span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#a19c93]">{copy.subtitle}</p>
        </motion.div>

        {/* Dual Copyable Email Channels */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {channels.map((ch) => {
            const isCopied = copiedKey === ch.address;
            return (
              <div
                key={ch.address}
                className="group flex flex-col justify-between rounded-2xl border border-[#f4f0e8]/10 bg-[#0e0e13] p-6 transition-all duration-300 hover:border-[#d89b5b]/45 sm:p-7"
              >
                <div>
                  <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#d89b5b] uppercase">
                    {ch.label[locale]}
                  </span>
                  <p className="mt-2.5 break-all text-lg font-semibold tracking-[-0.02em] text-[#f4f0e8] sm:text-2xl">
                    {ch.address}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#a19c93]">{ch.note[locale]}</p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#f4f0e8]/8 pt-5">
                  <button
                    type="button"
                    onClick={() => handleCopy(ch.address)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#f4f0e8]/14 bg-[#16161d] px-4 py-2 text-xs font-medium text-[#f4f0e8] transition-all hover:border-[#d89b5b] hover:text-[#d89b5b]"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>{copy.copiedAction}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{copy.copyAction}</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:${ch.address}`}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-full px-3.5 py-2 text-xs text-[#a19c93] transition-colors hover:text-[#f4f0e8]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>{copy.sendMail}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Stores & Platforms Grid (Google Play, App Store iOS, itch.io, GitHub) */}
        <div className="mt-12 border-t border-[#f4f0e8]/10 pt-10">
          <div className="mb-5 flex items-center justify-between gap-4">
            <p className="font-mono-tech text-[10px] tracking-[0.22em] text-[#65625b] uppercase">
              {copy.storesKicker}
            </p>
            <a
              href="#top"
              className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#f4f0e8]/12 bg-[#101014] px-4 py-1.5 text-xs text-[#a19c93] transition-colors hover:border-[#d89b5b]/50 hover:text-[#f4f0e8]"
            >
              <span>{copy.backToTop}</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {SITE_CONFIG.socials.map((item) => {
              const hasLink = Boolean(item.href);
              const cardClasses =
                'group flex min-h-[92px] flex-col justify-between rounded-2xl border border-[#f4f0e8]/10 bg-[#0d0d12] p-4 text-left transition-all duration-300 hover:border-[#d89b5b]/45 hover:bg-[#121218]';

              const cardBody = (
                <>
                  <div className="flex items-center justify-between">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#f4f0e8]/10 bg-[#14141b] text-[#f4f0e8] transition-colors group-hover:border-[#d89b5b]/45 group-hover:text-[#d89b5b]">
                      <StoreIcon id={item.id} />
                    </div>
                    {hasLink ? (
                      <ArrowUpRight className="h-4 w-4 text-[#65625b] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#d89b5b]" />
                    ) : (
                      <span className="rounded-full border border-[#d89b5b]/35 bg-[#d89b5b]/10 px-2 py-0.5 font-mono-tech text-[9px] tracking-[0.12em] text-[#d89b5b] uppercase">
                        iOS
                      </span>
                    )}
                  </div>

                  <div className="mt-4">
                    <p className="text-sm font-semibold text-[#f4f0e8] transition-colors group-hover:text-[#d89b5b]">
                      {item.name}
                    </p>
                    <p className="mt-0.5 font-mono-tech text-[11px] text-[#a19c93]">
                      {item.badge[locale]}
                    </p>
                  </div>
                </>
              );

              return hasLink ? (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cardClasses}
                >
                  {cardBody}
                </a>
              ) : (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNotify(copy.appStoreSoonToast)}
                  className={cardClasses}
                >
                  {cardBody}
                </button>
              );
            })}
          </div>
        </div>

        {/* Legal, Privacy & Coordinates Strip */}
        <div className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-[#f4f0e8]/8 pt-7 text-xs text-[#65625b] lg:flex-row lg:items-center">
          <div className="flex items-center gap-3">
            <BrandMark className="h-6 w-6 shrink-0" />
            <span>
              © {new Date().getFullYear()} {SITE_CONFIG.personName} · {SITE_CONFIG.studioName}.{' '}
              {copy.rights}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {legalTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => onOpenLegal(tab)}
                className="editorial-link inline-flex items-center gap-1.5 text-xs text-[#a19c93] transition-colors hover:text-[#d89b5b]"
              >
                {tab === 'kvkk' && <ShieldCheck className="h-3.5 w-3.5 text-[#d89b5b]" />}
                <span>{legalCopy.footerLinks[tab]}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[11px]">
            <span>{SITE_CONFIG.coordinates}</span>
            <span className="hidden text-[#f4f0e8]/15 sm:inline">|</span>
            <span>{copy.builtNote}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

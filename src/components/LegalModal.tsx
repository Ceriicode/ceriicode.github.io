import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShieldCheck, Trash2, X } from 'lucide-react';
import type { Locale } from '../types/portfolio';
import { LEGAL_COPY, type LegalTab } from '../data/legal';

interface LegalModalProps {
  activeTab: LegalTab | null;
  locale: Locale;
  onChangeTab: (tab: LegalTab) => void;
  onClose: () => void;
  onClearLocalData: () => void;
}

const KNOWN_KEYS = ['ceriicode-locale', 'ceriicode-theme', 'ceriicode-privacy-ack'] as const;

export function LegalModal({
  activeTab,
  locale,
  onChangeTab,
  onClose,
  onClearLocalData,
}: LegalModalProps) {
  const copy = LEGAL_COPY[locale];
  const [storedItems, setStoredItems] = useState<Array<{ key: string; value: string }>>([]);

  const refreshStorage = () => {
    try {
      const found: Array<{ key: string; value: string }> = [];
      for (const key of KNOWN_KEYS) {
        const val = window.localStorage.getItem(key);
        if (val !== null) found.push({ key, value: val });
      }
      setStoredItems(found);
    } catch {
      setStoredItems([]);
    }
  };

  useEffect(() => {
    if (!activeTab) return;
    refreshStorage();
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
  }, [activeTab]);

  const doc = activeTab ? copy.documents[activeTab] : null;
  const tabs: LegalTab[] = ['kvkk', 'cookies', 'security'];

  return (
    <AnimatePresence>
      {activeTab && doc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#050507]/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ x: '100%', opacity: 0.6 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0.4 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-[#f4f0e8]/12 bg-[#0c0c10] shadow-[-24px_0_90px_rgba(0,0,0,0.85)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#f4f0e8]/10 bg-[#0c0c10]/95 px-5 py-4 backdrop-blur-md sm:px-8">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-[#d89b5b]" />
                <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#d89b5b]">
                  {copy.kicker}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#f4f0e8]/12 bg-[#14141a] px-3.5 py-1.5 text-xs text-[#f4f0e8] transition-colors hover:border-[#d89b5b]/60 hover:text-[#d89b5b]"
              >
                <span>{copy.close}</span>
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-1.5 border-b border-[#f4f0e8]/8 bg-[#0a0a0e] px-5 py-3 sm:px-8">
              {tabs.map((tab) => {
                const isActive = tab === activeTab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => onChangeTab(tab)}
                    className={`min-h-[36px] rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-[#f4f0e8] text-[#09090b]'
                        : 'text-[#a19c93] hover:bg-[#f4f0e8]/[0.06] hover:text-[#f4f0e8]'
                    }`}
                  >
                    {copy.documents[tab].tabLabel}
                  </button>
                );
              })}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-5 py-7 sm:px-8 sm:py-9">
              <p className="font-mono-tech text-[11px] text-[#65625b]">{doc.updatedAt}</p>
              <h2
                id="legal-modal-title"
                className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[#f4f0e8] sm:text-3xl"
              >
                {doc.title}
              </h2>
              <p className="mt-4 rounded-xl border border-[#d89b5b]/25 bg-[#d89b5b]/[0.06] p-4 text-sm leading-relaxed text-[#e8e3da]">
                {doc.summary}
              </p>

              <div className="mt-8 space-y-7">
                {doc.sections.map((sec) => (
                  <section key={sec.heading} className="border-t border-[#f4f0e8]/8 pt-6 first:border-t-0 first:pt-0">
                    <h3 className="text-sm font-semibold text-[#f4f0e8]">{sec.heading}</h3>
                    <div className="mt-2.5 space-y-2.5">
                      {sec.body.map((para, idx) => (
                        <p key={idx} className="text-sm leading-relaxed text-[#a19c93]">
                          {para}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>

              {/* Transparent Live Local Storage Inspector on Cookies Tab */}
              {activeTab === 'cookies' && (
                <div className="mt-8 rounded-2xl border border-[#f4f0e8]/10 bg-[#111116] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-mono-tech text-[11px] tracking-[0.14em] text-[#d89b5b] uppercase">
                      {copy.storageTitle}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onClearLocalData();
                        refreshStorage();
                      }}
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[#f4f0e8]/14 bg-[#09090b] px-3 py-1 text-xs text-[#f4f0e8] transition-colors hover:border-[#d89b5b] hover:text-[#d89b5b]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>{copy.resetStorageBtn}</span>
                    </button>
                  </div>

                  {storedItems.length === 0 ? (
                    <p className="mt-3 text-xs text-[#65625b]">{copy.storageEmpty}</p>
                  ) : (
                    <ul className="mt-3.5 space-y-2">
                      {storedItems.map((item) => (
                        <li
                          key={item.key}
                          className="flex items-center justify-between rounded-lg border border-[#f4f0e8]/8 bg-[#09090b]/80 px-3 py-2 font-mono-tech text-xs"
                        >
                          <span className="text-[#f4f0e8]">{item.key}</span>
                          <span className="text-[#d89b5b]">{item.value}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

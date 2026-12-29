import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Compass, Layers, Rocket } from 'lucide-react';
import type { Locale } from '../types/portfolio';

interface ProcessFaqSectionProps {
  locale: Locale;
}

const PROCESS_COPY = {
  tr: {
    kicker: '03.5 / SÜREÇ & SIK SORULANLAR',
    title: 'İlk mesajdan',
    titleAccent: 'çalışır ürüne',
    titleSuffix: 'net yol haritası.',
    subtitle:
      'İster işletmen için randevu veya güvenlik denetimi, ister sevdiklerine özel bir oyun olsun; süreç şeffaf, hızlı ve sürprizsiz ilerler.',
    steps: [
      {
        num: '01',
        title: 'İhtiyaç & Kapsam',
        desc: 'Hangi problemi çözeceğimizi veya nasıl bir deneyim istediğini kısa bir mesajla netleştiriyoruz; gereksiz karmaşayı en başta eliyoruz.',
      },
      {
        num: '02',
        title: 'Çalışır Demo & Önizleme',
        desc: 'Kâğıt üstünde beklemek yerine telefon ve bilgisayarda doğrudan açıp deneyebileceğin gerçek bir çalışan önizleme hazırlıyorum.',
      },
      {
        num: '03',
        title: 'Teslim & Canlı Destek',
        desc: 'Geri bildirimlerine göre son ince ayarları yapıp temiz kaynak, güvenlik kontrolleri ve canlı bağlantı ile teslim ediyorum.',
      },
    ],
    faqKicker: 'SIK SORULAN SORULAR',
    faqs: [
      {
        q: 'RandevuPro kendi işletmeme (klinik, oto servis, berber, güzellik) nasıl uyarlanır?',
        a: 'İşletmenin hizmet listesi, çalışma saatleri, mola/tampon süreleri, marka rengi ve baskıya hazır QR kodu birkaç saat içinde uyarlanıp canlı bağlantıyla teslim edilir. Müşterilerin uygulama indirmeden 20 saniyede randevu alır.',
      },
      {
        q: 'Kişiye özel oyun veya özel gün sitesi nasıl hazırlanıyor?',
        a: 'Hediye edeceğin kişinin adı, sevdiği tema ve kısa hikâyesini paylaşıyorsun. Sıfırdan kurgulanıp mobil ve masaüstünde tek linkle açılan, kurulum gerektirmeyen kalıcı bir web deneyimi olarak teslim edilir.',
      },
      {
        q: 'Web & Cloudflare güvenlik / mevzuat denetimi sonunda ne teslim alıyorum?',
        a: 'Yalnızca teorik bir kontrol listesi değil; mevcut sitendeki kırık bağlantılar, onaysız çerez/izleyiciler, zayıf HTTP güvenlik başlıkları ve KVKK/UX eksiklerini kanıtlı gösteren özet rapor ile düzeltilmiş çalışır çözüm örneği teslim edilir.',
      },
      {
        q: 'RuhsatQrOtomasyon noterlikte kurulum ve klavye uyumu nasıl çalışır?',
        a: 'Windows sistem tepsisinde hafif bir araç olarak çalışır. Mevcut Q veya F klavye düzenini bozmaz, normal yazımı yavaşlatmaz; yalnızca USB QR okuyucudan gelen ruhsat/noter kodunu tanıyıp ilgili TNB/NBS/ARTES alanlarına aktarır.',
      },
      {
        q: 'Bir proje hakkında bilgi veya demo istemek için en hızlı yol nedir?',
        a: 'İlgilendiğin projenin kartını açıp içindeki “Bu proje için bilgi al” düğmesine tıklayabilir ya da doğrudan ceriicode@gmail.com (oyunlar için ceriicodegames@gmail.com) adresine kısa bir not bırakabilirsin.',
      },
    ],
  },
  en: {
    kicker: '03.5 / PROCESS & FAQ',
    title: 'From first message to',
    titleAccent: 'working software',
    titleSuffix: '.',
    subtitle:
      'Whether it is a booking platform, security audit, desktop utility, or a bespoke keepsake game—every collaboration follows a clear, transparent path.',
    steps: [
      {
        num: '01',
        title: 'Scope & Clarity',
        desc: 'We align quickly on the exact problem, target audience, and constraints—stripping out bloat before writing the first line of code.',
      },
      {
        num: '02',
        title: 'Live Interactive Preview',
        desc: 'Instead of static slide decks, you receive a real working build you can tap and test on both your phone and desktop.',
      },
      {
        num: '03',
        title: 'Hardened Delivery',
        desc: 'Final polish based on your feedback, verified across mobile/desktop with clean security posture and a ready-to-share live link.',
      },
    ],
    faqKicker: 'FREQUENTLY ASKED QUESTIONS',
    faqs: [
      {
        q: 'How is RandevuPro tailored to a specific business?',
        a: 'Your service catalog, operating hours, break/buffer rules, brand palette, and print-ready vector QR code are configured onto a fast web booking page—customers book in seconds with zero app installs.',
      },
      {
        q: 'How do personalized games and special-occasion sites work?',
        a: 'You share the recipient’s name, favorite theme, and story touches. I build a bespoke browser experience from scratch that opens immediately via a single permanent link on any phone or computer.',
      },
      {
        q: 'What is included in a Web, Cloudflare Security & Compliance Audit?',
        a: 'Evidence-backed inspection of live HTTP headers, CSP/HSTS posture, unconsented trackers, broken contact flows, and UX gaps—delivered with both an executive summary and hardened fix configs/demo.',
      },
      {
        q: 'How does RuhsatQrOtomasyon handle existing keyboard layouts?',
        a: 'It runs quietly in the Windows tray without slowing normal typing on Q or Turkish F keyboards, verifying the active browser screen via UI Automation before injecting scanned QR fields.',
      },
      {
        q: 'What is the fastest way to request a demo or discuss a project?',
        a: 'Open any project case study above and use its pre-filled inquiry action, or email ceriicode@gmail.com (or ceriicodegames@gmail.com for game collaborations) directly.',
      },
    ],
  },
} as const;

const STEP_ICONS = [Compass, Layers, Rocket] as const;

export function ProcessFaqSection({ locale }: ProcessFaqSectionProps) {
  const copy = PROCESS_COPY[locale];
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="process" className="relative border-t border-[#f4f0e8]/8 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="font-mono-tech text-[11px] tracking-[0.22em] text-[#d89b5b] uppercase">
            {copy.kicker}
          </p>
          <h2 className="mt-4 text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-[#f4f0e8] sm:text-5xl">
            {copy.title}{' '}
            <span className="font-serif-editorial font-normal italic text-[#d89b5b]">
              {copy.titleAccent}
            </span>
            {copy.titleSuffix.startsWith('.') ? copy.titleSuffix : ` ${copy.titleSuffix}`}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#a19c93]">{copy.subtitle}</p>
        </div>

        {/* 3-Step Process Strip */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {copy.steps.map((step, i) => {
            const Icon = STEP_ICONS[i];
            return (
              <div
                key={step.num}
                className="flex flex-col justify-between rounded-2xl border border-[#f4f0e8]/10 bg-[#101014] p-6 transition-colors hover:border-[#d89b5b]/45"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs tracking-[0.18em] text-[#d89b5b]">
                      {step.num}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#f4f0e8]/10 bg-[#14141b] text-[#d89b5b]">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-[#f4f0e8]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#a19c93]">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Compact FAQ Accordion */}
        <div className="mt-14 rounded-2xl border border-[#f4f0e8]/10 bg-[#0d0d12] p-5 sm:p-8">
          <p className="font-mono-tech text-[10px] tracking-[0.22em] text-[#d89b5b] uppercase">
            {copy.faqKicker}
          </p>

          <div className="mt-5 divide-y divide-[#f4f0e8]/8">
            {copy.faqs.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.q} className="py-3.5 first:pt-1 last:pb-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-1.5 text-left"
                  >
                    <span
                      className={`text-sm font-medium transition-colors sm:text-base ${
                        isOpen ? 'text-[#d89b5b]' : 'text-[#f4f0e8] hover:text-[#d89b5b]'
                      }`}
                    >
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#a19c93] transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#d89b5b]' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-2 pb-2 pr-6 text-xs leading-relaxed text-[#a19c93] sm:text-sm">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

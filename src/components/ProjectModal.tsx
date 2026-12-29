import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Film,
  Github,
  Images,
  Link2,
  Mail,
  Maximize2,
  Monitor,
  Play,
  Smartphone,
  X,
} from 'lucide-react';
import type { Locale, ProjectItem } from '../types/portfolio';
import { SITE_CONFIG, UI_COPY } from '../data/site';
import { PROJECTS } from '../data/projects';
import { useIsMobile } from '../hooks/useViewport';
import { GooglePlayIcon, ItchIoIcon } from './PlatformIcons';
import { ProjectArtwork } from './ProjectArtwork';
import type { ActiveVideoState } from './VideoShowcaseModal';

interface ProjectModalProps {
  project: ProjectItem | null;
  locale: Locale;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onPlayVideo: (video: ActiveVideoState) => void;
  onCopyText?: (text: string, feedbackMsg: string) => void;
}

export function ProjectModal({
  project,
  locale,
  onClose,
  onSelectProject,
  onPlayVideo,
  onCopyText,
}: ProjectModalProps) {
  const copy = UI_COPY[locale].modal;
  const workCopy = UI_COPY[locale].work;
  const isMobile = useIsMobile();
  const [videoMode, setVideoMode] = useState<'desktop' | 'mobile'>(isMobile ? 'mobile' : 'desktop');
  const [mediaTab, setMediaTab] = useState<'gallery' | 'video'>('gallery');
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const gallery = project?.gallery ?? [];
  const hasGallery = gallery.length > 0;
  const hasVideo = Boolean(project?.video);

  useEffect(() => {
    setVideoMode(isMobile ? 'mobile' : 'desktop');
  }, [isMobile, project?.id]);

  useEffect(() => {
    setActiveSlide(0);
    setLightboxIdx(null);
    setMediaTab(project?.video ? 'video' : 'gallery');
  }, [project?.id, project?.video]);

  const activeVideoSrc = project?.video
    ? videoMode === 'mobile'
      ? project.video.srcMobile
      : project.video.srcDesktop
    : null;
  const activeVideoPoster = project?.video ? project.video.poster : undefined;
  const activeCover = project
    ? isMobile
      ? (project.imageMobile ?? project.imageDesktop)
      : (project.imageDesktop ?? project.imageMobile)
    : undefined;

  const currentIdx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length] : null;
  const nextProject = currentIdx >= 0 ? PROJECTS[(currentIdx + 1) % PROJECTS.length] : null;

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIdx !== null && gallery.length > 0) {
        if (e.key === 'Escape') {
          setLightboxIdx(null);
          return;
        }
        if (e.key === 'ArrowLeft') {
          setLightboxIdx((i) => (i === null ? 0 : (i - 1 + gallery.length) % gallery.length));
          return;
        }
        if (e.key === 'ArrowRight') {
          setLightboxIdx((i) => (i === null ? 0 : (i + 1) % gallery.length));
          return;
        }
        return;
      }

      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && prevProject) onSelectProject(prevProject);
      if (e.key === 'ArrowRight' && nextProject) onSelectProject(nextProject);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onSelectProject, prevProject, nextProject, lightboxIdx, gallery.length]);

  const currentShot = gallery[activeSlide] ?? gallery[0];
  const lightboxShot = lightboxIdx !== null ? gallery[lightboxIdx] : null;

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-center justify-end"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#050507]/80 backdrop-blur-md"
          />

          {/* Cinematic Right Case Study Drawer */}
          <motion.div
            key={project.id}
            initial={{ x: '100%', opacity: 0.6 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0.4 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-3xl flex-col border-l border-[#f4f0e8]/12 bg-[#0c0c10] shadow-[-24px_0_90px_rgba(0,0,0,0.85)]"
          >
            {/* Sticky Drawer Topbar */}
            <div className="flex items-center justify-between border-b border-[#f4f0e8]/10 bg-[#0c0c10]/90 px-6 py-4 backdrop-blur-md sm:px-8">
              <div className="flex items-center gap-3">
                <span className="font-mono-tech text-xs tracking-[0.18em] text-[#d89b5b]">
                  CASE {project.index}
                </span>
                <span className="text-[#f4f0e8]/20">/</span>
                <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[#a19c93] uppercase">
                  {workCopy.categories[project.category]}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#f4f0e8]/12 bg-[#14141a] px-3 py-1.5 text-xs text-[#f4f0e8] transition-colors hover:border-[#d89b5b]/60 hover:text-[#d89b5b]"
              >
                <span>{copy.close}</span>
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-8 sm:px-8 sm:py-10">
              {/* Header */}
              <h2
                id="case-study-title"
                className="text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-[#f4f0e8] sm:text-4xl"
              >
                {project.title[locale]}
              </h2>
              <p className="mt-3 text-base text-[#a19c93]">{project.subtitle[locale]}</p>

              {/* Media Stage Switcher (Video vs Annotated Screenshots) */}
              {hasVideo && hasGallery && (
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMediaTab('video')}
                    className={`inline-flex min-h-[38px] items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                      mediaTab === 'video'
                        ? 'border-[#d89b5b] bg-[#d89b5b] text-[#09090b]'
                        : 'border-[#f4f0e8]/14 bg-[#14141a] text-[#d6d1c8] hover:border-[#d89b5b]/50'
                    }`}
                  >
                    <Film className="h-3.5 w-3.5" />
                    <span>
                      {workCopy.watchFilm} ({project.video?.duration})
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMediaTab('gallery')}
                    className={`inline-flex min-h-[38px] items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                      mediaTab === 'gallery'
                        ? 'border-[#d89b5b] bg-[#d89b5b] text-[#09090b]'
                        : 'border-[#f4f0e8]/14 bg-[#14141a] text-[#d6d1c8] hover:border-[#d89b5b]/50'
                    }`}
                  >
                    <Images className="h-3.5 w-3.5" />
                    <span>
                      {locale === 'tr' ? 'Ekran Görüntüleri' : 'Screenshots'} ({gallery.length})
                    </span>
                  </button>
                </div>
              )}

              {/* Hero Media Stage: Video or Interactive Annotated Screenshot Viewer */}
              {mediaTab === 'video' && project.video && activeVideoSrc ? (
                <div className="media-stage-dark mt-4 overflow-hidden rounded-2xl border border-[#f4f0e8]/12 bg-black">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f4f0e8]/10 bg-[#111116] px-4 py-2.5">
                    <span className="inline-flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.16em] text-[#d89b5b] uppercase">
                      <Film className="h-3.5 w-3.5" />
                      <span>
                        {workCopy.watchFilm} · {project.video.duration}
                      </span>
                    </span>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center rounded-full border border-[#f4f0e8]/14 bg-[#09090b] p-0.5 font-mono-tech text-[10px]">
                        <button
                          type="button"
                          onClick={() => setVideoMode('desktop')}
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 transition-colors ${
                            videoMode === 'desktop'
                              ? 'bg-[#d89b5b] font-semibold text-[#09090b]'
                              : 'text-[#a19c93] hover:text-[#f4f0e8]'
                          }`}
                        >
                          <Monitor className="h-2.5 w-2.5" />
                          <span>PC</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setVideoMode('mobile')}
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 transition-colors ${
                            videoMode === 'mobile'
                              ? 'bg-[#d89b5b] font-semibold text-[#09090b]'
                              : 'text-[#a19c93] hover:text-[#f4f0e8]'
                          }`}
                        >
                          <Smartphone className="h-2.5 w-2.5" />
                          <span>{locale === 'tr' ? 'Mobil' : 'Mobile'}</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          onPlayVideo({
                            title: project.title[locale],
                            subtitle: workCopy.watchFilm,
                            video: project.video!,
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#d89b5b]/35 bg-[#d89b5b]/12 px-2.5 py-1 text-[11px] text-[#d89b5b] transition-colors hover:bg-[#d89b5b] hover:text-[#09090b]"
                      >
                        <Play className="h-3 w-3 fill-current" />
                        <span>{locale === 'tr' ? 'Sinema Modu' : 'Cinema Mode'}</span>
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-center bg-black">
                    <video
                      key={activeVideoSrc}
                      src={activeVideoSrc}
                      poster={activeVideoPoster}
                      controls
                      playsInline
                      preload="none"
                      className={
                        videoMode === 'mobile'
                          ? 'max-h-[460px] w-auto max-w-full bg-black'
                          : 'aspect-video w-full bg-black'
                      }
                    />
                  </div>
                </div>
              ) : hasGallery && currentShot ? (
                <div className="media-stage-dark mt-4 overflow-hidden rounded-2xl border border-[#f4f0e8]/12 bg-[#0a0a0e]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                    <img
                      src={currentShot.src}
                      alt={currentShot.title[locale]}
                      className="h-full w-full object-contain bg-[#09090b]"
                    />
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(activeSlide)}
                      aria-label={locale === 'tr' ? 'Tam ekran büyüt' : 'Expand screenshot'}
                      className="media-overlay-badge absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-[#f4f0e8]/20 bg-[#09090b]/85 px-3 py-1.5 text-[11px] font-medium text-[#f4f0e8] backdrop-blur-md transition-colors hover:border-[#d89b5b] hover:text-[#d89b5b]"
                    >
                      <Maximize2 className="h-3 w-3" />
                      <span>{locale === 'tr' ? 'Büyüt' : 'Zoom'}</span>
                    </button>

                    {gallery.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveSlide((i) => (i - 1 + gallery.length) % gallery.length)
                          }
                          aria-label="Previous screenshot"
                          className="media-overlay-badge absolute top-1/2 left-3 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-[#f4f0e8]/20 bg-[#09090b]/85 text-[#f4f0e8] backdrop-blur-md hover:border-[#d89b5b] hover:text-[#d89b5b]"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveSlide((i) => (i + 1) % gallery.length)}
                          aria-label="Next screenshot"
                          className="media-overlay-badge absolute top-1/2 right-3 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-[#f4f0e8]/20 bg-[#09090b]/85 text-[#f4f0e8] backdrop-blur-md hover:border-[#d89b5b] hover:text-[#d89b5b]"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Active Screenshot Caption */}
                  <div className="border-t border-[#f4f0e8]/10 bg-[#111116] px-4 py-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-[#f4f0e8]">
                        {currentShot.title[locale]}
                      </p>
                      <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#d89b5b]">
                        {activeSlide + 1} / {gallery.length}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#a19c93]">
                      {currentShot.caption[locale]}
                    </p>
                  </div>
                </div>
              ) : (
                <div
                  className={`mt-7 w-full overflow-hidden rounded-2xl border border-[#f4f0e8]/10 ${
                    isMobile ? 'aspect-[4/5]' : 'aspect-[16/10]'
                  }`}
                >
                  <ProjectArtwork
                    variant={project.artworkVariant}
                    accentColor={project.accentColor}
                    image={activeCover}
                    alt={project.title[locale]}
                    index={project.index}
                  />
                </div>
              )}

              {/* Meta & Metrics Strip */}
              <div className="mt-7 grid grid-cols-2 gap-4 rounded-2xl border border-[#f4f0e8]/10 bg-[#111116] p-5 sm:grid-cols-4">
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#65625b] uppercase">
                    {copy.role}
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-[#f4f0e8]">{project.role[locale]}</p>
                </div>
                {project.metrics.map((m, idx) => (
                  <div key={idx}>
                    <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#65625b] uppercase">
                      {m.label[locale]}
                    </p>
                    <p className="mt-1.5 font-mono-tech text-sm font-medium text-[#d89b5b]">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Action Links if present */}
              {project.links &&
                (project.links.live || project.links.github || project.links.itch || project.links.play) && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#f4f0e8] px-4 py-2 text-xs font-semibold text-[#09090b] transition-colors hover:bg-[#d89b5b]"
                    >
                      <span>{copy.liveDemo}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.links.play && (
                    <a
                      href={project.links.play}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#f4f0e8] px-4 py-2 text-xs font-semibold text-[#09090b] transition-colors hover:bg-[#d89b5b]"
                    >
                      <GooglePlayIcon className="h-3.5 w-3.5" />
                      <span>{copy.playGoogle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#f4f0e8]/14 bg-[#14141a] px-4 py-2 text-xs font-medium text-[#f4f0e8] transition-colors hover:border-[#d89b5b]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>{copy.sourceCode}</span>
                    </a>
                  )}
                  {project.links.itch && (
                    <a
                      href={project.links.itch}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#d89b5b]/40 bg-[#d89b5b]/12 px-4 py-2 text-xs font-medium text-[#d89b5b] transition-colors hover:bg-[#d89b5b] hover:text-[#09090b]"
                    >
                      <ItchIoIcon className="h-3.5 w-3.5" />
                      <span>{copy.playItch}</span>
                    </a>
                  )}
                </div>
              )}

              {/* Direct Project Outreach & Share Link Strip */}
              {(() => {
                const contactEmail =
                  project.category === 'game' || project.category === 'mobile'
                    ? SITE_CONFIG.emails.games.address
                    : SITE_CONFIG.emails.studio.address;
                const subject =
                  locale === 'tr'
                    ? `[Ceriicode] ${project.title.tr} hakkında bilgi`
                    : `[Ceriicode] Inquiry regarding ${project.title.en}`;
                const templateMsg =
                  locale === 'tr'
                    ? `Merhaba Mehmet Bey, portfolyonuzdaki "${project.title.tr}" projesini inceledim. Benzer bir çözüm / demo hakkında bilgi alabilir miyim?`
                    : `Hi Mehmet, I reviewed "${project.title.en}" on your portfolio and would like to learn more about a similar build or live demo.`;
                const mailHref = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(templateMsg)}`;
                const shareUrl = `https://ceriicode.github.io/?proje=${encodeURIComponent(project.id)}`;

                return (
                  <div className="mt-6 rounded-2xl border border-[#d89b5b]/30 bg-[#d89b5b]/[0.06] p-4 sm:p-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#d89b5b] uppercase">
                          {locale === 'tr' ? 'HIZLI İLETİŞİM & PAYLAŞIM' : 'QUICK INQUIRY & DIRECT LINK'}
                        </p>
                        <p className="mt-1 text-xs text-[#d6d1c8]">
                          {locale === 'tr'
                            ? 'Bu proje veya benzeri bir çözüm hakkında bilgi/demo talep etmek ya da doğrudan paylaşmak için:'
                            : 'Request a demo, ask about a similar solution, or copy a direct link to this project:'}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3.5 flex flex-wrap items-center gap-2">
                      <a
                        href={mailHref}
                        className="inline-flex min-h-[38px] items-center gap-2 rounded-full bg-[#d89b5b] px-4 py-1.5 text-xs font-semibold text-[#09090b] transition-opacity hover:opacity-90"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>
                          {locale === 'tr' ? 'Bu proje için bilgi al' : 'Inquire about this project'}
                        </span>
                      </a>

                      {onCopyText && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              onCopyText(
                                shareUrl,
                                locale === 'tr'
                                  ? `Proje bağlantısı kopyalandı: ?proje=${project.id}`
                                  : `Direct link copied: ?proje=${project.id}`
                              )
                            }
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#f4f0e8]/16 bg-[#14141a] px-3.5 py-1.5 text-xs font-medium text-[#f4f0e8] transition-colors hover:border-[#d89b5b] hover:text-[#d89b5b]"
                          >
                            <Link2 className="h-3.5 w-3.5" />
                            <span>
                              {locale === 'tr' ? 'Proje Linkini Kopyala' : 'Copy Direct Link'}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              onCopyText(
                                templateMsg,
                                locale === 'tr'
                                  ? 'Hazır talep mesajı panoya kopyalandı'
                                  : 'Inquiry message copied to clipboard'
                              )
                            }
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#f4f0e8]/16 bg-[#14141a] px-3.5 py-1.5 text-xs font-medium text-[#a19c93] transition-colors hover:border-[#d89b5b] hover:text-[#f4f0e8]"
                          >
                            <Copy className="h-3.5 w-3.5" />
                            <span>
                              {locale === 'tr' ? 'Hazır Mesajı Kopyala' : 'Copy Inquiry Text'}
                            </span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })()}

              {/* Annotated Screenshots Grid — Always visible so non-video visitors see every screen & explanation */}
              {hasGallery && (
                <div className="mt-9 border-t border-[#f4f0e8]/8 pt-7">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.2em] text-[#d89b5b] uppercase">
                      <Images className="h-3.5 w-3.5" />
                      <span>
                        {locale === 'tr'
                          ? 'Ekran Görüntüleri & Açıklamalar'
                          : 'Screenshots & Visual Walkthrough'}
                      </span>
                    </h3>
                    <span className="font-mono-tech text-[10px] text-[#65625b]">
                      {locale === 'tr' ? 'Büyütmek için tıkla' : 'Click to expand'}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {gallery.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        onClick={() => setLightboxIdx(idx)}
                        className="group flex flex-col overflow-hidden rounded-xl border border-[#f4f0e8]/10 bg-[#111116] text-left transition-all duration-300 hover:border-[#d89b5b]/55 hover:bg-[#15151d]"
                      >
                        <div className="media-stage-dark relative aspect-[16/10] w-full overflow-hidden border-b border-[#f4f0e8]/8 bg-[#09090b]">
                          <img
                            src={shot.src}
                            alt={shot.title[locale]}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                          <span className="media-overlay-badge absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-full border border-[#f4f0e8]/20 bg-[#09090b]/85 px-2 py-0.5 font-mono-tech text-[9px] text-[#f4f0e8] backdrop-blur-md">
                            <Maximize2 className="h-2.5 w-2.5 text-[#d89b5b]" />
                            <span>0{idx + 1}</span>
                          </span>
                        </div>
                        <div className="p-3.5">
                          <p className="text-xs font-semibold text-[#f4f0e8] transition-colors group-hover:text-[#d89b5b]">
                            {shot.title[locale]}
                          </p>
                          <p className="mt-1 text-[11px] leading-relaxed text-[#a19c93]">
                            {shot.caption[locale]}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Narrative Sections */}
              <div className="mt-9 space-y-8 border-t border-[#f4f0e8]/8 pt-7">
                <div>
                  <h3 className="font-mono-tech text-[11px] tracking-[0.2em] text-[#d89b5b] uppercase">
                    {copy.overview}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#d6d1c8] sm:text-base">
                    {project.summary[locale]}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6 border-t border-[#f4f0e8]/8 pt-7 sm:grid-cols-2">
                  <div>
                    <h3 className="font-mono-tech text-[11px] tracking-[0.2em] text-[#a19c93] uppercase">
                      {copy.challenge}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#a19c93]">
                      {project.challenge[locale]}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-mono-tech text-[11px] tracking-[0.2em] text-[#a19c93] uppercase">
                      {copy.solution}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#a19c93]">
                      {project.solution[locale]}
                    </p>
                  </div>
                </div>

                {/* Highlights */}
                <div className="border-t border-[#f4f0e8]/8 pt-7">
                  <h3 className="font-mono-tech text-[11px] tracking-[0.2em] text-[#d89b5b] uppercase">
                    {copy.highlights}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {project.highlights[locale].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-[#e8e3da]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d89b5b]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="border-t border-[#f4f0e8]/8 pt-7">
                  <h3 className="font-mono-tech text-[11px] tracking-[0.2em] text-[#a19c93] uppercase">
                    {copy.stack}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#f4f0e8]/10 bg-[#14141a] px-3 py-1.5 font-mono-tech text-xs text-[#e8e3da]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Drawer Footer: Next / Previous */}
            <div className="flex items-center justify-between border-t border-[#f4f0e8]/10 bg-[#09090b]/90 px-6 py-4 backdrop-blur-md sm:px-8">
              <button
                type="button"
                onClick={() => prevProject && onSelectProject(prevProject)}
                className="inline-flex items-center gap-2 text-xs text-[#a19c93] transition-colors hover:text-[#f4f0e8]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>
                  {copy.prevProject}: {prevProject?.index}
                </span>
              </button>

              <span className="hidden font-mono-tech text-[10px] tracking-[0.14em] text-[#65625b] sm:inline">
                {copy.keyboardHint}
              </span>

              <button
                type="button"
                onClick={() => nextProject && onSelectProject(nextProject)}
                className="inline-flex items-center gap-2 text-xs text-[#a19c93] transition-colors hover:text-[#f4f0e8]"
              >
                <span>
                  {copy.nextProject}: {nextProject?.index}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>

          {/* Fullscreen Annotated Screenshot Lightbox */}
          <AnimatePresence>
            {lightboxShot && lightboxIdx !== null && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxIdx(null)}
                className="fixed inset-0 z-[70] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md sm:p-8"
              >
                <motion.div
                  initial={{ scale: 0.96, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.96, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                  className="media-stage-dark relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#f4f0e8]/18 bg-[#0c0c10] shadow-2xl"
                >
                  <div className="flex items-center justify-between border-b border-[#f4f0e8]/10 bg-[#111116] px-5 py-3">
                    <div className="min-w-0 pr-3">
                      <p className="truncate text-sm font-semibold text-[#f4f0e8]">
                        {lightboxShot.title[locale]}
                      </p>
                      <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[#d89b5b]">
                        {project.title[locale]} · {lightboxIdx + 1} / {gallery.length}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(null)}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#f4f0e8]/16 bg-[#09090b] text-[#f4f0e8] hover:border-[#d89b5b] hover:text-[#d89b5b]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-black p-2 sm:p-4">
                    <img
                      src={lightboxShot.src}
                      alt={lightboxShot.title[locale]}
                      className="max-h-[68vh] w-auto max-w-full rounded-lg object-contain"
                    />
                    {gallery.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxIdx((i) =>
                              i === null ? 0 : (i - 1 + gallery.length) % gallery.length
                            )
                          }
                          aria-label="Previous image"
                          className="media-overlay-badge absolute top-1/2 left-3 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#f4f0e8]/20 bg-[#09090b]/85 text-[#f4f0e8] hover:border-[#d89b5b] hover:text-[#d89b5b]"
                        >
                          <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxIdx((i) => (i === null ? 0 : (i + 1) % gallery.length))
                          }
                          aria-label="Next image"
                          className="media-overlay-badge absolute top-1/2 right-3 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#f4f0e8]/20 bg-[#09090b]/85 text-[#f4f0e8] hover:border-[#d89b5b] hover:text-[#d89b5b]"
                        >
                          <ChevronRight className="h-5 w-5" />
                        </button>
                      </>
                    )}
                  </div>

                  <div className="border-t border-[#f4f0e8]/10 bg-[#111116] px-5 py-3.5">
                    <p className="text-xs leading-relaxed text-[#d6d1c8] sm:text-sm">
                      {lightboxShot.caption[locale]}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </AnimatePresence>
  );
}

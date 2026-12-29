import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Film,
  Github,
  Monitor,
  Play,
  Smartphone,
  X,
} from 'lucide-react';
import type { Locale, ProjectItem } from '../types/portfolio';
import { UI_COPY } from '../data/site';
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
}

export function ProjectModal({
  project,
  locale,
  onClose,
  onSelectProject,
  onPlayVideo,
}: ProjectModalProps) {
  const copy = UI_COPY[locale].modal;
  const workCopy = UI_COPY[locale].work;
  const isMobile = useIsMobile();
  const [videoMode, setVideoMode] = useState<'desktop' | 'mobile'>(isMobile ? 'mobile' : 'desktop');

  useEffect(() => {
    setVideoMode(isMobile ? 'mobile' : 'desktop');
  }, [isMobile, project?.id]);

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
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && prevProject) onSelectProject(prevProject);
      if (e.key === 'ArrowRight' && nextProject) onSelectProject(nextProject);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onSelectProject, prevProject, nextProject]);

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

              {/* Hero Video Player or Architectural Artwork */}
              {project.video && activeVideoSrc ? (
                <div className="media-stage-dark mt-7 overflow-hidden rounded-2xl border border-[#f4f0e8]/12 bg-black">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f4f0e8]/10 bg-[#111116] px-4 py-2.5">
                    <span className="inline-flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.16em] text-[#d89b5b] uppercase">
                      <Film className="h-3.5 w-3.5" />
                      <span>
                        {workCopy.watchFilm} · {project.video.duration}
                      </span>
                    </span>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center rounded-full border border-[#f4f0e8]/14 bg-[#09090b] p-0.5 text-[10px] font-mono-tech">
                        <button
                          type="button"
                          onClick={() => setVideoMode('desktop')}
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 transition-colors ${
                            videoMode === 'desktop'
                              ? 'bg-[#d89b5b] text-[#09090b] font-semibold'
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
                              ? 'bg-[#d89b5b] text-[#09090b] font-semibold'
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

              {/* Narrative Sections */}
              <div className="mt-9 space-y-8">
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
        </div>
      )}
    </AnimatePresence>
  );
}

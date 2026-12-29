import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Images, LayoutGrid, List, Play } from 'lucide-react';
import type { Locale, ProjectCategory, ProjectItem } from '../types/portfolio';
import { UI_COPY } from '../data/site';
import { PROJECTS } from '../data/projects';
import { useIsMobile } from '../hooks/useViewport';
import { ProjectArtwork } from './ProjectArtwork';
import { GamesCatalog } from './GamesCatalog';
import {
  GooglePlayIcon,
  ItchIoIcon,
  SecurityShieldBadgeIcon,
  SpecialSparkIcon,
  WebAppIcon,
} from './PlatformIcons';
import type { ActiveVideoState } from './VideoShowcaseModal';

interface ProjectsSectionProps {
  locale: Locale;
  onSelectProject: (project: ProjectItem) => void;
  onPlayVideo: (video: ActiveVideoState) => void;
  onNotify: (msg: string) => void;
}

type CategoryFilter = 'all' | ProjectCategory;
type ViewMode = 'grid' | 'index';

const EASE = [0.22, 1, 0.36, 1] as const;

function CategoryEmblem({ cat }: { cat: CategoryFilter }) {
  switch (cat) {
    case 'web':
      return <WebAppIcon className="h-4 w-4 shrink-0" />;
    case 'ai':
      return <SecurityShieldBadgeIcon className="h-4 w-4 shrink-0" />;
    case 'mobile':
      return <GooglePlayIcon className="h-4 w-4 shrink-0" />;
    case 'game':
      return <ItchIoIcon className="h-4 w-4 shrink-0" />;
    case 'special':
      return <SpecialSparkIcon className="h-4 w-4 shrink-0" />;
    default:
      return null;
  }
}

export function ProjectsSection({
  locale,
  onSelectProject,
  onPlayVideo,
  onNotify,
}: ProjectsSectionProps) {
  const copy = UI_COPY[locale].work;
  const isMobile = useIsMobile();
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const categories: CategoryFilter[] = ['all', 'web', 'ai', 'mobile', 'game', 'special'];

  const filtered = useMemo(() => {
    if (category === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === category);
  }, [category]);

  return (
    <section id="work" className="relative border-t border-[#f4f0e8]/8 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8">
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
            <p className="mt-5 text-base leading-relaxed text-[#a19c93]">{copy.subtitle}</p>
          </div>

          {/* Distinct Platform-Badged Filter Tabs + View Switch */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#f4f0e8]/12 bg-[#101014] p-1.5 sm:rounded-full">
              {categories.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`relative inline-flex min-h-[38px] items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? 'text-[#09090b]'
                        : 'text-[#a19c93] hover:bg-[#f4f0e8]/[0.05] hover:text-[#f4f0e8]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="work-category-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#f4f0e8] shadow-sm"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      <CategoryEmblem cat={cat} />
                      <span>{copy.categories[cat]}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              role="group"
              aria-label="View mode"
              className="flex items-center rounded-full border border-[#f4f0e8]/12 bg-[#101014] p-1"
            >
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[#f4f0e8]/12 text-[#f4f0e8]'
                    : 'text-[#65625b] hover:text-[#a19c93]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>{copy.viewGrid}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('index')}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  viewMode === 'index'
                    ? 'bg-[#f4f0e8]/12 text-[#f4f0e8]'
                    : 'text-[#65625b] hover:text-[#a19c93]'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                <span>{copy.viewIndex}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Projects Content */}
        <AnimatePresence mode="wait">
          {viewMode === 'grid' ? (
            <motion.div
              key="grid-view"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2"
            >
              {filtered.map((project, idx) => {
                const coverImg = isMobile
                  ? project.imageMobile ?? project.imageDesktop
                  : project.imageDesktop ?? project.imageMobile;

                return (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.55, delay: idx * 0.05, ease: EASE }}
                    onClick={() => onSelectProject(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectProject(project);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`${project.title[locale]} — ${copy.openCase}`}
                    className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#f4f0e8]/10 bg-[#101014] transition-all duration-500 hover:border-[#d89b5b]/55 hover:bg-[#131318] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d89b5b]"
                  >
                    {/* Visual Stage — 4:5 vertical on mobile, 16:10 widescreen on PC */}
                    <div
                      className={`media-stage-dark relative w-full overflow-hidden border-b border-[#f4f0e8]/8 ${
                        isMobile ? 'aspect-[4/5]' : 'aspect-[16/10]'
                      }`}
                    >
                      <ProjectArtwork
                        variant={project.artworkVariant}
                        accentColor={project.accentColor}
                        image={coverImg}
                        alt={project.title[locale]}
                        index={project.index}
                      />

                      {/* Top badges overlay */}
                      <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                        <span className="media-overlay-badge inline-flex items-center gap-1.5 rounded-full border border-[#f4f0e8]/16 bg-[#09090b]/84 px-2.5 py-1 font-mono-tech text-[10px] tracking-[0.14em] text-[#f4f0e8] backdrop-blur-md">
                          <CategoryEmblem cat={project.category} />
                          <span>
                            {project.index} / {copy.categories[project.category].toUpperCase()}
                          </span>
                        </span>

                        <span className="media-overlay-badge rounded-full border border-emerald-400/35 bg-[#09090b]/84 px-2.5 py-1 font-mono-tech text-[10px] tracking-[0.12em] text-emerald-300 uppercase backdrop-blur-md">
                          {copy.statusLabels[project.status]}
                        </span>
                      </div>

                      {/* Promo Film + Screenshots Quick Pills */}
                      <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2">
                        {project.video ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onPlayVideo({
                                title: project.title[locale],
                                subtitle: copy.watchFilm,
                                video: project.video!,
                              });
                            }}
                            className="media-overlay-badge inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#d89b5b]/60 bg-[#09090b]/88 px-3.5 py-1.5 text-xs font-medium text-[#f4f0e8] shadow-[0_10px_30px_rgba(0,0,0,0.6)] backdrop-blur-md transition-all hover:scale-[1.03] hover:bg-[#d89b5b] hover:text-[#09090b]"
                          >
                            <Play className="h-3.5 w-3.5 fill-current" />
                            <span>{copy.watchFilm}</span>
                            <span className="font-mono-tech text-[10px] opacity-80">
                              {project.video.duration}
                            </span>
                          </button>
                        ) : (
                          <span />
                        )}

                        {project.gallery && project.gallery.length > 0 && (
                          <span className="media-overlay-badge inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[#f4f0e8]/20 bg-[#09090b]/84 px-3 py-1 font-mono-tech text-[10px] tracking-[0.12em] text-[#f4f0e8] backdrop-blur-md transition-colors group-hover:border-[#d89b5b]/60 group-hover:text-[#d89b5b]">
                            <Images className="h-3 w-3" />
                            <span>
                              {locale === 'tr' ? 'Görseller & Detay' : 'Screens & Details'}
                            </span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#f4f0e8] transition-colors group-hover:text-[#d89b5b] sm:text-2xl">
                            {project.title[locale]}
                          </h3>
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#f4f0e8]/12 text-[#a19c93] transition-all duration-300 group-hover:border-[#d89b5b] group-hover:bg-[#d89b5b] group-hover:text-[#09090b]">
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>

                        <p className="mt-2.5 text-sm leading-relaxed text-[#a19c93]">
                          {project.subtitle[locale]}
                        </p>
                      </div>

                      <div className="mt-7 border-t border-[#f4f0e8]/8 pt-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap gap-1.5">
                            {project.stack.slice(0, 4).map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-[#f4f0e8]/10 bg-[#09090b]/70 px-2 py-0.5 font-mono-tech text-[11px] text-[#a19c93]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <span className="font-mono-tech text-xs text-[#65625b]">
                            {project.year}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="index-view"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="mt-14 overflow-hidden rounded-2xl border border-[#f4f0e8]/10 bg-[#101014]"
            >
              <div className="hidden grid-cols-12 border-b border-[#f4f0e8]/10 bg-[#0d0d11] px-6 py-3.5 font-mono-tech text-[10px] tracking-[0.2em] text-[#65625b] uppercase md:grid">
                <div className="col-span-1">{copy.tableCols.index}</div>
                <div className="col-span-4">{copy.tableCols.project}</div>
                <div className="col-span-2">{copy.tableCols.discipline}</div>
                <div className="col-span-4">{copy.tableCols.stack}</div>
                <div className="col-span-1 text-right">{copy.tableCols.year}</div>
              </div>

              <div className="divide-y divide-[#f4f0e8]/8">
                {filtered.map((project) => {
                  const isHovered = hoveredId === project.id;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => onSelectProject(project)}
                      onMouseEnter={() => setHoveredId(project.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      className="group grid w-full grid-cols-1 items-center gap-3 px-6 py-5 text-left transition-colors hover:bg-[#f4f0e8]/[0.03] md:grid-cols-12"
                    >
                      <div className="font-mono-tech text-xs text-[#d89b5b] md:col-span-1">
                        {project.index}
                      </div>

                      <div className="md:col-span-4">
                        <div className="flex items-center gap-2.5">
                          <span className="text-base font-medium text-[#f4f0e8] transition-colors group-hover:text-[#d89b5b]">
                            {project.title[locale]}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#65625b] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#d89b5b]" />
                        </div>
                        <p className="mt-1 text-xs text-[#a19c93] line-clamp-1">
                          {project.subtitle[locale]}
                        </p>
                      </div>

                      <div className="md:col-span-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f4f0e8]/10 bg-[#09090b] px-2.5 py-0.5 font-mono-tech text-[10px] text-[#a19c93]">
                          <CategoryEmblem cat={project.category} />
                          <span>{copy.categories[project.category]}</span>
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1.5 md:col-span-4">
                        {project.stack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#f4f0e8]/10 bg-[#09090b]/70 px-2 py-0.5 font-mono-tech text-[11px] text-[#a19c93]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between md:col-span-1 md:justify-end">
                        <span className="font-mono-tech text-xs text-[#65625b]">{project.year}</span>
                        {isHovered && (
                          <span className="hidden h-1.5 w-1.5 rounded-full bg-[#d89b5b] md:ml-2.5 md:inline-block" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 4-Tab Prominent Platform Games & Custom Keepsakes Catalog */}
        <GamesCatalog locale={locale} onNotify={onNotify} onPlayVideo={onPlayVideo} />
      </div>
    </section>
  );
}

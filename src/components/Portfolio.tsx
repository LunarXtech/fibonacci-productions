import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  Eye,
  Play,
  X,
} from 'lucide-react';
import {
  PHOTO_WORKS,
  SOCIAL_DESIGNS,
  VIDEO_WORKS,
  WEB_PROJECTS,
  type VideoWork,
} from '../data/content';

export type PortfolioTabKey = 'all' | 'videography' | 'photography' | 'web' | 'social';

const TABS: Array<{ key: PortfolioTabKey; label: string }> = [
  { key: 'all', label: 'All Featured' },
  { key: 'videography', label: 'Videography' },
  { key: 'photography', label: 'Photography' },
  { key: 'web', label: 'Web Design' },
  { key: 'social', label: 'Social Media' },
];

interface PortfolioProps {
  onOpenVideo: (video: VideoWork) => void;
  activeTab: PortfolioTabKey;
  onTabChange: (tab: PortfolioTabKey) => void;
}

export function Portfolio({
  onOpenVideo,
  activeTab,
  onTabChange,
}: PortfolioProps) {
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    title: string;
    subtitle: string;
    externalUrl?: string;
  } | null>(null);

  return (
    <section
      id="work"
      aria-labelledby="portfolio-heading"
      className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
    >
      {/* Header */}
      <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.34em] text-gold">
            02 / Selected Work
          </p>
          <h2
            id="portfolio-heading"
            className="font-serif text-4xl font-medium tracking-tight text-ivory sm:text-5xl lg:text-6xl"
          >
            Curated{' '}
            <span className="italic text-gold-light">production &amp; digital</span>{' '}
            portfolio.
          </h2>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="inline-flex flex-wrap gap-1.5 rounded-full border border-white/10 bg-velvet/90 p-1.5 backdrop-blur-md"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onTabChange(tab.key)}
                className={`relative rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${
                  isActive ? 'text-obsidian' : 'text-silver hover:text-ivory'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="portfolio-tab-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gold-gradient"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* VIDEOGAPHY SECTION */}
      {(activeTab === 'all' || activeTab === 'videography') && (
        <div className="mb-16">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-gold-light">
              Cinematic Videography &amp; Showreels
            </h3>
            <span className="font-mono text-[11px] text-silver">
              0{VIDEO_WORKS.length} Films
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {VIDEO_WORKS.map((video, idx) => (
              <motion.article
                key={video.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                onClick={() => onOpenVideo(video)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenVideo(video);
                  }
                }}
                className="group luxury-card cursor-pointer overflow-hidden rounded-3xl"
              >
                <div className="relative aspect-video overflow-hidden bg-velvet">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/60 bg-obsidian/70 text-gold-light shadow-[0_0_32px_rgba(212,175,55,0.35)] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-gold group-hover:text-obsidian">
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </span>
                  </div>
                  <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-obsidian/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-gold-light backdrop-blur-md">
                    {video.category}
                  </span>
                </div>

                <div className="p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-silver">
                    {video.location}
                  </p>
                  <h4 className="mt-2 font-serif text-2xl font-medium text-ivory transition-colors group-hover:text-gold-light">
                    {video.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/70">
                    {video.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      )}

      {/* WEB DESIGN SECTION */}
      {(activeTab === 'all' || activeTab === 'web') && (
        <div className="mb-16">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-gold-light">
              Bespoke Web Design &amp; Development
            </h3>
            <span className="font-mono text-[11px] text-silver">
              0{WEB_PROJECTS.length} Live Websites
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {(activeTab === 'all' ? WEB_PROJECTS.slice(0, 4) : WEB_PROJECTS).map(
              (project, idx) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="group luxury-card flex flex-col overflow-hidden rounded-2xl"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-velvet">
                    <img
                      src={project.image}
                      alt={`${project.name} website design by Fibonacci Productions`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center gap-3 bg-obsidian/75 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxImage({
                            src: project.image,
                            title: project.name,
                            subtitle: `${project.category} · ${project.domain}`,
                            externalUrl: project.url,
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-obsidian/90 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-gold-light hover:bg-gold hover:text-obsidian"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Preview</span>
                      </button>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-ivory hover:border-gold hover:text-gold-light"
                        aria-label={`Visit ${project.name}`}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-1 items-center justify-between p-4">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold/80">
                        {project.category}
                      </p>
                      <h4 className="mt-0.5 font-serif text-xl font-medium text-ivory">
                        {project.name}
                      </h4>
                      <p className="font-mono text-[11px] text-silver">
                        {project.domain}
                      </p>
                    </div>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-silver transition-colors hover:border-gold/50 hover:text-gold-light"
                      aria-label={`Open ${project.name}`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </motion.article>
              )
            )}
          </div>

          {activeTab === 'all' && (
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => onTabChange('web')}
                className="font-mono text-xs uppercase tracking-[0.24em] text-gold-light underline decoration-gold/40 underline-offset-8 transition-colors hover:text-ivory"
              >
                View all {WEB_PROJECTS.length} live websites →
              </button>
            </div>
          )}
        </div>
      )}

      {/* PHOTOGRAPHY SECTION */}
      {(activeTab === 'all' || activeTab === 'photography') && (
        <div className="mb-16">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-gold-light">
              Editorial &amp; Commercial Photography
            </h3>
            <span className="font-mono text-[11px] text-silver">
              0{PHOTO_WORKS.length} Frames
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(activeTab === 'all' ? PHOTO_WORKS.slice(0, 3) : PHOTO_WORKS).map(
              (photo, idx) => (
                <motion.figure
                  key={photo.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  onClick={() =>
                    setLightboxImage({
                      src: photo.image,
                      title: photo.title,
                      subtitle: photo.category,
                    })
                  }
                  className="group luxury-card relative aspect-[4/5] cursor-pointer overflow-hidden rounded-2xl"
                >
                  <img
                    src={photo.image}
                    alt={`${photo.title} — ${photo.category} by Fibonacci Productions`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-gold-light">
                      {photo.category}
                    </p>
                    <p className="mt-1 font-serif text-xl text-ivory">
                      {photo.title}
                    </p>
                  </figcaption>
                </motion.figure>
              )
            )}
          </div>
        </div>
      )}

      {/* SOCIAL MEDIA & CAMPAIGN DESIGN SECTION */}
      {(activeTab === 'all' || activeTab === 'social') && (
        <div className="mb-20">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-gold-light">
              Social Media &amp; Campaign Creative
            </h3>
            <span className="font-mono text-[11px] text-silver">
              {SOCIAL_DESIGNS.length} Campaign Pieces
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {(activeTab === 'all'
              ? SOCIAL_DESIGNS.slice(0, 4)
              : SOCIAL_DESIGNS
            ).map((item, idx) => (
              <motion.figure
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                onClick={() =>
                  setLightboxImage({
                    src: item.full,
                    title: item.title,
                    subtitle: `${item.brand} · Social Campaign`,
                  })
                }
                className="group luxury-card relative aspect-square cursor-pointer overflow-hidden rounded-2xl"
              >
                <img
                  src={item.thumb}
                  alt={`${item.brand} — ${item.title}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold-light">
                    {item.brand}
                  </p>
                  <p className="mt-0.5 font-serif text-lg text-ivory">
                    {item.title}
                  </p>
                </figcaption>
              </motion.figure>
            ))}
          </div>

          {activeTab === 'all' && (
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => onTabChange('social')}
                className="font-mono text-xs uppercase tracking-[0.24em] text-gold-light underline decoration-gold/40 underline-offset-8 transition-colors hover:text-ivory"
              >
                Explore all {SOCIAL_DESIGNS.length} social campaigns →
              </button>
            </div>
          )}
        </div>
      )}

      {/* Image / Website Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-obsidian/92 p-4 backdrop-blur-xl sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-gold/30 bg-velvet shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-gold-light">
                    {lightboxImage.subtitle}
                  </p>
                  <h4 className="font-serif text-2xl text-ivory">
                    {lightboxImage.title}
                  </h4>
                </div>
                <div className="flex items-center gap-3">
                  {lightboxImage.externalUrl && (
                    <a
                      href={lightboxImage.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-gold-light hover:bg-gold hover:text-obsidian"
                    >
                      <span>Visit Live</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setLightboxImage(null)}
                    aria-label="Close preview"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-ivory hover:border-gold hover:text-gold-light"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>
              <div className="flex max-h-[75vh] items-center justify-center overflow-auto bg-obsidian p-4">
                <img
                  src={lightboxImage.src}
                  alt={lightboxImage.title}
                  className="max-h-[70vh] w-auto rounded-xl object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

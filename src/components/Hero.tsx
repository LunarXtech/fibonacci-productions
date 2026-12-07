import { motion } from 'framer-motion';
import { ArrowDownRight, Play, Sparkles } from 'lucide-react';
import { BRAND } from '../data/content';
import { HeroSpiralEmblem } from './HeroSpiralEmblem';

interface HeroProps {
  onOpenShowreel: () => void;
}

const MARQUEE_ITEMS = [
  'PHOTOGRAPHY',
  'VIDEOGRAPHY',
  'WEB DESIGN',
  'SOCIAL MEDIA',
  'MELBOURNE VIC',
  'ADELAIDE SA',
  'GOLDEN RATIO CRAFT',
];

export function Hero({ onOpenShowreel }: HeroProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-28"
    >
      {/* Full-bleed Ambient Showreel Background Video */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="h-full w-full scale-105 object-cover opacity-45"
        >
          <source src={BRAND.heroVideoUrl} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/90 via-obsidian/65 to-obsidian" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgb(var(--c-obsidian))_85%)]" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-4 pb-16 pt-6 text-center sm:px-6 lg:px-8">
        {/* Top Original Scrolling Fibonacci Spiral Emblem */}
        <HeroSpiralEmblem />

        {/* Telemetry & Location Bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-6 inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-gold/25 bg-obsidian/70 px-4 py-1.5 backdrop-blur-md"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-ivory/90">
            <span className="h-2 w-2 animate-pulse rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]" />
            REC
          </span>
          <span className="h-3 w-px bg-gold/30" />
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold-light">
            Melbourne · Adelaide · Australia
          </span>
          <span className="hidden h-3 w-px bg-gold/30 sm:inline-block" />
          <span className="hidden font-mono text-[11px] tracking-[0.18em] text-silver sm:inline-block">
            φ 1.618
          </span>
        </motion.div>

        {/* Sub-discipline Triad from original homepage */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18 }}
          className="mb-4 font-mono text-xs uppercase tracking-[0.42em] text-silver"
        >
          Frames &nbsp;·&nbsp; Stories &nbsp;·&nbsp; Motion
        </motion.p>

        {/* Grand Luxury Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25 }}
          className="max-w-5xl font-serif text-5xl font-medium leading-[0.98] tracking-tight text-ivory sm:text-7xl lg:text-[5.8rem]"
        >
          Fibonacci{' '}
          <span className="text-gold-shimmer italic font-normal">
            Productions
          </span>
        </motion.h1>

        {/* Core Positioning & SEO-rich Subcopy */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.36 }}
          className="mt-7 max-w-2xl text-base font-light leading-relaxed text-ivory/75 sm:text-lg"
        >
          Inspired by the Golden Ratio — the programming code of nature. We unite{' '}
          <strong className="font-medium text-ivory">Photography</strong>,{' '}
          <strong className="font-medium text-ivory">Videography</strong>,{' '}
          <strong className="font-medium text-ivory">Web Design</strong>, and{' '}
          <strong className="font-medium text-ivory">Social Media</strong> under
          one luxury creative studio serving Melbourne and Adelaide.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.46 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-2.5 rounded-full bg-gold-gradient px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-obsidian shadow-[0_12px_36px_-8px_rgba(212,175,55,0.5)] transition-transform duration-300 hover:scale-[1.03]"
          >
            <span>Explore Our Work</span>
            <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>

          <button
            type="button"
            onClick={onOpenShowreel}
            className="group inline-flex items-center gap-3 rounded-full border border-gold/40 bg-obsidian/70 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ivory backdrop-blur-md transition-all duration-300 hover:border-gold hover:bg-gold/10 hover:text-gold-light"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold/20 text-gold-light transition-transform duration-300 group-hover:scale-110">
              <Play className="h-3 w-3 fill-current" />
            </span>
            <span>Watch Showreel</span>
          </button>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ivory/85 transition-colors hover:border-white/35 hover:text-ivory"
          >
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            <span>Start a Project</span>
          </a>
        </motion.div>
      </div>

      {/* Bottom Infinite Luxury Discipline Marquee */}
      <div className="relative z-10 border-y border-gold/15 bg-velvet/75 py-4 backdrop-blur-md">
        <div className="flex w-max animate-marquee items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (label, idx) => (
              <div
                key={idx}
                className="flex items-center gap-10 font-mono text-xs uppercase tracking-[0.32em] text-ivory/75"
              >
                <span>{label}</span>
                <span className="h-1.5 w-1.5 rotate-45 bg-gold/70" />
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}

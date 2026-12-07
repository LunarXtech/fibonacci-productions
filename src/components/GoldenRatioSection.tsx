import { useState } from 'react';
import { motion } from 'framer-motion';
import { BRAND } from '../data/content';

const SEQUENCE_STEPS = [
  { n: 1, label: '01 · Concept', note: 'Every brand starts with a single authentic spark.' },
  { n: 1, label: '02 · Direction', note: 'Visual moodboards, lighting, and narrative framing.' },
  { n: 2, label: '03 · Capture', note: 'Cinema-grade photography and motion production.' },
  { n: 3, label: '04 · Design', note: 'Web experiences sculpted with golden-ratio balance.' },
  { n: 5, label: '05 · Amplify', note: 'Social campaigns that build loyal communities.' },
  { n: 8, label: '06 · Compound', note: 'Each project elevates the next in a living spiral.' },
  { n: 13, label: '07 · Legacy', note: 'Timeless visual identity across Melbourne & Adelaide.' },
];

export function GoldenRatioSection() {
  const [activeIndex, setActiveIndex] = useState<number>(6);

  return (
    <section
      id="golden-ratio"
      aria-labelledby="golden-ratio-heading"
      className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
    >
      <div className="luxury-card overflow-hidden rounded-[2rem] p-8 sm:p-12 lg:p-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Copy & Interactive Sequence */}
          <div className="lg:col-span-7">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.34em] text-gold">
              03 / Our Name · φ 1.618
            </p>
            <h2
              id="golden-ratio-heading"
              className="font-serif text-4xl font-medium leading-tight text-ivory sm:text-5xl"
            >
              Inspired by the{' '}
              <span className="italic text-gold-light">Golden Ratio</span> — the
              programming code of nature.
            </h2>

            <p className="mt-6 text-sm leading-relaxed text-ivory/80 sm:text-base">
              The name &ldquo;Fibonacci&rdquo; comes from the Fibonacci sequence
              and the golden ratio found at the foundation of natural creation —
              from the arrangement of flower petals and sunflower seeds to the
              scales of a pine cone and human facial structure. It is almost as
              if the creator left a signature in every corner of the universe,
              which as creators ourselves we could never leave unappreciated.
            </p>

            <p className="mt-4 text-sm leading-relaxed text-silver sm:text-base">
              Start with two squares, each one unit wide. Add a square as wide
              as the last two combined — growing from{' '}
              <span className="font-mono text-gold-light">
                1, 1, 2, 3, 5, 8, 13
              </span>
              . Draw a quarter-circle through each square and the arcs join into
              a spiral. What we learn from one film, shoot, website, or campaign
              shapes and elevates the next.
            </p>

            {/* Interactive Sequence Selector */}
            <div className="mt-8">
              <div className="flex flex-wrap gap-2">
                {SEQUENCE_STEPS.map((step, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={`${step.n}-${idx}`}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`flex h-12 min-w-[3.2rem] items-center justify-center rounded-xl border px-3 font-mono text-sm transition-all duration-300 ${
                        active
                          ? 'border-gold bg-gold text-obsidian font-semibold shadow-[0_0_24px_rgba(212,175,55,0.4)]'
                          : 'border-white/10 bg-obsidian/70 text-ivory/75 hover:border-gold/40 hover:text-gold-light'
                      }`}
                    >
                      {step.n}
                    </button>
                  );
                })}
              </div>

              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="mt-5 rounded-2xl border border-gold/20 bg-obsidian/70 p-4"
              >
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-gold-light">
                  {SEQUENCE_STEPS[activeIndex].label}
                </p>
                <p className="mt-1 text-sm text-ivory/85">
                  {SEQUENCE_STEPS[activeIndex].note}
                </p>
              </motion.div>
            </div>
          </div>

          {/* Right Visual: Mona Lisa Golden Ratio Artwork + Live SVG Spiral Overlay */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border border-gold/40 bg-[#0B0B10] shadow-2xl">
              <img
                src={BRAND.goldenRatioArtUrl}
                alt="Golden Ratio Fibonacci spiral proportion study"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover opacity-100 contrast-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15" />

              {/* Precision Golden Rectangle SVG Overlay */}
              <svg
                viewBox="0 0 340 210"
                className="pointer-events-none absolute inset-x-4 bottom-4 h-auto w-[calc(100%-2rem)] rounded-2xl border border-[#D4AF37]/45 bg-black/80 p-3 backdrop-blur-md"
                aria-hidden="true"
              >
                <rect
                  x="5"
                  y="5"
                  width="330"
                  height="200"
                  fill="none"
                  stroke="rgba(212,175,55,0.45)"
                  strokeWidth="1"
                />
                <line
                  x1="205"
                  y1="5"
                  x2="205"
                  y2="205"
                  stroke="rgba(212,175,55,0.38)"
                  strokeWidth="1"
                />
                <line
                  x1="205"
                  y1="128"
                  x2="335"
                  y2="128"
                  stroke="rgba(212,175,55,0.38)"
                  strokeWidth="1"
                />
                <line
                  x1="255"
                  y1="128"
                  x2="255"
                  y2="205"
                  stroke="rgba(212,175,55,0.38)"
                  strokeWidth="1"
                />
                <motion.path
                  d="M 5 205 A 200 200 0 0 1 205 5 A 130 123 0 0 1 335 128 A 80 77 0 0 1 255 205 A 50 47 0 0 1 205 158"
                  fill="none"
                  stroke="#F3E5AB"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0.25 }}
                  animate={{ pathLength: (activeIndex + 1) / SEQUENCE_STEPS.length }}
                  transition={{ duration: 0.6, ease: 'easeInOut' }}
                />
                <text
                  x="16"
                  y="24"
                  fill="#F3E5AB"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="2"
                >
                  GOLDEN SPIRAL · 1:1.618
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

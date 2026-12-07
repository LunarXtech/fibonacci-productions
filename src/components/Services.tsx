import { motion } from 'framer-motion';
import { ArrowUpRight, Camera, Film, Globe, Share2 } from 'lucide-react';
import { SERVICE_PILLARS, type ServicePillar } from '../data/content';
import type { PortfolioTabKey } from './Portfolio';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
  onOpenPortfolioTab: (tab: PortfolioTabKey) => void;
}

const ICONS: Record<string, typeof Camera> = {
  photography: Camera,
  videography: Film,
  'web-design': Globe,
  'social-media': Share2,
};

const SERVICE_TO_TAB: Record<string, PortfolioTabKey> = {
  photography: 'photography',
  videography: 'videography',
  'web-design': 'web',
  'social-media': 'social',
};

export function Services({
  onSelectService,
  onOpenPortfolioTab,
}: ServicesProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
    >
      {/* Section Header */}
      <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.34em] text-gold">
            01 / What We Do
          </p>
          <h2
            id="services-heading"
            className="font-serif text-4xl font-medium tracking-tight text-ivory sm:text-5xl lg:text-6xl"
          >
            Four disciplines.{' '}
            <span className="italic text-gold-light">One seamless vision.</span>
          </h2>
        </div>
        <p className="max-w-xl text-sm leading-relaxed text-silver sm:text-base">
          From the first frame to the final click — we align photographers,
          filmmakers, web engineers, and social strategists around one brief so
          your brand commands attention across Melbourne, Adelaide, and beyond.
        </p>
      </div>

      {/* 4 Luxury Interactive Service Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {SERVICE_PILLARS.map((service: ServicePillar, idx: number) => {
          const Icon = ICONS[service.id] ?? Camera;
          const targetTab = SERVICE_TO_TAB[service.id] ?? 'all';
          return (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.08 }}
              onClick={() => onOpenPortfolioTab(targetTab)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenPortfolioTab(targetTab);
                }
              }}
              aria-label={`View ${service.title} portfolio`}
              className="group luxury-card relative flex cursor-pointer flex-col overflow-hidden rounded-3xl"
            >
              {/* Crisp Full-Visibility Visual Header */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0B10]">
                <img
                  src={service.image}
                  alt={service.seoKeywords}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/25" />

                {/* Floating Number & Discipline Icon */}
                <div className="absolute inset-x-5 top-5 flex items-center justify-between">
                  <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-black/65 px-3.5 py-1.5 backdrop-blur-md">
                    <span className="font-mono text-xs tracking-[0.22em] text-[#F3E5AB]">
                      {service.number}
                    </span>
                    <span className="h-3 w-px bg-white/25" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/85">
                      {service.subtitle}
                    </span>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#D4AF37]/50 bg-black/65 text-[#F3E5AB] backdrop-blur-md transition-all duration-300 group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#050507]">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
              </div>

              {/* Content Body */}
              <div className="relative z-10 flex flex-1 flex-col justify-between p-7 sm:p-8">
                <div>
                  <h3 className="font-serif text-3xl font-medium text-ivory transition-colors group-hover:text-gold-light sm:text-4xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/75 sm:text-base">
                    {service.description}
                  </p>

                  {/* Deliverable Chips */}
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-white/10 bg-obsidian/70 px-3.5 py-1.5 text-xs text-ivory/80 backdrop-blur-sm transition-colors group-hover:border-gold/30"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Enquire Link */}
                <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-silver transition-colors group-hover:text-gold-light">
                    View {service.title} Work →
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectService(service.title);
                    }}
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-gold-light transition-colors hover:text-ivory"
                  >
                    <span>Book {service.title}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

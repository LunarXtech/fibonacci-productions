import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, MapPin, Sparkles } from 'lucide-react';
import { BRAND, STUDIO_STATS } from '../data/content';

const FAQS = [
  {
    q: 'Do you service both Melbourne and Adelaide in person?',
    a: 'Yes. Our crews operate across Melbourne, Victoria and Adelaide, South Australia — including regional destinations like the Barossa Valley — delivering on-location photography and videography alongside full-stack web design and social media management.',
  },
  {
    q: 'Can we bundle photography, videography, web design, and social media?',
    a: 'Absolutely. That is our signature advantage. Because our photographers, filmmakers, web developers, and social strategists work around the same brief, your brand visuals stay cohesive from your Instagram reels and Meta ads straight through to your website.',
  },
  {
    q: 'What types of businesses and events do you work with?',
    a: 'We partner with hospitality venues, luxury lifestyle & fashion labels, automotive brands, corporate teams, music artists, live events, and couples seeking editorial wedding films and photography.',
  },
  {
    q: 'Are your websites optimised for Australian Google search (SEO)?',
    a: 'Yes. Every website we build — whether custom-coded, Framer, or WordPress — is engineered with clean semantic architecture, fast Core Web Vitals, and local SEO targeting customers across Melbourne, Adelaide, and wider Australia.',
  },
];

export function AboutAndLocations() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
    >
      {/* Top Story Split */}
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl border border-gold/25 bg-velvet">
            <img
              src={BRAND.photographerPortraitUrl}
              alt="Fibonacci Productions creative director and filmmaker in Melbourne"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent" />
            <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-gold/25 bg-obsidian/80 p-4 backdrop-blur-md">
              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-gold-light">
                Shaping Stories With Passion
              </p>
              <p className="mt-1 font-serif text-lg italic text-ivory">
                &ldquo;Not just beautiful visuals, but meaningful stories.&rdquo;
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.34em] text-gold">
            04 / About Fibonacci Productions
          </p>
          <h2
            id="about-heading"
            className="font-serif text-4xl font-medium leading-tight text-ivory sm:text-5xl"
          >
            A studio across borders —{' '}
            <span className="italic text-gold-light">
              crafted for Melbourne &amp; Adelaide.
            </span>
          </h2>

          <p className="mt-6 text-base leading-relaxed text-ivory/80">
            We believe every brand has a story worth telling. Every couple has a
            moment worth preserving. Every artist has a vision worth realising.
            We don&apos;t believe in cookie-cutter production — every project is
            approached with fresh eyes, genuine creative investment, and a
            commitment to quality that shows in every frame.
          </p>

          <p className="mt-4 text-base leading-relaxed text-silver">
            With 5+ years of experience in Australia and 15+ years of creative
            roots in Sri Lanka spanning 6 countries, we&apos;re not just a
            production house or digital agency. We&apos;re collaborators,
            creatives, and craftspeople genuinely invested in making your brand
            unforgettable.
          </p>

          {/* Animated Stats Grid */}
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {STUDIO_STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="rounded-2xl border border-white/10 bg-velvet/80 p-4"
              >
                <p className="font-serif text-3xl font-semibold text-gold-light sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium text-ivory">
                  {stat.label}
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-silver">
                  {stat.sub}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Melbourne & Adelaide Local SEO Authority Hub */}
      <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-2">
        <article className="luxury-card rounded-3xl p-8">
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold-light">
              <MapPin className="h-4 w-4" />
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-gold">
                Victoria Hub
              </p>
              <h3 className="font-serif text-2xl font-medium text-ivory">
                Melbourne, Victoria
              </h3>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-ivory/75">
            Partnering with Melbourne brands, hospitality venues, fashion
            labels, and corporate leaders across the CBD, inner-city creative
            precincts, and greater Victoria for commercial videography,
            editorial photography, conversion-focused web design, and paid
            social media growth.
          </p>
        </article>

        <article className="luxury-card rounded-3xl p-8">
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold-light">
              <MapPin className="h-4 w-4" />
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-gold">
                South Australia Hub
              </p>
              <h3 className="font-serif text-2xl font-medium text-ivory">
                Adelaide, South Australia
              </h3>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-ivory/75">
            Delivering cinematic production and digital strategy across Adelaide
            and the Barossa Valley — from live music sets, luxury weddings, and
            hospitality storytelling to custom websites and local South
            Australian SEO campaigns that turn views into bookings.
          </p>
        </article>
      </div>

      {/* FAQ Accordion for SEO & Client Clarity */}
      <div className="mt-20">
        <div className="mb-8 flex items-center gap-3">
          <Sparkles className="h-4 w-4 text-gold" />
          <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-gold-light">
            Frequently Asked Questions — Melbourne &amp; Adelaide
          </h3>
        </div>
        <div className="divide-y divide-white/10 rounded-3xl border border-white/10 bg-velvet/70 px-6 backdrop-blur-md sm:px-8">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="font-serif text-xl text-ivory sm:text-2xl">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-gold transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-silver sm:text-base">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { ArrowUp, Instagram } from 'lucide-react';
import { BRAND } from '../data/content';
import type { ThemeMode } from './ThemeSlider';

interface FooterProps {
  theme: ThemeMode;
}

export function Footer({ theme }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-gold/15 bg-obsidian/90 pb-20 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <img
              src={BRAND.logoUrl}
              alt="Fibonacci Productions"
              className={`h-8 w-auto object-contain transition-all duration-300 ${
                theme === 'dark' ? 'invert brightness-200' : 'brightness-90'
              }`}
            />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-silver">
              {BRAND.tagline} Luxury photography, cinematic videography, bespoke
              web design, and social media management in Melbourne, VIC and
              Adelaide, SA.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-gold-light">
              Disciplines
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/75">
              <li>
                <a href="#services" className="hover:text-gold-light">
                  Photography
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-gold-light">
                  Videography
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-gold-light">
                  Web Design &amp; Local SEO
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-gold-light">
                  Social Media &amp; Ads
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-gold-light">
              Direct Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/75">
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="hover:text-gold-light"
                >
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a href={BRAND.phoneHref} className="hover:text-gold-light">
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li className="text-silver">
                Melbourne, Victoria &nbsp;·&nbsp; Adelaide, South Australia
              </li>
              <li className="pt-1">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-gold-light hover:text-ivory"
                >
                  <Instagram className="h-4 w-4" />
                  <span>@fibonacci.productions</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="font-mono text-[11px] text-silver">
            © {new Date().getFullYear()} Fibonacci Productions · Melbourne &amp;
            Adelaide, Australia. All rights reserved.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-gold-light hover:text-ivory"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

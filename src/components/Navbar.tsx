import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BRAND } from '../data/content';
import type { ThemeMode } from './ThemeSlider';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#work' },
  { label: 'Golden Ratio', href: '#golden-ratio' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  theme: ThemeMode;
}

export function Navbar({ theme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between rounded-full px-5 py-3 transition-all duration-500 ${
            scrolled
              ? 'luxury-glass shadow-2xl shadow-black/60'
              : 'border border-white/10 bg-obsidian/40 backdrop-blur-md'
          }`}
        >
          {/* Logo */}
          <a
            href="#home"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="Fibonacci Productions Home"
          >
            <img
              src={BRAND.logoUrl}
              alt="Fibonacci Productions Logo"
              className={`h-7 w-auto object-contain transition-all duration-300 group-hover:scale-105 sm:h-8 ${
                theme === 'dark' ? 'invert brightness-200' : 'brightness-90'
              }`}
            />
            <span className="hidden border-l border-gold/25 pl-3 font-mono text-[10px] uppercase tracking-[0.26em] text-gold-light/80 lg:inline-block">
              MEL · ADL
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative text-xs font-medium uppercase tracking-[0.2em] text-ivory/75 transition-colors hover:text-gold-light"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right CTA */}
          <div className="hidden items-center gap-3 md:flex">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/10 px-5 py-2 text-xs font-medium uppercase tracking-[0.18em] text-gold-light transition-all duration-300 hover:border-gold hover:bg-gold hover:text-obsidian"
            >
              <span>Free Quote</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-ivory md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mx-4 mt-3 rounded-3xl luxury-glass p-6 shadow-2xl md:hidden"
          >
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-white/10 pb-3 text-sm uppercase tracking-[0.22em] text-ivory/90 hover:text-gold-light"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-obsidian"
              >
                <span>Get a Free Quote</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

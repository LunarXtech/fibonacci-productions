import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { BRAND } from '../data/content';

const SERVICES_LIST = [
  'Photography',
  'Videography',
  'Web Design',
  'Social Media',
];

const CITIES = ['Melbourne, VIC', 'Adelaide, SA', 'Australia-wide / Remote'];

interface ContactProps {
  selectedServices: string[];
  onToggleService: (service: string) => void;
}

export function Contact({ selectedServices, onToggleService }: ContactProps) {
  const [city, setCity] = useState(CITIES[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 overflow-hidden py-24 sm:py-32"
    >
      {/* Atmospheric Aerial Backdrop from fibonacciproductions.com.au/contact/ */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <img
          src={BRAND.contactBackdropUrl}
          alt="Australian aerial landscape backdrop"
          loading="lazy"
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-obsidian/85 to-obsidian" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Direct Studio Info */}
          <div className="lg:col-span-5">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.34em] text-gold">
              05 / Let&apos;s Connect
            </p>
            <h2
              id="contact-heading"
              className="font-serif text-4xl font-medium leading-tight text-ivory sm:text-5xl"
            >
              Ready to capture or create{' '}
              <span className="italic text-gold-light">something extraordinary?</span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-ivory/75 sm:text-base">
              Planning a brand film, editorial shoot, custom website, or social
              media campaign in Melbourne or Adelaide? Tell us your vision and
              we&apos;ll prepare a tailored free quote.
            </p>

            {/* Contact Cards */}
            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${BRAND.email}`}
                className="group luxury-card flex items-center gap-4 rounded-2xl p-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold-light group-hover:bg-gold group-hover:text-obsidian">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-silver">
                    Project Enquiries
                  </p>
                  <p className="text-sm font-medium text-ivory group-hover:text-gold-light">
                    {BRAND.email}
                  </p>
                </div>
              </a>

              <a
                href={BRAND.phoneHref}
                className="group luxury-card flex items-center gap-4 rounded-2xl p-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold-light group-hover:bg-gold group-hover:text-obsidian">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-silver">
                    Chat With Us
                  </p>
                  <p className="text-sm font-medium text-ivory group-hover:text-gold-light">
                    {BRAND.phoneDisplay}
                  </p>
                </div>
              </a>

              <div className="luxury-card flex items-center gap-4 rounded-2xl p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold-light">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-silver">
                    Studios
                  </p>
                  <p className="text-sm font-medium text-ivory">
                    Melbourne, Victoria &nbsp;·&nbsp; Adelaide, South Australia
                  </p>
                </div>
              </div>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group luxury-card flex items-center gap-4 rounded-2xl p-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold-light group-hover:bg-gold group-hover:text-obsidian">
                  <Instagram className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-silver">
                    Follow on Instagram
                  </p>
                  <p className="text-sm font-medium text-ivory group-hover:text-gold-light">
                    @fibonacci.productions
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="luxury-glass rounded-[2rem] p-7 sm:p-10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[420px] flex-col items-center justify-center text-center"
                >
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-gold/15 text-gold-light">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-serif text-3xl text-ivory">
                    Enquiry Received.
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-silver">
                    Thank you{name ? `, ${name}` : ''}. Our {city} team will
                    review your brief for{' '}
                    <span className="text-gold-light">
                      {selectedServices.length > 0
                        ? selectedServices.join(', ')
                        : 'your upcoming project'}
                    </span>{' '}
                    and get back to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="mt-7 rounded-full border border-gold/40 px-6 py-2.5 font-mono text-xs uppercase tracking-[0.2em] text-gold-light hover:bg-gold hover:text-obsidian"
                  >
                    Send Another Enquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.24em] text-gold-light">
                      Select Services
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {SERVICES_LIST.map((service) => {
                        const active = selectedServices.includes(service);
                        return (
                          <button
                            key={service}
                            type="button"
                            onClick={() => onToggleService(service)}
                            className={`rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] transition-all ${
                              active
                                ? 'border-gold bg-gold text-obsidian font-semibold'
                                : 'border-white/15 bg-obsidian/60 text-ivory/80 hover:border-gold/50'
                            }`}
                          >
                            {service}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.24em] text-gold-light">
                      Location
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {CITIES.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setCity(c)}
                          className={`rounded-full border px-4 py-2 text-xs transition-all ${
                            city === c
                              ? 'border-gold/70 bg-gold/15 text-gold-light'
                              : 'border-white/10 bg-obsidian/60 text-silver hover:border-white/25 hover:text-ivory'
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block font-mono text-[10px] uppercase tracking-[0.24em] text-silver"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-white/15 bg-obsidian/80 px-4 py-3 text-sm text-ivory placeholder:text-silver/50 focus:border-gold focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="mb-2 block font-mono text-[10px] uppercase tracking-[0.24em] text-silver"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+61 4XX XXX XXX"
                        className="w-full rounded-xl border border-white/15 bg-obsidian/80 px-4 py-3 text-sm text-ivory placeholder:text-silver/50 focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono text-[10px] uppercase tracking-[0.24em] text-silver"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@brand.com.au"
                      className="w-full rounded-xl border border-white/15 bg-obsidian/80 px-4 py-3 text-sm text-ivory placeholder:text-silver/50 focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block font-mono text-[10px] uppercase tracking-[0.24em] text-silver"
                    >
                      Project Brief
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your shoot, website, or campaign goals, timeline, and location..."
                      className="w-full resize-none rounded-xl border border-white/15 bg-obsidian/80 px-4 py-3 text-sm text-ivory placeholder:text-silver/50 focus:border-gold focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gold-gradient px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-obsidian shadow-[0_14px_36px_-10px_rgba(212,175,55,0.55)] transition-transform duration-300 hover:scale-[1.01]"
                  >
                    <span>Request Your Free Quote</span>
                    <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

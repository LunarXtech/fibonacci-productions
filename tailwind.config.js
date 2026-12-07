/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: 'rgb(var(--c-obsidian) / <alpha-value>)',
        velvet: 'rgb(var(--c-velvet) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        gold: {
          DEFAULT: 'rgb(var(--c-gold) / <alpha-value>)',
          light: 'rgb(var(--c-gold-light) / <alpha-value>)',
          warm: 'rgb(var(--c-gold-warm) / <alpha-value>)',
          dark: 'rgb(var(--c-gold-dark) / <alpha-value>)',
          muted: 'var(--c-gold-muted)',
        },
        ivory: 'rgb(var(--c-ivory) / <alpha-value>)',
        silver: 'rgb(var(--c-silver) / <alpha-value>)',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'gold-gradient':
          'linear-gradient(135deg, #F3E5AB 0%, #D4AF37 48%, #9E7B23 100%)',
        'obsidian-radial':
          'radial-gradient(circle at 50% 0%, rgba(212, 175, 55, 0.12), transparent 60%)',
      },
      animation: {
        'spin-slow': 'spin 60s linear infinite',
        'spin-reverse-slow': 'spin-reverse 48s linear infinite',
        marquee: 'marquee 38s linear infinite',
        'marquee-slow': 'marquee 52s linear infinite',
        pulseSoft: 'pulseSoft 3.6s ease-in-out infinite',
      },
      keyframes: {
        'spin-reverse': {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

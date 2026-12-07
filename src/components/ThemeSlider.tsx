import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';

export type ThemeMode = 'dark' | 'light';

interface ThemeSliderProps {
  theme: ThemeMode;
  onChange: (next: ThemeMode) => void;
}

export function ThemeSlider({ theme, onChange }: ThemeSliderProps) {
  const isLight = theme === 'light';

  return (
    <div
      role="region"
      aria-label="Theme appearance switcher"
      className="fixed bottom-5 left-1/2 z-[70] -translate-x-1/2"
    >
      <div className="luxury-glass flex items-center gap-3 rounded-full px-4 py-2 shadow-2xl">
        {/* Dark Label */}
        <button
          type="button"
          onClick={() => onChange('dark')}
          className={`flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
            !isLight ? 'text-gold-light font-semibold' : 'text-silver hover:text-ivory'
          }`}
        >
          <Moon className="h-3.5 w-3.5" />
          <span>Dark</span>
        </button>

        {/* Interactive Tactile Slider Track */}
        <div className="relative flex h-7 w-16 items-center rounded-full border border-gold/40 bg-obsidian/80 p-1">
          <input
            type="range"
            min={0}
            max={1}
            step={1}
            value={isLight ? 1 : 0}
            aria-label="Slide to switch between dark and light theme"
            onChange={(e) => onChange(Number(e.target.value) === 1 ? 'light' : 'dark')}
            className="absolute inset-0 z-20 h-full w-full cursor-pointer opacity-0"
          />
          <motion.span
            layout
            transition={{ type: 'spring', stiffness: 480, damping: 32 }}
            className={`pointer-events-none relative z-10 flex h-5 w-5 items-center justify-center rounded-full bg-gold-gradient text-obsidian shadow-[0_0_14px_rgba(212,175,55,0.65)] ${
              isLight ? 'ml-auto' : 'mr-auto'
            }`}
          >
            {isLight ? (
              <Sun className="h-3 w-3" />
            ) : (
              <Moon className="h-3 w-3" />
            )}
          </motion.span>
        </div>

        {/* Light Label */}
        <button
          type="button"
          onClick={() => onChange('light')}
          className={`flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
            isLight ? 'text-gold-light font-semibold' : 'text-silver hover:text-ivory'
          }`}
        >
          <span>Light</span>
          <Sun className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

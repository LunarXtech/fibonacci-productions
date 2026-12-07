import { useMemo } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const PHI = (1 + Math.sqrt(5)) / 2;

export function HeroSpiralEmblem() {
  const { scrollY } = useScroll();
  const scrollRotate = useTransform(scrollY, [0, 800], [0, 145]);
  const scrollScale = useTransform(scrollY, [0, 600], [1, 0.86]);

  const { dots, spiralPath } = useMemo(() => {
    const generatedDots: Array<{
      cx: number;
      cy: number;
      r: number;
      opacity: number;
    }> = [];
    const total = 115;
    for (let i = 1; i <= total; i++) {
      const ratio = i / total;
      const radius = 56 * Math.sqrt(ratio);
      const angle = i * GOLDEN_ANGLE;
      generatedDots.push({
        cx: 100 + radius * Math.cos(angle),
        cy: 100 + radius * Math.sin(angle),
        r: 0.75 + ratio * 1.55,
        opacity: 0.28 + ratio * 0.68,
      });
    }

    const b = Math.log(PHI) / (Math.PI / 2);
    const pts: string[] = [];
    for (let t = 0; t <= Math.PI * 3.1; t += 0.08) {
      const r = 1.9 * Math.exp(b * t);
      if (r > 76) break;
      const x = (100 + r * Math.cos(t)).toFixed(2);
      const y = (100 + r * Math.sin(t)).toFixed(2);
      pts.push(`${pts.length === 0 ? 'M' : 'L'} ${x} ${y}`);
    }

    return { dots: generatedDots, spiralPath: pts.join(' ') };
  }, []);

  return (
    <motion.div
      style={{ rotate: scrollRotate, scale: scrollScale }}
      className="relative mx-auto mb-6 flex h-32 w-32 items-center justify-center sm:h-40 sm:w-40"
      aria-hidden="true"
    >
      {/* Ambient gold aura */}
      <div className="absolute inset-2 rounded-full bg-gold/10 blur-2xl" />

      {/* Outer slow-rotating calibrated ring */}
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full animate-spin-slow"
      >
        <defs>
          <linearGradient id="goldRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F3E5AB" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#D4AF37" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#9E7B23" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <circle
          cx="100"
          cy="100"
          r="92"
          fill="none"
          stroke="url(#goldRingGrad)"
          strokeWidth="0.8"
          strokeDasharray="3 6"
        />
        <circle
          cx="100"
          cy="100"
          r="78"
          fill="none"
          stroke="rgba(212, 175, 55, 0.25)"
          strokeWidth="0.6"
        />
        <path
          d={spiralPath}
          fill="none"
          stroke="url(#goldRingGrad)"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>

      {/* Inner counter-rotating phyllotaxis seed spiral */}
      <svg
        viewBox="0 0 200 200"
        className="relative h-full w-full animate-spin-reverse-slow"
      >
        {dots.map((d, idx) => (
          <circle
            key={idx}
            cx={d.cx}
            cy={d.cy}
            r={d.r}
            className="fill-gold"
            fillOpacity={d.opacity}
          />
        ))}
        <circle cx="100" cy="100" r="3" className="fill-gold-light" />
      </svg>
    </motion.div>
  );
}

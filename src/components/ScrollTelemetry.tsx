import { useEffect, useState } from 'react';

export function ScrollTelemetry() {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setPercent(Math.round(Math.min(1, Math.max(0, window.scrollY / max)) * 100));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <aside
      aria-hidden="true"
      className="pointer-events-none fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
    >
      <span className="font-mono text-[10px] tracking-[0.22em] text-gold/80">
        φ
      </span>
      <div className="relative h-28 w-px bg-white/15">
        <div
          style={{ height: `${percent}%` }}
          className="absolute inset-x-0 top-0 bg-gradient-to-b from-gold-light to-gold transition-all duration-150"
        />
      </div>
      <span className="font-mono text-[10px] tabular-nums tracking-[0.16em] text-silver">
        {String(percent).padStart(2, '0')}%
      </span>
    </aside>
  );
}

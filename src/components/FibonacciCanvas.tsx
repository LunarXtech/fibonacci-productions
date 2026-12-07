import { useEffect, useRef } from 'react';
import type { ThemeMode } from './ThemeSlider';

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5)); // ~137.507764 deg
const PHI = (1 + Math.sqrt(5)) / 2;

interface FibonacciCanvasProps {
  theme: ThemeMode;
}

export function FibonacciCanvas({ theme }: FibonacciCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<ThemeMode>(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let scrollProgress = 0;
    let targetScroll = 0;
    const mouse = { x: -9999, y: -9999, active: false };

    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    const POINT_COUNT = 420;
    let rafId = 0;
    let time = 0;

    const draw = () => {
      // Smooth spring interpolation for scroll progress
      scrollProgress += (targetScroll - scrollProgress) * 0.08;
      if (!prefersReduced) {
        time += 0.004;
      }

      ctx.clearRect(0, 0, width, height);

      // Anchor shifts subtly from right-center toward left-center and back across scroll
      const baseRadius = Math.min(width, height) * (width < 768 ? 0.52 : 0.46);
      const centerX =
        width * (width < 768 ? 0.78 : 0.74) -
        Math.sin(scrollProgress * Math.PI) * width * 0.14;
      const centerY =
        height * 0.46 + (scrollProgress - 0.5) * height * 0.16;

      const rotation = scrollProgress * Math.PI * 1.85 + time * 0.35;

      const isLight = themeRef.current === 'light';

      // Subtle ambient champagne radial glow behind the spiral
      const glow = ctx.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        baseRadius * 1.15
      );
      if (isLight) {
        glow.addColorStop(0, 'rgba(176, 132, 22, 0.11)');
        glow.addColorStop(0.45, 'rgba(176, 132, 22, 0.04)');
        glow.addColorStop(1, 'rgba(250, 249, 246, 0)');
      } else {
        glow.addColorStop(0, 'rgba(212, 175, 55, 0.085)');
        glow.addColorStop(0.45, 'rgba(158, 123, 35, 0.03)');
        glow.addColorStop(1, 'rgba(5, 5, 7, 0)');
      }
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Draw delicate golden-ratio concentric harmonic rings
      const harmonicRadii = [0.146, 0.236, 0.382, 0.618, 1.0];
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(rotation * 0.25);
      for (let i = 0; i < harmonicRadii.length; i++) {
        const r = baseRadius * harmonicRadii[i];
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.strokeStyle = isLight
          ? `rgba(145, 104, 14, ${0.07 + i * 0.012})`
          : `rgba(212, 175, 55, ${0.04 + i * 0.008})`;
        ctx.lineWidth = 0.75;
        ctx.stroke();
      }

      // Draw dual logarithmic golden spiral hairlines that unwind with scroll
      const b = Math.log(PHI) / (Math.PI / 2);
      const maxTheta = 4.2 * Math.PI;
      const visibleTheta = Math.PI * 1.5 + scrollProgress * (maxTheta - Math.PI * 1.5);

      for (let arm = 0; arm < 2; arm++) {
        ctx.beginPath();
        const armOffset = arm * Math.PI;
        for (let t = 0; t <= visibleTheta; t += 0.06) {
          const r = 4.2 * Math.exp(b * t);
          if (r > baseRadius * 1.2) break;
          const x = r * Math.cos(t + rotation + armOffset);
          const y = r * Math.sin(t + rotation + armOffset);
          if (t === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = isLight
          ? arm === 0
            ? 'rgba(155, 112, 16, 0.32)'
            : 'rgba(176, 132, 22, 0.16)'
          : arm === 0
            ? 'rgba(212, 175, 55, 0.22)'
            : 'rgba(243, 229, 171, 0.1)';
        ctx.lineWidth = arm === 0 ? 1.15 : 0.7;
        ctx.stroke();
      }
      ctx.restore();

      // Draw interactive Golden-Angle Phyllotaxis particle field
      const activeNodes: Array<{ x: number; y: number; alpha: number }> = [];

      for (let n = 1; n <= POINT_COUNT; n++) {
        const norm = n / POINT_COUNT;
        const r = baseRadius * Math.sqrt(norm) * (0.94 + Math.sin(scrollProgress * Math.PI * 2 + norm * 4) * 0.04);
        const angle = n * GOLDEN_ANGLE + rotation;

        let x = centerX + r * Math.cos(angle);
        let y = centerY + r * Math.sin(angle);

        let boost = 0;
        if (mouse.active) {
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const dist = Math.hypot(dx, dy);
          const influence = 175;
          if (dist < influence && dist > 0.01) {
            const force = (1 - dist / influence);
            x += (dx / dist) * force * 18;
            y += (dy / dist) * force * 18;
            boost = force;
          }
        }

        // Skip offscreen nodes for performance
        if (x < -30 || x > width + 30 || y < -30 || y > height + 30) continue;

        const size = 0.85 + Math.pow(norm, 0.75) * 2.15 + boost * 1.7;
        const baseAlpha = 0.16 + (1 - Math.abs(norm - 0.55)) * 0.3 + boost * 0.52;

        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        if (isLight) {
          ctx.fillStyle =
            boost > 0.25
              ? `rgba(125, 86, 8, ${Math.min(0.95, baseAlpha)})`
              : `rgba(166, 122, 20, ${Math.min(0.68, baseAlpha)})`;
        } else {
          ctx.fillStyle =
            boost > 0.25
              ? `rgba(243, 229, 171, ${Math.min(0.95, baseAlpha)})`
              : `rgba(212, 175, 55, ${Math.min(0.75, baseAlpha)})`;
        }
        ctx.fill();

        if (boost > 0.35) {
          activeNodes.push({ x, y, alpha: boost });
        }
      }

      // Connect nearby illuminated cursor nodes with fine gold constellation lines
      if (activeNodes.length > 1) {
        ctx.lineWidth = 0.6;
        for (let i = 0; i < activeNodes.length; i++) {
          for (let j = i + 1; j < activeNodes.length; j++) {
            const d = Math.hypot(
              activeNodes[i].x - activeNodes[j].x,
              activeNodes[i].y - activeNodes[j].y
            );
            if (d < 85) {
              ctx.beginPath();
              ctx.moveTo(activeNodes[i].x, activeNodes[i].y);
              ctx.lineTo(activeNodes[j].x, activeNodes[j].y);
              ctx.strokeStyle = isLight
                ? `rgba(145, 104, 14, ${(1 - d / 85) * 0.35})`
                : `rgba(243, 229, 171, ${(1 - d / 85) * 0.28})`;
              ctx.stroke();
            }
          }
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}

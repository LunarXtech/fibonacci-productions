import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function LuxuryCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const smoothX = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.4 });
  const smoothY = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, input, textarea, select, [role="button"]'
      );
      setHovering(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
    };
  }, [rawX, rawY]);

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: hovering ? 46 : 26,
        height: hovering ? 46 : 26,
        borderColor: hovering
          ? 'rgba(243, 229, 171, 0.85)'
          : 'rgba(212, 175, 55, 0.45)',
        backgroundColor: hovering
          ? 'rgba(212, 175, 55, 0.08)'
          : 'rgba(212, 175, 55, 0)',
      }}
      transition={{ duration: 0.2 }}
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden rounded-full border md:block"
    />
  );
}

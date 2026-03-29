'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import Link from 'next/link';

export function MagneticButton({ href, children }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 13 });
  const springY = useSpring(y, { stiffness: 150, damping: 13 });

  return (
    <motion.div
      style={{ x: springX, y: springY }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - rect.left - rect.width / 2) * 0.2);
        y.set((e.clientY - rect.top - rect.height / 2) * 0.2);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className="inline-block"
    >
      <Link
        href={href}
        className="rounded-full border border-cyan-300/40 bg-cyan-300/10 px-6 py-3 text-sm font-semibold tracking-wide text-cyan-100 transition duration-300 hover:shadow-[0_0_30px_rgba(119,224,255,0.45)]"
      >
        {children}
      </Link>
    </motion.div>
  );
}

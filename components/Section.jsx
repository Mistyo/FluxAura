'use client';

import { motion } from 'framer-motion';

export function Section({ children, id }) {
  return (
    <motion.section
      id={id}
      className="section-shell py-20 md:py-28"
      initial={{ opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      {children}
    </motion.section>
  );
}

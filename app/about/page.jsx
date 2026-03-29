'use client';

import { motion } from 'framer-motion';
import { Section } from '../../components/Section';

export default function AboutPage() {
  return (
    <div className="pt-24">
      <Section>
        <h1 className="text-4xl font-semibold md:text-6xl">We’re the force behind breakout brands.</h1>
        <p className="mt-6 max-w-2xl text-white/75">Flux Aura Digital blends strategic rigor with cinematic creative to build brands that own attention.</p>
      </Section>
      <Section>
        <h2 className="text-3xl font-semibold">Timeline</h2>
        <div className="mt-8 space-y-4 border-l border-white/20 pl-6">
          {['2019: Founded with one mission—results.', '2021: Expanded into multi-channel growth systems.', '2024: Partnered with global challenger brands.'].map((item, i) => (
            <motion.p key={item} initial={{ x: -10, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.2 }}>
              {item}
            </motion.p>
          ))}
        </div>
      </Section>
      <Section>
        <h2 className="text-3xl font-semibold">Team</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {['Strategy Lead', 'Creative Director', 'Growth Engineer'].map((role) => (
            <motion.div key={role} whileHover={{ y: -6 }} className="glass rounded-2xl p-6">
              <p className="text-sm text-cyan-200/80">Flux Aura</p>
              <p className="mt-2 text-xl">{role}</p>
            </motion.div>
          ))}
        </div>
      </Section>
    </div>
  );
}

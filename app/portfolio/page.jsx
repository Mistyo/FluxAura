'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Section } from '../../components/Section';

const projects = [
  { title: 'Nova Fitness', tag: 'Branding', blurb: 'Rebrand + paid social led to 4.1x ROAS.' },
  { title: 'Astra Beauty', tag: 'Social', blurb: 'Short-form content framework delivered 290% follower growth.' },
  { title: 'Orbit Fintech', tag: 'Web', blurb: 'New conversion funnel doubled qualified leads in 60 days.' },
  { title: 'Velocity Labs', tag: 'Paid Ads', blurb: 'Creative testing protocol cut CPA by 42%.' },
];

const filters = ['All', 'Branding', 'Social', 'Web', 'Paid Ads'];

export default function PortfolioPage() {
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(null);
  const data = useMemo(() => projects.filter((p) => filter === 'All' || p.tag === filter), [filter]);

  return (
    <div className="pt-24">
      <Section>
        <h1 className="text-4xl font-semibold md:text-6xl">Portfolio: proof of digital gravity.</h1>
        <div className="mt-8 flex flex-wrap gap-3">
          {filters.map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-full px-4 py-2 text-sm ${filter === item ? 'bg-white/20' : 'bg-white/8'}`}
            >
              {item}
            </button>
          ))}
        </div>
      </Section>
      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          {data.map((project) => (
            <motion.button
              key={project.title}
              whileHover={{ scale: 1.02 }}
              onClick={() => setActive(project.title)}
              className="glass rounded-2xl p-7 text-left"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-cyan-200/80">{project.tag}</p>
              <h2 className="mt-3 text-2xl font-medium">{project.title}</h2>
              <p className="mt-2 text-white/70">{project.blurb}</p>
            </motion.button>
          ))}
        </div>
      </Section>
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ y: 20, scale: 0.98 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 20 }}
              className="glass max-w-xl rounded-2xl p-8"
            >
              <h3 className="text-3xl font-semibold">{active}</h3>
              <p className="mt-4 text-white/70">This case study combines growth strategy, creative velocity, and data-led optimization.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

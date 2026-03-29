'use client';

import { motion } from 'framer-motion';
import { Section } from '../../components/Section';

const blocks = [
  ['📱', 'Social Media Marketing', 'Build momentum with platform-native content systems that trigger engagement and action.'],
  ['✨', 'Branding', 'Position your brand as the obvious premium choice with bold identity and strategic storytelling.'],
  ['🎯', 'Paid Ads', 'Performance creative + media science designed for profitable scale across channels.'],
  ['🎬', 'Content Creation', 'Cinematic short-form and campaign assets made to stop thumbs and drive demand.'],
  ['💻', 'Web Development', 'High-converting, lightning-fast websites with premium interaction design.'],
];

export default function ServicesPage() {
  return (
    <div className="pt-24">
      <Section>
        <h1 className="text-4xl font-semibold md:text-6xl">Services engineered for growth velocity.</h1>
      </Section>
      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          {blocks.map(([icon, title, copy], idx) => (
            <motion.article
              key={title}
              className="glass rounded-2xl p-8"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              whileHover={{ y: -6, boxShadow: '0 0 30px rgba(134, 109, 255, 0.3)' }}
            >
              <p className="text-3xl">{icon}</p>
              <h2 className="mt-4 text-2xl font-medium">{title}</h2>
              <p className="mt-3 text-white/70">{copy}</p>
            </motion.article>
          ))}
        </div>
      </Section>
    </div>
  );
}

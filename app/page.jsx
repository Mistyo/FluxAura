'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { MagneticButton } from '../components/MagneticButton';
import { Section } from '../components/Section';
import { ThreeHero } from '../components/ThreeHero';

const services = ['Social Media Marketing', 'Branding', 'Paid Ads', 'Content Creation', 'Web Development'];

export default function HomePage() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -160]);

  return (
    <div className="relative pb-24">
      <section className="relative flex min-h-screen items-center">
        <ThreeHero />
        <motion.div style={{ y }} className="section-shell relative z-10 pt-24">
          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-cyan-200/80">Digital Marketing Agency</p>
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight md:text-7xl">
            We Don’t Market. <span className="text-gradient">We Create Digital Gravity.</span>
          </h1>
          <motion.p
            className="mt-6 max-w-2xl text-lg text-white/75"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.4 }}
          >
            We engineer magnetic brand ecosystems that turn cold traffic into obsessed communities and unstoppable growth.
          </motion.p>
          <div className="mt-10 flex flex-wrap gap-4">
            <MagneticButton href="/contact">Start Your Growth Orbit</MagneticButton>
            <MagneticButton href="/portfolio">Explore Case Studies</MagneticButton>
          </div>
        </motion.div>
      </section>

      <Section id="services">
        <h2 className="text-3xl font-semibold md:text-5xl">Services that weaponize growth.</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((item) => (
            <motion.div
              key={item}
              whileHover={{ scale: 1.03, y: -6 }}
              className="glass rounded-2xl p-6 transition hover:shadow-[0_0_35px_rgba(112,96,255,0.35)]"
            >
              <h3 className="text-xl font-medium">{item}</h3>
              <p className="mt-3 text-sm text-white/70">Precision strategy, cinematic content, and conversion-first systems.</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="portfolio">
        <h2 className="text-3xl font-semibold md:text-5xl">Selected launches from the orbit.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10"
            >
              <div className="grid-glow h-60 bg-gradient-to-br from-blue-500/30 via-purple-600/20 to-pink-500/30" />
              <div className="absolute inset-0 flex items-end p-5">
                <p className="text-lg font-medium">Project Pulse {i}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className="text-3xl font-semibold md:text-5xl">Our process is engineered for dominance.</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-4">
          {['Discover', 'Architect', 'Launch', 'Scale'].map((step, idx) => (
            <motion.div key={step} initial={{ opacity: 0.2 }} whileInView={{ opacity: 1 }} transition={{ delay: idx * 0.2 }}>
              <p className="text-sm text-cyan-200/80">0{idx + 1}</p>
              <p className="mt-2 text-xl">{step}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="glass rounded-3xl p-10 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/70">Ready to lead your category?</p>
          <h2 className="mt-4 text-3xl font-semibold md:text-5xl">Let’s Build Something Powerful.</h2>
          <div className="mt-8 flex justify-center">
            <MagneticButton href="/contact">Book Strategy Call</MagneticButton>
          </div>
        </div>
      </Section>
    </div>
  );
}

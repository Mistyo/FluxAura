'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { MagneticButton } from '../components/MagneticButton';
import { Section } from '../components/Section';
import { ThreeHero } from '../components/ThreeHero';

const services = ['Social Media Marketing', 'Branding', 'Paid Ads', 'Content Creation', 'Web Development'];

const headlineWords = ['We', 'Don’t', 'Market.', 'We', 'Create', 'Digital', 'Gravity.'];

export default function HomePage() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -170]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0.45]);
  const layerY = useTransform(scrollYProgress, [0, 1], [0, -240]);

  return (
    <div className="relative pb-24">
      <section className="relative flex min-h-screen items-center overflow-hidden">
        <ThreeHero />

        <motion.div style={{ y: layerY }} className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-fuchsia-500/20 blur-[120px]" />

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="section-shell relative z-10 pt-24">
          <motion.p
            className="mb-6 inline-flex rounded-full border border-cyan-200/30 bg-cyan-200/10 px-4 py-2 text-xs uppercase tracking-[0.28em] text-cyan-100"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
          >
            Digital Marketing Agency
          </motion.p>

          <h1 className="max-w-5xl text-4xl font-semibold leading-tight md:text-7xl">
            {headlineWords.map((word, idx) => (
              <motion.span
                key={`${word}-${idx}`}
                initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 0.12 * idx, duration: 0.65, ease: 'easeOut' }}
                className={`mr-3 inline-block ${word === 'Digital' || word === 'Gravity.' ? 'text-gradient' : ''}`}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="mt-6 max-w-2xl text-lg text-white/75"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            We engineer magnetic brand ecosystems that turn cold traffic into obsessed communities and unstoppable growth.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <MagneticButton href="/contact">Start Your Growth Orbit</MagneticButton>
            <MagneticButton href="/portfolio">Explore Case Studies</MagneticButton>
          </motion.div>

          <motion.div
            className="mt-10 flex flex-wrap gap-3 text-xs uppercase tracking-[0.22em] text-white/55"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.05, duration: 0.8 }}
          >
            {['Growth Strategy', 'Performance Creative', 'Category Dominance'].map((label) => (
              <span key={label} className="rounded-full border border-white/20 px-3 py-1.5">
                {label}
              </span>
            ))}
          </motion.div>

          <motion.div
            className="mt-10 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/45"
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          >
            <span>Scroll</span>
            <span className="h-10 w-6 rounded-full border border-white/25 p-1">
              <span className="block h-2 w-2 rounded-full bg-cyan-200" />
            </span>
          </motion.div>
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

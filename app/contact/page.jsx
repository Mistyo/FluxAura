'use client';

import { motion } from 'framer-motion';
import { Section } from '../../components/Section';

export default function ContactPage() {
  return (
    <div className="pt-24">
      <Section>
        <h1 className="text-4xl font-semibold md:text-6xl">Let’s Build Something Powerful.</h1>
      </Section>
      <Section>
        <motion.form
          className="glass mx-auto flex max-w-2xl flex-col gap-4 rounded-3xl p-8"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <input placeholder="Name" className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 outline-none focus:border-cyan-300/60" />
          <input placeholder="Email" type="email" className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 outline-none focus:border-cyan-300/60" />
          <textarea placeholder="Tell us your growth target" rows={5} className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 outline-none focus:border-cyan-300/60" />
          <button className="mt-3 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 font-semibold text-black transition hover:scale-[1.02]">
            Send Mission Brief
          </button>
        </motion.form>
      </Section>
    </div>
  );
}

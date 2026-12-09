import { motion } from 'framer-motion';
import { Compass, Cpu, Sparkles, Target } from 'lucide-react';
import { TRUST_PILLARS } from '../data/siteData';

const PILLAR_ICONS = {
  strategy: Compass,
  ai: Cpu,
  creative: Sparkles,
  execution: Target,
};

export default function TrustSection() {
  return (
    <section
      id="trust"
      className="relative border-y border-slate-200/80 bg-white py-16 sm:py-20"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mb-10 flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end"
        >
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#0F85D9]">
              Value Foundation
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-tight text-[#090D16] sm:text-3xl lg:text-4xl">
              YOUR VISION. OUR TECHNOLOGY.{' '}
              <span className="text-[#0F85D9]">SHARED SUCCESS.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Built as an integrated technology and growth partner for ambitious teams seeking
            clarity, craftsmanship, and AI-enabled leverage.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.id];
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-card-light glass-card-light-hover group rounded-2xl p-6"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#090D16] text-white transition-all duration-300 group-hover:bg-[#0F85D9] group-hover:shadow-[0_8px_20px_rgba(15,133,217,0.35)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-[#0F85D9]">
                    {pillar.tag}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#090D16]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

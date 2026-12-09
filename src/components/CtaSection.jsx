import { motion } from 'framer-motion';
import { ArrowRight, MessageSquare } from 'lucide-react';
import CtaScene from './three/CtaScene';

export default function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-[#090D16] py-24 text-white sm:py-32">
      <div
        aria-hidden="true"
        className="grid-backdrop-dark pointer-events-none absolute inset-0 opacity-60"
      />
      {/* Radial ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0F85D9]/24 blur-[140px]"
      />

      {/* Three.js 3D Animated Sphere & Rings */}
      <CtaScene />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="glass-card-dark rounded-[2rem] p-8 sm:p-14"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#74BFF4]">
            Start Building Momentum
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold uppercase leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            READY TO MAKE YOUR{' '}
            <span className="text-[#0F85D9]">NEXT BIG MOVE?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Let&apos;s build something extraordinary together. Tell us about your business goals and
            discover what&apos;s possible.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#contact"
              className="btn-electric inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-sm sm:text-base font-semibold"
            >
              <span>Start Your Project</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="btn-glass-dark inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-sm sm:text-base font-semibold"
            >
              <MessageSquare className="h-4 w-4 text-[#74BFF4]" />
              <span>Contact Our Team</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
import { BRAND } from '../data/siteData';
import HeroScene from './three/HeroScene';

export default function HeroSection() {
  const pointerRef = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current = { x: nx, y: ny };
  };

  return (
    <section
      id="home"
      onPointerMove={handlePointerMove}
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-b from-white via-[#F6FAFF] to-white pt-24 pb-16"
    >
      {/* Subtle electric-blue & ice architectural lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-[-8%] h-[520px] w-[520px] rounded-full bg-[#74BFF4]/25 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-10%] right-[5%] h-[500px] w-[500px] rounded-full bg-[#0F85D9]/14 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="grid-backdrop-light pointer-events-none absolute inset-0 opacity-75 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
      />

      {/* Two-Column Responsive Layout so 3D Logo Stage never overlaps headline text */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Foreground Copy */}
          <div className="lg:col-span-6">
            {/* Availability label */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#0F85D9]/25 bg-white/95 px-4 py-2 shadow-sm backdrop-blur-md"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0F85D9] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#0F85D9]" />
              </span>
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-[#090D16]">
                {BRAND.availability}
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: 'easeOut' }}
              className="font-display text-4xl font-bold uppercase leading-[1.06] tracking-tight text-[#090D16] sm:text-5xl xl:text-[58px]"
            >
              WE BUILD{' '}
              <span className="text-[#0F85D9]">DIGITAL EXPERIENCES</span> THAT DRIVE{' '}
              <span className="text-[#0F85D9] underline decoration-[#0F85D9]/35 decoration-4 underline-offset-8">
                GROWTH.
              </span>
            </motion.h1>

            {/* Supporting Text */}
            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: 'easeOut' }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
            >
              From intelligent AI solutions to powerful digital marketing strategies, we help
              ambitious businesses transform their ideas into measurable digital success.
            </motion.p>

            {/* Tagline Accent */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#0F85D9]"
            >
              <Sparkles className="h-4 w-4 text-[#0F85D9]" />
              <span>{BRAND.tagline}</span>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: 'easeOut' }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#contact"
                className="btn-electric inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-sm sm:text-base font-semibold"
              >
                <span>Let&apos;s Grow Together</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#services"
                className="btn-outline-black inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-sm sm:text-base font-semibold"
              >
                <span>Explore Our Services</span>
              </a>
            </motion.div>

            {/* Capability strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-slate-200 pt-6 text-xs font-semibold uppercase tracking-widest text-[#090D16]/75"
            >
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0F85D9]" />
                AI Automation
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#090D16]" />
                Web Engineering
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0F85D9]" />
                SEO &amp; Digital Growth
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#090D16]" />
                Creative Branding
              </span>
            </motion.div>
          </div>

          {/* Right 3D Interactive Brand Logo Centerpiece */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="relative lg:col-span-6"
          >
            <HeroScene pointer={pointerRef} />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#trust"
        aria-label="Scroll to next section"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 rounded-full border border-slate-200 bg-white/90 p-2 text-[#090D16] shadow-md backdrop-blur-md hover:border-[#0F85D9] hover:text-[#0F85D9]"
      >
        <ChevronDown className="h-5 w-5" />
      </motion.a>
    </section>
  );
}

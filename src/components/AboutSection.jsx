import { motion } from 'framer-motion';
import { ArrowRight, Globe2, Layers3, Workflow } from 'lucide-react';
import { BRAND } from '../data/siteData';
import AboutScene from './three/AboutScene';

export default function AboutSection({ onOpenStory }) {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F8FAFC] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-[#74BFF4]/20 blur-[130px]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#0F85D9]">
              About Vasundhara Infotech
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight tracking-tight text-[#090D16] sm:text-4xl lg:text-5xl">
              WE TURN IDEAS INTO{' '}
              <span className="text-[#0F85D9]">DIGITAL ADVANTAGES.</span>
            </h2>

            <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
              Vasundhara Infotech combines technology, creativity and intelligent automation to help
              businesses move forward in a digital-first world. We work to create meaningful digital
              experiences and solutions that support business growth.
            </p>

            {/* Three authentic architectural highlights */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <Workflow className="h-5 w-5 text-[#0F85D9]" />
                <div className="mt-2 font-display text-sm font-bold text-[#090D16]">
                  AI-First Systems
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Smarter workflows built around real operations.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <Layers3 className="h-5 w-5 text-[#090D16]" />
                <div className="mt-2 font-display text-sm font-bold text-[#090D16]">
                  Creative Craft
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Visual storytelling engineered for US audiences.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <Globe2 className="h-5 w-5 text-[#0F85D9]" />
                <div className="mt-2 font-display text-sm font-bold text-[#090D16]">
                  Global Collaboration
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Dedicated delivery from Surat, India to US teams.
                </p>
              </div>
            </div>

            <div className="mt-9">
              <button
                type="button"
                onClick={onOpenStory}
                className="btn-black inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

          {/* Right: Studio Photography + Interactive 3D Nexus */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="space-y-5 lg:col-span-6"
          >
            {/* Company Studio Photo */}
            <div className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-[0_20px_50px_rgba(9,13,22,0.08)]">
              <div className="relative h-60 sm:h-72 w-full overflow-hidden rounded-2xl bg-slate-100">
                <img
                  src={BRAND.aboutPhotoSrc}
                  alt={BRAND.aboutPhotoAlt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090D16]/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-[#74BFF4]">
                      Studio &amp; Engineering Hub
                    </div>
                    <div className="font-display text-sm font-bold">
                      Surat, India → United States
                    </div>
                  </div>
                  <span className="rounded-full bg-[#0F85D9] px-3 py-1 text-[11px] font-semibold">
                    AI &amp; Digital
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive 3D Nexus Card */}
            <div className="glass-card-light relative overflow-hidden rounded-3xl p-4 sm:p-5">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#0F85D9]" />
                  <span className="font-mono text-xs font-semibold text-[#090D16]">
                    INTERACTIVE 3D NEXUS
                  </span>
                </div>
                <span className="font-mono text-[11px] text-slate-500">
                  Drag to rotate
                </span>
              </div>

              <AboutScene />

              <div className="mt-1 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-2.5 text-xs text-slate-600">
                <span>Technology • Innovation • Collaboration</span>
                <span className="font-semibold text-[#0F85D9]">Real-Time WebGL</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

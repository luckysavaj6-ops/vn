import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers } from 'lucide-react';
import { PORTFOLIO_SHOWCASE } from '../data/siteData';
import TiltCard from './TiltCard';

const CATEGORIES = [
  'All',
  'AI & Automation',
  'Website Development',
  'Digital Marketing & SEO',
  'Creative Branding',
];

export default function PortfolioSection({ onSelectProject }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered =
    selectedCategory === 'All'
      ? PORTFOLIO_SHOWCASE
      : PORTFOLIO_SHOWCASE.filter((p) => p.category === selectedCategory);

  return (
    <section id="work" className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#0F85D9]">
              Our Work &amp; Capability Showcase
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-[#090D16] sm:text-4xl lg:text-5xl">
              CREATIVITY MEETS{' '}
              <span className="text-[#0F85D9]">PERFORMANCE.</span>
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-medium text-slate-600">
            <Layers className="h-3.5 w-3.5 text-[#0F85D9]" />
            <span>Concept previews shown until approved client case studies are published</span>
          </div>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="mt-9 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                  active
                    ? 'bg-[#090D16] text-white shadow-[0_8px_20px_rgba(9,13,22,0.2)]'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-[#0F85D9] hover:text-[#0F85D9]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
          {filtered.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
            >
              <TiltCard maxTilt={4} className="glass-card-light glass-card-light-hover group flex h-full flex-col justify-between rounded-3xl p-6">
                <div>
                  {/* Editorial Project Photo */}
                  <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090D16]/45 via-transparent to-transparent" />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#090D16] shadow-sm backdrop-blur-sm">
                      {project.statusLabel}
                    </span>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#0F85D9]/10 px-3 py-1 text-xs font-bold text-[#0F85D9]">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-[#090D16] transition-colors group-hover:text-[#0F85D9]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-5">
                  <div className="flex flex-wrap gap-2">
                    {project.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#090D16] transition-all hover:gap-2.5 hover:text-[#0F85D9]"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="h-4 w-4 text-[#0F85D9]" />
                  </button>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

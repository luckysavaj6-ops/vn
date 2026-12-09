import { useState } from 'react';
import { motion } from 'framer-motion';
import { WHY_CHOOSE_US } from '../data/siteData';
import Icon3D from './three/Icon3D';

export default function WhyChooseSection() {
  const [activeId, setActiveId] = useState(WHY_CHOOSE_US[0].id);
  const activeItem = WHY_CHOOSE_US.find((item) => item.id === activeId) || WHY_CHOOSE_US[0];

  return (
    <section
      id="why-us"
      className="relative overflow-hidden bg-[#090D16] py-20 text-white sm:py-28"
    >
      <div
        aria-hidden="true"
        className="grid-backdrop-dark pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-[#0F85D9]/20 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#74BFF4]">
              The Vasundhara Advantage
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl lg:text-5xl">
              WHY SETTLE FOR <span className="text-[#0F85D9]">ORDINARY?</span>
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
            Modern businesses need more than disconnected vendors. We bring strategic creative
            direction, AI engineering, and growth marketing together under one roof.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Interactive 4-Card Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {WHY_CHOOSE_US.map((item, idx) => {
              const isSelected = activeId === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  onMouseEnter={() => setActiveId(item.id)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className={`glass-card-dark group rounded-2xl p-6 text-left transition-all duration-300 ${
                    isSelected
                      ? 'border-[#0F85D9] shadow-[0_0_35px_rgba(15,133,217,0.32)] -translate-y-1'
                      : 'hover:border-[#74BFF4]/40'
                  }`}
                >
                  <div className="mb-4 flex items-center justify-between">
                    <Icon3D type={item.iconType} size="sm" theme="dark" />
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-all ${
                        isSelected
                          ? 'bg-[#74BFF4] shadow-[0_0_12px_#74BFF4]'
                          : 'bg-slate-600'
                      }`}
                    />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#74BFF4]">
                    {item.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* Right Interactive 3D Telemetry Showcase Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="glass-card-dark relative overflow-hidden rounded-3xl p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#0F85D9]/25 blur-[70px]"
              />

              {/* Animated orbital core */}
              <div className="relative mx-auto my-4 flex h-52 w-52 items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 rounded-full border border-[#74BFF4]/35"
                >
                  <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#74BFF4] shadow-[0_0_14px_#74BFF4]" />
                </motion.div>
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-5 rounded-full border border-dashed border-[#0F85D9]/60"
                >
                  <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#0F85D9] shadow-[0_0_12px_#0F85D9]" />
                </motion.div>
                <div className="relative flex h-28 w-28 flex-col items-center justify-center rounded-2xl border border-[#74BFF4]/40 bg-[#090D16] p-4 text-center shadow-[0_0_35px_rgba(15,133,217,0.35)]">
                  <Icon3D type={activeItem.iconType} size="sm" theme="dark" />
                </div>
              </div>

              <div className="mt-4 border-t border-white/10 pt-5 text-center">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#74BFF4]">
                  Active Pillar
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-white">
                  {activeItem.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {activeItem.description}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

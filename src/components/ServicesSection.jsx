import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import TiltCard from './TiltCard';
import Icon3D from './three/Icon3D';

export default function ServicesSection({ onSelectService }) {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-white py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-[#74BFF4]/15 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#0F85D9]">
            Core Capabilities
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-[#090D16] sm:text-4xl lg:text-5xl">
            INTEGRATED <span className="text-[#0F85D9]">AI &amp; DIGITAL</span> SERVICES.
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Six interconnected disciplines designed to elevate brand authority, automate workflows,
            and accelerate digital growth for ambitious US companies.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
            >
              <TiltCard className="glass-card-light glass-card-light-hover group flex h-full flex-col justify-between rounded-3xl p-7">
                <div>
                  <div className="mb-6 flex items-start justify-between">
                    <Icon3D type={service.iconType} theme="light" />
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[11px] font-semibold text-[#090D16]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold tracking-wide text-[#090D16] transition-colors group-hover:text-[#0F85D9]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-200/80 pt-5">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm font-medium text-[#090D16]/85"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0F85D9]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#090D16] transition-all duration-200 hover:gap-3 hover:text-[#0F85D9]"
                  >
                    <span>Explore Service</span>
                    <ArrowUpRight className="h-4 w-4 text-[#0F85D9] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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

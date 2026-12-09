import { motion } from 'framer-motion';
import {
  Activity,
  Briefcase,
  Building2,
  Cpu,
  GraduationCap,
  ShoppingBag,
} from 'lucide-react';
import { INDUSTRIES } from '../data/siteData';
import TiltCard from './TiltCard';

const INDUSTRY_ICONS = {
  commerce: ShoppingBag,
  realestate: Building2,
  healthcare: Activity,
  education: GraduationCap,
  saas: Cpu,
  professional: Briefcase,
};

function IndustryMiniVisual({ type }) {
  return (
    <div className="relative mb-5 h-28 w-full overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC]">
      <div className="grid-backdrop-light absolute inset-0 opacity-70" />
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#74BFF4]/25 blur-xl transition-transform duration-500 group-hover:scale-150" />
      {type === 'commerce' && (
        <svg viewBox="0 0 240 100" className="relative z-10 h-full w-full p-3" aria-hidden="true">
          <rect x="20" y="20" width="84" height="58" rx="8" fill="#FFFFFF" stroke="#090D16" strokeOpacity="0.16" />
          <rect x="30" y="32" width="42" height="8" rx="4" fill="#0F85D9" />
          <rect x="30" y="48" width="60" height="6" rx="3" fill="#090D16" fillOpacity="0.2" />
          <rect x="122" y="16" width="96" height="66" rx="10" fill="#090D16" />
          <path d="M138 62 L158 46 L176 54 L202 30" fill="none" stroke="#74BFF4" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="202" cy="30" r="4" fill="#FFFFFF" />
        </svg>
      )}
      {type === 'realestate' && (
        <svg viewBox="0 0 240 100" className="relative z-10 h-full w-full p-3" aria-hidden="true">
          <polygon points="40,78 40,34 78,18 112,34 112,78" fill="#FFFFFF" stroke="#090D16" strokeOpacity="0.25" />
          <polygon points="124,78 124,22 162,12 198,28 198,78" fill="#090D16" />
          <rect x="54" y="44" width="14" height="14" rx="2" fill="#0F85D9" />
          <rect x="148" y="34" width="18" height="18" rx="2" fill="#74BFF4" />
          <line x1="20" y1="80" x2="220" y2="80" stroke="#0F85D9" strokeOpacity="0.4" />
        </svg>
      )}
      {type === 'healthcare' && (
        <svg viewBox="0 0 240 100" className="relative z-10 h-full w-full p-3" aria-hidden="true">
          <circle cx="120" cy="50" r="34" fill="#0F85D9" fillOpacity="0.1" stroke="#0F85D9" strokeOpacity="0.35" />
          <path d="M30 52 H78 L92 32 L108 68 L124 26 L138 60 L150 52 H210" fill="none" stroke="#0F85D9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="124" cy="26" r="3.5" fill="#090D16" />
        </svg>
      )}
      {type === 'education' && (
        <svg viewBox="0 0 240 100" className="relative z-10 h-full w-full p-3" aria-hidden="true">
          <polygon points="120,16 196,42 120,68 44,42" fill="#090D16" />
          <path d="M72 54 V74 C72 82 168 82 168 74 V54" fill="none" stroke="#0F85D9" strokeWidth="2.5" />
          <circle cx="120" cy="42" r="5" fill="#74BFF4" />
        </svg>
      )}
      {type === 'saas' && (
        <svg viewBox="0 0 240 100" className="relative z-10 h-full w-full p-3" aria-hidden="true">
          <circle cx="60" cy="50" r="14" fill="#FFFFFF" stroke="#090D16" strokeWidth="2" />
          <circle cx="120" cy="28" r="14" fill="#0F85D9" />
          <circle cx="120" cy="72" r="14" fill="#090D16" />
          <circle cx="182" cy="50" r="16" fill="#0F85D9" fillOpacity="0.18" stroke="#0F85D9" strokeWidth="2" />
          <line x1="74" y1="44" x2="106" y2="32" stroke="#0F85D9" strokeOpacity="0.65" strokeWidth="1.5" />
          <line x1="74" y1="56" x2="106" y2="68" stroke="#090D16" strokeOpacity="0.35" strokeWidth="1.5" />
          <line x1="134" y1="32" x2="166" y2="45" stroke="#0F85D9" strokeOpacity="0.65" strokeWidth="1.5" />
          <line x1="134" y1="68" x2="166" y2="55" stroke="#090D16" strokeOpacity="0.35" strokeWidth="1.5" />
        </svg>
      )}
      {type === 'professional' && (
        <svg viewBox="0 0 240 100" className="relative z-10 h-full w-full p-3" aria-hidden="true">
          <rect x="34" y="24" width="172" height="54" rx="10" fill="#FFFFFF" stroke="#090D16" strokeOpacity="0.16" />
          <rect x="52" y="40" width="44" height="22" rx="4" fill="#090D16" />
          <rect x="110" y="40" width="76" height="6" rx="3" fill="#0F85D9" />
          <rect x="110" y="54" width="52" height="6" rx="3" fill="#090D16" fillOpacity="0.2" />
        </svg>
      )}
    </div>
  );
}

export default function IndustriesSection() {
  return (
    <section
      id="industries"
      className="relative overflow-hidden border-y border-slate-200/80 bg-[#F8FAFC] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
        >
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#0F85D9]">
              Industries We Serve
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-[#090D16] sm:text-4xl lg:text-5xl">
              BUILT FOR <span className="text-[#0F85D9]">AMBITIOUS</span> BUSINESSES.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            We tailor digital growth architectures, AI automation, and modern web systems to the
            nuances of high-growth sectors across the United States.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry, idx) => {
            const Icon = INDUSTRY_ICONS[industry.visualType] || Briefcase;
            return (
              <motion.div
                key={industry.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <TiltCard maxTilt={5} className="glass-card-light glass-card-light-hover group h-full rounded-3xl p-6">
                  <IndustryMiniVisual type={industry.visualType} />
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#090D16] text-white transition-colors group-hover:bg-[#0F85D9]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#090D16] transition-colors group-hover:text-[#0F85D9]">
                        {industry.title}
                      </h3>
                      <p className="text-xs font-semibold text-[#0F85D9]">
                        {industry.subtitle}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    {industry.description}
                  </p>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

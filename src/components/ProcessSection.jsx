import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

export default function ProcessSection() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              end: 'bottom 68%',
              scrub: 0.7,
            },
          }
        );
      }

      gsap.fromTo(
        cardsRef.current.filter(Boolean),
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#0F85D9]">
            Execution Methodology
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-[#090D16] sm:text-4xl lg:text-5xl">
            FROM FIRST IDEA TO{' '}
            <span className="text-[#0F85D9]">FINAL IMPACT.</span>
          </h2>
          <p className="mt-4 text-base text-slate-600">
            A structured, transparent five-stage workflow built to take ambitious concepts from
            discovery to scalable market execution.
          </p>
        </div>

        {/* Horizontal Animated Timeline */}
        <div className="relative mt-16">
          {/* Connecting progress track on desktop */}
          <div
            aria-hidden="true"
            className="absolute left-8 right-8 top-9 hidden h-[2px] bg-slate-200 lg:block"
          >
            <div
              ref={lineRef}
              className="h-full w-full origin-left bg-gradient-to-r from-[#090D16] via-[#0F85D9] to-[#74BFF4]"
            />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((item, idx) => (
              <div
                key={item.step}
                ref={(el) => {
                  cardsRef.current[idx] = el;
                }}
                className="group relative flex flex-col"
              >
                {/* Step Node */}
                <div className="mb-5 flex items-center gap-3 lg:justify-center">
                  <div className="relative z-10 flex h-[72px] w-[72px] items-center justify-center rounded-2xl border border-slate-200 bg-[#090D16] font-mono text-lg font-bold text-white shadow-md transition-all duration-300 group-hover:scale-105 group-hover:border-[#0F85D9] group-hover:bg-[#0F85D9] group-hover:shadow-[0_12px_28px_rgba(15,133,217,0.35)]">
                    {item.step}
                  </div>
                </div>

                {/* Step Card */}
                <div className="glass-card-light glass-card-light-hover flex-1 rounded-2xl p-6 lg:text-center">
                  <h3 className="font-display text-lg font-bold tracking-wide text-[#090D16] transition-colors group-hover:text-[#0F85D9]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-[#0F85D9]">
                    {item.description}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

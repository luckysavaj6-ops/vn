import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles, X } from 'lucide-react';
import { BRAND } from '../../data/siteData';

function ModalShell({ open, onClose, title, eyebrow, children }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#090D16]/65 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 text-[#090D16] shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-[#090D16] transition-colors hover:border-[#0F85D9] hover:text-[#0F85D9]"
            >
              <X className="h-4 w-4" />
            </button>

            {eyebrow && (
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0F85D9]">
                {eyebrow}
              </span>
            )}
            <h3 className="mt-2 pr-10 font-display text-2xl font-bold text-[#090D16] sm:text-3xl">
              {title}
            </h3>
            <div className="mt-5">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ServiceModal({ service, onClose, onInquire }) {
  return (
    <ModalShell
      open={!!service}
      onClose={onClose}
      eyebrow="Service Specification"
      title={service?.title || ''}
    >
      {service && (
        <div className="space-y-6">
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            {service.modalOverview}
          </p>

          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#0F85D9]">
              Core Capabilities &amp; Deliverables
            </h4>
            <ul className="mt-4 space-y-2.5">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-[#090D16]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F85D9]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <span className="text-xs font-medium text-slate-500">{BRAND.availability}</span>
            <button
              type="button"
              onClick={() => {
                onInquire(service.shortTitle);
                onClose();
              }}
              className="btn-electric inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              <span>Inquire About {service.shortTitle}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </ModalShell>
  );
}

export function StoryModal({ open, onClose }) {
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      eyebrow="Our Story"
      title="Bridging Engineering Precision & Creative Digital Growth"
    >
      <div className="space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        <p>
          Headquartered in Surat, Gujarat, India,{' '}
          <strong className="text-[#090D16]">Vasundhara Infotech</strong> was founded on a simple
          conviction: modern businesses shouldn&apos;t have to choose between intelligent automation
          engineering and high-craft digital marketing.
        </p>
        <p>
          Working closely with ambitious companies across the United States, we unite AI-powered
          workflows, full-stack web development, search engine optimization, and brand design into
          cohesive systems built for measurable business progress.
        </p>
        <div className="rounded-2xl border border-[#0F85D9]/25 bg-[#F8FAFC] p-5">
          <div className="flex items-center gap-2 font-display text-sm font-bold text-[#0F85D9]">
            <Sparkles className="h-4 w-4" />
            <span>{BRAND.tagline}</span>
          </div>
          <p className="mt-2 text-xs text-slate-600">
            We partner transparently—focusing on clean architecture, dependable delivery, and
            thoughtful execution rather than inflated promises.
          </p>
        </div>
        <div className="pt-2">
          <a
            href="#contact"
            onClick={onClose}
            className="btn-black inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </ModalShell>
  );
}

export function ProjectModal({ project, onClose, onInquire }) {
  return (
    <ModalShell
      open={!!project}
      onClose={onClose}
      eyebrow={project ? `${project.category} • ${project.statusLabel}` : ''}
      title={project?.title || ''}
    >
      {project && (
        <div className="space-y-5">
          {project.image && (
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <img
                src={project.image}
                alt={project.imageAlt}
                className="h-52 w-full object-cover"
              />
            </div>
          )}
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            {project.description}
          </p>
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F85D9]">
              Architecture &amp; Capabilities Demonstrated
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.capabilities.map((cap) => (
                <span
                  key={cap}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#090D16]"
                >
                  {cap}
                </span>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-500">
              Note: This entry is a studio concept preview illustrating our technical and visual
              execution standards. Verified client case studies are added upon client approval.
            </p>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                onInquire(project.category);
                onClose();
              }}
              className="btn-electric inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              <span>Build Something Similar</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </ModalShell>
  );
}

export function LegalModal({ type, onClose }) {
  const isPrivacy = type === 'privacy';
  return (
    <ModalShell
      open={!!type}
      onClose={onClose}
      eyebrow="Legal Information"
      title={isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
    >
      {isPrivacy ? (
        <div className="space-y-4 text-sm leading-relaxed text-slate-600">
          <p>
            <strong className="text-[#090D16]">Vasundhara Infotech</strong> respects your privacy.
            Information submitted through our contact form (such as your name, business email,
            company name, website URL, and project inquiry details) is used solely to respond to
            your inquiry and evaluate potential collaboration.
          </p>
          <p>
            We do not sell, rent, or trade client contact information with third parties. To
            request updates or deletion of your inquiry data, please contact us at{' '}
            <a href={BRAND.contact.emailHref} className="font-semibold text-[#0F85D9] underline">
              {BRAND.contact.email}
            </a>
            .
          </p>
        </div>
      ) : (
        <div className="space-y-4 text-sm leading-relaxed text-slate-600">
          <p>
            By accessing <strong className="text-[#090D16]">https://vasundhara.io</strong>, you
            agree that all brand trademarks, visual assets, and copy on this website belong to{' '}
            <strong className="text-[#090D16]">Vasundhara Infotech</strong> unless otherwise
            stated.
          </p>
          <p>
            Project scopes, timelines, deliverables, and payment schedules are governed by formal
            written agreements executed between Vasundhara Infotech and each client prior to
            project commencement.
          </p>
        </div>
      )}
    </ModalShell>
  );
}

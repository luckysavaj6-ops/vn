import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Globe,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { BRAND, BUDGET_OPTIONS, SERVICES } from '../data/siteData';

const INITIAL_FORM = {
  fullName: '',
  businessEmail: '',
  companyName: '',
  websiteUrl: '',
  serviceRequired: '',
  projectBudget: '',
  projectDetails: '',
};

export default function ContactSection({ preselectedService = '' }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [feedbackMsg, setFeedbackMsg] = useState('');

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, serviceRequired: preselectedService }));
    }
  }, [preselectedService]);

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.businessEmail.trim())) {
      nextErrors.businessEmail = 'Please enter a valid business email address.';
    }
    if (!form.companyName.trim()) {
      nextErrors.companyName = 'Please enter your company or organization name.';
    }
    if (form.websiteUrl.trim()) {
      const normalized = form.websiteUrl.trim().match(/^https?:\/\//i)
        ? form.websiteUrl.trim()
        : `https://${form.websiteUrl.trim()}`;
      try {
        new URL(normalized);
      } catch {
        nextErrors.websiteUrl = 'Please enter a valid website URL (e.g., https://example.com).';
      }
    }
    if (!form.serviceRequired) {
      nextErrors.serviceRequired = 'Please select the primary service you need.';
    }
    if (!form.projectBudget) {
      nextErrors.projectBudget = 'Please select an estimated project budget.';
    }
    if (!form.projectDetails.trim() || form.projectDetails.trim().length < 15) {
      nextErrors.projectDetails =
        'Please share a brief overview of your goals (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Project Inquiry: ${form.serviceRequired} — ${form.companyName}`
    );
    const body = encodeURIComponent(
      [
        `Full Name: ${form.fullName}`,
        `Business Email: ${form.businessEmail}`,
        `Company Name: ${form.companyName}`,
        `Website URL: ${form.websiteUrl || 'Not provided'}`,
        `Service Required: ${form.serviceRequired}`,
        `Project Budget: ${form.projectBudget}`,
        '',
        'Project Details:',
        form.projectDetails,
      ].join('\n')
    );
    return `mailto:${BRAND.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    setFeedbackMsg('');

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;
    const web3Key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            ...form,
            source: 'Vasundhara Infotech Website',
          }),
        });
        if (!res.ok) throw new Error('Submission failed');
        setStatus('success');
        setFeedbackMsg(
          'Thank you! Your inquiry has been transmitted to our team. We will respond within one business day.'
        );
        setForm(INITIAL_FORM);
        return;
      }

      if (web3Key) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3Key,
            subject: `New Inquiry: ${form.serviceRequired} (${form.companyName})`,
            from_name: form.fullName,
            email: form.businessEmail,
            ...form,
          }),
        });
        const data = await res.json();
        if (!data.success) throw new Error('Web3Forms rejected submission');
        setStatus('success');
        setFeedbackMsg(
          'Thank you! Your inquiry has been received. Our team will follow up shortly.'
        );
        setForm(INITIAL_FORM);
        return;
      }

      setStatus('fallback');
      setFeedbackMsg(
        'Your inquiry is validated and ready. Click below to send directly via your email client to info@vasundhara.io (or configure VITE_CONTACT_ENDPOINT for direct API delivery).'
      );
    } catch {
      setStatus('error');
      setFeedbackMsg(
        'We could not reach the submission server right now. Please send your inquiry directly to info@vasundhara.io using the button below.'
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#F8FAFC] py-20 sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#0F85D9]">
            Connect With Us
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-[#090D16] sm:text-4xl lg:text-5xl">
            LET&apos;S START A{' '}
            <span className="text-[#0F85D9]">CONVERSATION.</span>
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Share your goals, timeline, and priorities. Our team partners seamlessly with clients
            across US time zones from our technology studio in Surat, India.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: High-Contrast Black Company Details Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="space-y-6 lg:col-span-5"
          >
            <div className="glass-card-dark rounded-3xl p-7 text-white sm:p-8">
              <h3 className="font-display text-xl font-bold text-white">
                {BRAND.contact.company}
              </h3>
              <p className="mt-2 text-sm text-[#74BFF4]">{BRAND.tagline}</p>

              <div className="mt-7 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F85D9]/20 text-[#74BFF4] ring-1 ring-[#74BFF4]/30">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Location
                    </div>
                    <div className="mt-0.5 text-sm font-medium text-white">
                      {BRAND.contact.location}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F85D9]/20 text-[#74BFF4] ring-1 ring-[#74BFF4]/30">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Phone
                    </div>
                    <a
                      href={BRAND.contact.phoneHref}
                      className="mt-0.5 block text-sm font-medium text-white transition-colors hover:text-[#74BFF4]"
                    >
                      {BRAND.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F85D9]/20 text-[#74BFF4] ring-1 ring-[#74BFF4]/30">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Email
                    </div>
                    <a
                      href={BRAND.contact.emailHref}
                      className="mt-0.5 block text-sm font-medium text-white transition-colors hover:text-[#74BFF4]"
                    >
                      {BRAND.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F85D9]/20 text-[#74BFF4] ring-1 ring-[#74BFF4]/30">
                    <Globe className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Website
                    </div>
                    <a
                      href={BRAND.contact.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-[#74BFF4]"
                    >
                      <span>{BRAND.contact.website}</span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#74BFF4]" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F85D9]/20 text-[#74BFF4] ring-1 ring-[#74BFF4]/30">
                    <Instagram className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Instagram
                    </div>
                    <a
                      href={BRAND.contact.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-[#74BFF4]"
                    >
                      <span>@vasundhara_infotech</span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#74BFF4]" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card-light rounded-2xl p-6">
              <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0F85D9]">
                US Client Collaboration
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Structured overlapping communication windows for US Eastern &amp; Pacific teams,
                dedicated project tracking, and clear milestone accountability.
              </p>
            </div>
          </motion.div>

          {/* Right: Crisp White Validated Project Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card-light rounded-3xl p-7 sm:p-9"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#090D16]"
                  >
                    Full Name <span className="text-[#0F85D9]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Alex Morgan"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#090D16] placeholder-slate-400 focus:border-[#0F85D9] focus:outline-none focus:ring-2 focus:ring-[#0F85D9]/25"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs font-medium text-[#0F85D9]">{errors.fullName}</p>
                  )}
                </div>

                {/* Business Email */}
                <div>
                  <label
                    htmlFor="businessEmail"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#090D16]"
                  >
                    Business Email <span className="text-[#0F85D9]">*</span>
                  </label>
                  <input
                    id="businessEmail"
                    name="businessEmail"
                    type="email"
                    value={form.businessEmail}
                    onChange={handleChange}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#090D16] placeholder-slate-400 focus:border-[#0F85D9] focus:outline-none focus:ring-2 focus:ring-[#0F85D9]/25"
                  />
                  {errors.businessEmail && (
                    <p className="mt-1.5 text-xs font-medium text-[#0F85D9]">
                      {errors.businessEmail}
                    </p>
                  )}
                </div>

                {/* Company Name */}
                <div>
                  <label
                    htmlFor="companyName"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#090D16]"
                  >
                    Company Name <span className="text-[#0F85D9]">*</span>
                  </label>
                  <input
                    id="companyName"
                    name="companyName"
                    type="text"
                    value={form.companyName}
                    onChange={handleChange}
                    placeholder="Acme Technologies Inc."
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#090D16] placeholder-slate-400 focus:border-[#0F85D9] focus:outline-none focus:ring-2 focus:ring-[#0F85D9]/25"
                  />
                  {errors.companyName && (
                    <p className="mt-1.5 text-xs font-medium text-[#0F85D9]">
                      {errors.companyName}
                    </p>
                  )}
                </div>

                {/* Website URL (optional) */}
                <div>
                  <label
                    htmlFor="websiteUrl"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#090D16]"
                  >
                    Website URL <span className="font-normal text-slate-500">(optional)</span>
                  </label>
                  <input
                    id="websiteUrl"
                    name="websiteUrl"
                    type="url"
                    value={form.websiteUrl}
                    onChange={handleChange}
                    placeholder="https://yourcompany.com"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#090D16] placeholder-slate-400 focus:border-[#0F85D9] focus:outline-none focus:ring-2 focus:ring-[#0F85D9]/25"
                  />
                  {errors.websiteUrl && (
                    <p className="mt-1.5 text-xs font-medium text-[#0F85D9]">
                      {errors.websiteUrl}
                    </p>
                  )}
                </div>

                {/* Service Required */}
                <div>
                  <label
                    htmlFor="serviceRequired"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#090D16]"
                  >
                    Service Required <span className="text-[#0F85D9]">*</span>
                  </label>
                  <select
                    id="serviceRequired"
                    name="serviceRequired"
                    value={form.serviceRequired}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#090D16] focus:border-[#0F85D9] focus:outline-none focus:ring-2 focus:ring-[#0F85D9]/25"
                  >
                    <option value="">Select a service...</option>
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.shortTitle}>
                        {s.shortTitle}
                      </option>
                    ))}
                    <option value="Full-Stack AI & Digital Growth Partnership">
                      Full-Stack AI &amp; Digital Growth Partnership
                    </option>
                  </select>
                  {errors.serviceRequired && (
                    <p className="mt-1.5 text-xs font-medium text-[#0F85D9]">
                      {errors.serviceRequired}
                    </p>
                  )}
                </div>

                {/* Project Budget */}
                <div>
                  <label
                    htmlFor="projectBudget"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#090D16]"
                  >
                    Project Budget <span className="text-[#0F85D9]">*</span>
                  </label>
                  <select
                    id="projectBudget"
                    name="projectBudget"
                    value={form.projectBudget}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#090D16] focus:border-[#0F85D9] focus:outline-none focus:ring-2 focus:ring-[#0F85D9]/25"
                  >
                    <option value="">Select budget range...</option>
                    {BUDGET_OPTIONS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                  {errors.projectBudget && (
                    <p className="mt-1.5 text-xs font-medium text-[#0F85D9]">
                      {errors.projectBudget}
                    </p>
                  )}
                </div>
              </div>

              {/* Project Details */}
              <div className="mt-5">
                <label
                  htmlFor="projectDetails"
                  className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#090D16]"
                >
                  Project Details <span className="text-[#0F85D9]">*</span>
                </label>
                <textarea
                  id="projectDetails"
                  name="projectDetails"
                  rows={4}
                  value={form.projectDetails}
                  onChange={handleChange}
                  placeholder="Tell us about your business goals, target audience, and what you want to build or automate..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#090D16] placeholder-slate-400 focus:border-[#0F85D9] focus:outline-none focus:ring-2 focus:ring-[#0F85D9]/25"
                />
                {errors.projectDetails && (
                  <p className="mt-1.5 text-xs font-medium text-[#0F85D9]">
                    {errors.projectDetails}
                  </p>
                )}
              </div>

              {/* Status Feedback Banner */}
              {(status === 'success' || status === 'fallback' || status === 'error') && (
                <div
                  role="status"
                  className="mt-5 rounded-2xl border border-[#0F85D9]/35 bg-[#0F85D9]/8 p-4 text-sm text-[#090D16]"
                >
                  <div className="flex items-start gap-3">
                    {status === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0F85D9]" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#0F85D9]" />
                    )}
                    <div className="space-y-3">
                      <p className="font-medium">{feedbackMsg}</p>
                      {(status === 'fallback' || status === 'error') && (
                        <a
                          href={buildMailtoHref()}
                          className="btn-electric inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Open in Email Client ({BRAND.contact.email})</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-600">
                  Direct email:{' '}
                  <a
                    href={BRAND.contact.emailHref}
                    className="font-semibold text-[#0F85D9] underline-offset-4 hover:underline"
                  >
                    {BRAND.contact.email}
                  </a>
                </p>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn-electric inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-semibold disabled:opacity-60"
                >
                  <span>
                    {status === 'submitting' ? 'Sending Inquiry...' : 'Send My Inquiry'}
                  </span>
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

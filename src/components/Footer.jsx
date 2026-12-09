import { Globe, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND, NAV_LINKS, SERVICES } from '../data/siteData';
import BrandLogo from './BrandLogo';

export default function Footer({ onOpenLegal, onSelectService }) {
  return (
    <footer className="relative border-t border-slate-800 bg-[#090D16] pt-16 pb-10 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo size="lg" showTagline theme="dark" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300">
              An AI development company and digital growth agency in Surat, India partnering with
              ambitious businesses across the United States.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={BRAND.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vasundhara Infotech on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#74BFF4] transition-all hover:border-[#0F85D9] hover:bg-[#0F85D9] hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={BRAND.contact.website}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vasundhara Infotech official website"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#74BFF4] transition-all hover:border-[#0F85D9] hover:bg-[#0F85D9] hover:text-white"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href={BRAND.contact.emailHref}
                aria-label="Email Vasundhara Infotech"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#74BFF4] transition-all hover:border-[#0F85D9] hover:bg-[#0F85D9] hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-300 transition-colors hover:text-[#74BFF4]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Services
            </h4>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="text-left text-sm text-slate-300 transition-colors hover:text-[#74BFF4]"
                  >
                    {service.shortTitle}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0F85D9]" />
                <span>{BRAND.contact.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#0F85D9]" />
                <a href={BRAND.contact.phoneHref} className="hover:text-[#74BFF4]">
                  {BRAND.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#0F85D9]" />
                <a href={BRAND.contact.emailHref} className="hover:text-[#74BFF4]">
                  {BRAND.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-[#0F85D9]" />
                <a
                  href={BRAND.contact.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#74BFF4]"
                >
                  {BRAND.contact.website}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-display text-sm font-semibold text-[#74BFF4]">
              {BRAND.footerTagline}
            </p>
            <p className="mt-1 text-xs text-slate-400">{BRAND.copyright}</p>
          </div>
          <div className="flex items-center gap-6 text-xs text-slate-400">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="transition-colors hover:text-[#74BFF4]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="transition-colors hover:text-[#74BFF4]"
            >
              Terms and Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { BRAND } from '../data/siteData';

export default function BrandLogo({ size = 'md', showTagline = false, theme = 'light' }) {
  const boxSize =
    size === 'sm' ? 'h-9 w-9 p-1' : size === 'lg' ? 'h-12 w-12 p-1.5' : 'h-10 w-10 p-1';

  const isDark = theme === 'dark';

  return (
    <a
      href="#home"
      className="group inline-flex items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F85D9]"
      aria-label="Vasundhara Infotech — Back to top"
    >
      <div
        className={`${boxSize} relative shrink-0 overflow-hidden rounded-xl bg-white transition-transform duration-300 group-hover:scale-105 ${
          isDark
            ? 'shadow-[0_0_20px_rgba(15,133,217,0.35)] ring-1 ring-[#74BFF4]/40'
            : 'border border-slate-200/90 shadow-sm group-hover:border-[#0F85D9]/50 group-hover:shadow-[0_6px_18px_rgba(15,133,217,0.2)]'
        }`}
      >
        <img
          src={BRAND.logoSrc}
          alt={BRAND.logoAlt}
          className="h-full w-full object-contain"
          loading="eager"
        />
      </div>
      <div className="flex flex-col leading-tight">
        <span
          className={`font-display text-base sm:text-lg font-bold tracking-tight transition-colors ${
            isDark
              ? 'text-white group-hover:text-[#74BFF4]'
              : 'text-[#090D16] group-hover:text-[#0F85D9]'
          }`}
        >
          Vasundhara{' '}
          <span className={isDark ? 'text-[#74BFF4]' : 'text-[#0F85D9]'}>Infotech</span>
        </span>
        {showTagline && (
          <span
            className={`text-[11px] font-medium tracking-wide ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {BRAND.tagline}
          </span>
        )}
      </div>
    </a>
  );
}

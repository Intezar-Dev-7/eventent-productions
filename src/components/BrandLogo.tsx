interface BrandLogoProps {
  compact?: boolean;
  tone?: 'dark' | 'light';
  className?: string;
}

export function BrandLogo({
  compact = false,
  tone = 'dark',
  className = '',
}: BrandLogoProps) {
  const isLight = tone === 'light';
  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      <svg
        width={compact ? 24 : 28}
        height={compact ? 20 : 24}
        viewBox="0 0 32 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="text-[#B8935A] transition-transform duration-300 shrink-0"
      >
        <path
          d="M16 3L4 22H28L16 3Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 3V22"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M16 12L10.5 22M16 12L21.5 22"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M2 22H30"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-medium tracking-tight whitespace-nowrap transition-all duration-300 ${
            isLight ? 'text-[#FAF8F4]' : 'text-[#1E1E1C]'
          } ${compact ? 'text-[17px]' : 'text-[19px]'}`}
        >
          Eventent
        </span>
        <span
          className={`text-[9px] font-sans uppercase tracking-[0.26em] mt-0.5 whitespace-nowrap ${
            isLight ? 'text-[#FAF8F4]/70' : 'text-[#5C5952]'
          }`}
        >
          Productions
        </span>
      </span>
    </span>
  );
}

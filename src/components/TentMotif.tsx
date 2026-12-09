export function TentMark({ className = 'w-6 h-5 text-[#B8935A]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M16 2.5L4 21.5H28L16 2.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 2.5V21.5"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M16 12L10.5 21.5M16 12L21.5 21.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface TentDividerProps {
  tone?: 'light' | 'dark';
  className?: string;
}

export function TentDivider({ tone = 'light', className = '' }: TentDividerProps) {
  const lineColor = tone === 'dark' ? 'rgba(184, 147, 90, 0.38)' : 'rgba(184, 147, 90, 0.55)';
  return (
    <div
      aria-hidden="true"
      className={`w-full flex items-center justify-center ${className}`}
    >
      <svg
        viewBox="0 0 1200 28"
        preserveAspectRatio="none"
        className="w-full h-7 overflow-visible"
        fill="none"
      >
        <path
          d="M0 24 H576 L600 4 L624 24 H1200"
          stroke={lineColor}
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M600 4 V24"
          stroke={lineColor}
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

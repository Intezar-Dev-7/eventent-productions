import type { SVGProps } from 'react';
import { SITE_CONFIG, buildWhatsAppEnquiryUrl } from '../data/site';

export function WhatsAppIcon({
  className = 'w-4 h-4',
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.78 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.76 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.16.07.14.12.31.02.5-.1.19-.15.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.41.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.7-.17 1.38Z" />
    </svg>
  );
}

export function InstagramIcon({
  className = 'w-4 h-4',
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon({
  className = 'w-4 h-4',
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M13.6 21v-8.2h2.75l.41-3.2H13.6V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14c-.29-.04-1.3-.14-2.48-.14-2.45 0-4.13 1.5-4.13 4.25v2.35H7.5v3.2h2.78V21h3.32Z" />
    </svg>
  );
}

export function PinterestIcon({
  className = 'w-4 h-4',
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M12.1 2C6.53 2 3 5.83 3 10.17c0 2.02.98 4.49 2.55 5.29.24.11.37.06.42-.16.04-.17.27-1.08.37-1.5.03-.13.02-.25-.09-.38-.52-.62-.94-1.76-.94-2.82 0-2.73 2.07-5.36 5.6-5.36 3.05 0 5.18 2.06 5.18 5.01 0 3.33-1.7 5.64-3.9 5.64-1.22 0-2.13-1-1.84-2.24.35-1.47 1.03-3.06 1.03-4.12 0-.95-.51-1.74-1.57-1.74-1.24 0-2.24 1.28-2.24 3 0 1.09.37 1.83.37 1.83s-1.22 5.18-1.45 6.13c-.38 1.62-.05 3.61-.02 3.81.02.12.16.15.23.06.1-.13 1.32-1.73 1.72-3.25.13-.49.71-2.72.71-2.72.37.71 1.46 1.33 2.61 1.33 3.44 0 5.91-3.16 5.91-7.08C21 5.66 17.34 2 12.1 2Z" />
    </svg>
  );
}

interface SocialLinksRowProps {
  tone?: 'light' | 'dark';
  className?: string;
}

export function SocialLinksRow({
  tone = 'light',
  className = '',
}: SocialLinksRowProps) {
  const whatsappHref = buildWhatsAppEnquiryUrl();

  const links = [
    {
      name: 'Instagram',
      href: SITE_CONFIG.instagramUrl,
      icon: InstagramIcon,
      label: 'Eventent Productions on Instagram',
    },
    {
      name: 'Facebook',
      href: SITE_CONFIG.facebookUrl,
      icon: FacebookIcon,
      label: 'Eventent Productions on Facebook',
    },
    {
      name: 'Pinterest',
      href: SITE_CONFIG.pinterestUrl,
      icon: PinterestIcon,
      label: 'Eventent Productions on Pinterest',
    },
    {
      name: 'WhatsApp',
      href: whatsappHref,
      icon: WhatsAppIcon,
      label: 'Chat with Eventent Productions on WhatsApp',
    },
  ];

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {links.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            title={item.name}
            className={`inline-flex items-center justify-center w-11 h-11 rounded-full border transition-all active:scale-95 ${
              tone === 'dark'
                ? 'border-[#B8935A]/50 bg-[#091A16]/45 text-[#FAF8F4] hover:border-[#B8935A] hover:bg-[#B8935A] hover:text-[#0F2E27]'
                : 'border-[#E5E0D8] bg-[#FAF8F4] text-[#0F2E27] hover:border-[#0F2E27] hover:bg-[#0F2E27] hover:text-[#FAF8F4]'
            }`}
          >
            <Icon className="w-[18px] h-[18px]" />
          </a>
        );
      })}
    </div>
  );
}

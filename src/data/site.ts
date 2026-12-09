export const SITE_URL = 'https://evententproductions.in';

export const SITE_CONFIG = {
  brandName: 'Eventent Productions',
  shortName: 'Eventent',
  tagline: 'For that Perfect and Memorable Celebration',
  serviceArea: 'Goa, India',
  phoneDisplay: '+91 9765842098',
  phoneHref: 'tel:+919765842098',
  whatsappNumber: '919765842098',
  whatsappBaseUrl: 'https://wa.me/919765842098',
  instagramUrl: 'https://www.instagram.com/evententproductions/',
  facebookUrl: 'https://www.facebook.com/evententproductions/',
  pinterestUrl: 'https://www.pinterest.com/evententproductions/',
  footerSummary:
    'Eventent Productions is an event management company in Goa handling weddings, private celebrations, corporate gatherings, and full stage and decor production across North and South Goa.',
} as const;

export interface NavItem {
  label: string;
  to: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: 'Services', to: '/services' },
  { label: 'Plan Your Event', to: '/plan' },
  { label: 'Inspiration', to: '/inspiration' },
  { label: 'Why Choose Us', to: '/why-choose-us' },
  { label: 'About', to: '/about' },
  { label: 'Blog', to: '/blog' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
];

export const MORE_SHEET_ITEMS: NavItem[] = [
  { label: 'Inspiration', to: '/inspiration' },
  { label: 'Why Choose Us', to: '/why-choose-us' },
  { label: 'About', to: '/about' },
  { label: 'Blog', to: '/blog' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
];

export interface EnquiryMessageFields {
  name?: string;
  phone?: string;
  eventType?: string;
  date?: string;
  guests?: string | number;
  location?: string;
  budget?: string;
  details?: string;
  occasion?: string;
  setting?: string;
  time?: string;
  style?: string;
}

export function buildWhatsAppEnquiryUrl(fields?: EnquiryMessageFields): string {
  const lines: string[] = [
    'Hello Eventent Productions, I would like to enquire about an event.',
  ];

  if (fields) {
    const appendIfPresent = (label: string, value?: string | number) => {
      if (value === undefined || value === null) return;
      const trimmed = String(value).trim();
      if (trimmed.length > 0) {
        lines.push(`${label}: ${trimmed}`);
      }
    };

    appendIfPresent('Name', fields.name);
    appendIfPresent('Phone', fields.phone);
    appendIfPresent('Event type', fields.eventType);
    appendIfPresent('Occasion', fields.occasion);
    appendIfPresent('Setting', fields.setting);
    appendIfPresent('Time', fields.time);
    appendIfPresent('Style', fields.style);
    appendIfPresent('Date', fields.date);
    appendIfPresent('Guests', fields.guests);
    appendIfPresent('Location', fields.location);
    appendIfPresent('Budget', fields.budget);
    appendIfPresent('Details', fields.details);
  }

  return `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
}

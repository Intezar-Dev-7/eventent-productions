import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { RevealBlock } from './MotionPrimitives';
import { SocialLinksRow, WhatsAppIcon } from './SocialIcons';
import { TentDivider } from './TentMotif';
import {
  PRIMARY_NAV_ITEMS,
  SITE_CONFIG,
  buildWhatsAppEnquiryUrl,
} from '../data/site';

export function Footer() {
  const whatsappHref = buildWhatsAppEnquiryUrl();

  const exploreLinks = PRIMARY_NAV_ITEMS.filter((i) =>
    ['/services', '/plan', '/inspiration', '/why-choose-us'].includes(i.to)
  );
  const companyLinks = PRIMARY_NAV_ITEMS.filter((i) =>
    ['/about', '/blog', '/faq', '/contact'].includes(i.to)
  );

  return (
    <footer className="bg-[#0F2E27] text-[#FAF8F4] border-t border-[#B8935A]/30">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-14 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
          <RevealBlock className="md:col-span-12 lg:col-span-5">
            <Link to="/" aria-label="Eventent Productions Home" className="inline-flex">
              <BrandLogo tone="light" />
            </Link>
            <p className="mt-5 font-serif text-2xl sm:text-3xl leading-snug text-[#FAF8F4]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-4 text-sm text-[#FAF8F4]/75 max-w-md leading-relaxed">
              {SITE_CONFIG.footerSummary}
            </p>
            <div className="mt-6">
              <SocialLinksRow tone="dark" />
            </div>
          </RevealBlock>

          <RevealBlock delay={0.08} className="md:col-span-7 lg:col-span-4 grid grid-cols-2 gap-8">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8935A] font-sans mb-4">
                Explore
              </h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link
                    to="/"
                    className="text-[#FAF8F4]/80 hover:text-[#FAF8F4] transition-colors py-1 inline-block"
                  >
                    Home
                  </Link>
                </li>
                {exploreLinks.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-[#FAF8F4]/80 hover:text-[#FAF8F4] transition-colors py-1 inline-block"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8935A] font-sans mb-4">
                Company
              </h2>
              <ul className="space-y-2.5 text-sm">
                {companyLinks.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-[#FAF8F4]/80 hover:text-[#FAF8F4] transition-colors py-1 inline-block"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.14} className="md:col-span-5 lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8935A] font-sans mb-4">
              Direct contact
            </h2>
            <div className="space-y-3.5 text-sm">
              <p className="text-[#FAF8F4]/75">Service area: {SITE_CONFIG.serviceArea}</p>
              <p>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 text-[#FAF8F4] hover:text-[#B8935A] font-medium py-1 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#B8935A]" aria-hidden="true" />
                  <span className="tabular-nums">{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </p>
              <p className="pt-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F4] px-5 py-3 text-sm font-medium text-[#0F2E27] hover:bg-[#E8D5B5] active:scale-[0.98] transition-all min-h-[44px]"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </p>
            </div>
          </RevealBlock>
        </div>

        <TentDivider tone="dark" className="mb-8" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#FAF8F4]/65">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. Goa, India.
          </p>
          <p>
            Maintained and developed by{' '}
            <a
              href="https://www.aficron.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FAF8F4]/85 hover:text-[#B8935A] underline underline-offset-4 transition-colors"
            >
              Aficron
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

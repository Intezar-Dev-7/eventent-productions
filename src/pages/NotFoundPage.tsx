import { Link } from 'react-router-dom';
import { ArrowLeft, LayoutGrid } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { WhatsAppIcon } from '../components/SocialIcons';
import { TentDivider, TentMark } from '../components/TentMotif';
import { buildWhatsAppEnquiryUrl } from '../data/site';

export function NotFoundPage() {
  const whatsappHref = buildWhatsAppEnquiryUrl();

  return (
    <section className="min-h-[78dvh] flex items-center bg-[#FAF8F4] text-[#1E1E1C] pt-28 md:pt-36 pb-20">
      <SeoHead
        title="Page Not Found – Eventent Productions"
        description="The requested page could not be found on Eventent Productions."
        path="/404"
      />
      <div className="mx-auto max-w-4xl w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#B8935A]">
          <TentMark className="w-5 h-4 text-[#B8935A]" />
          <span>404 · Page not found</span>
        </div>

        <h1 className="mt-4 font-serif text-[clamp(2.75rem,6.5vw,5.5rem)] leading-[1.0] text-[#1E1E1C]">
          This page could not be <em className="italic font-normal text-[#0F2E27]">found.</em>
        </h1>

        <p className="mt-5 text-base sm:text-lg text-[#5C5952] max-w-[55ch] leading-relaxed">
          The link may have moved or been typed incorrectly. Return to the home page, browse our ten Goa event services, or message us directly on WhatsApp.
        </p>

        <TentDivider tone="light" className="my-10" />

        <div className="flex flex-wrap items-center gap-3.5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#0F2E27] px-6 py-3.5 text-sm font-medium text-[#FAF8F4] hover:bg-[#0A211C] min-h-[48px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to home</span>
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-full border border-[#1E1E1C]/25 px-6 py-3.5 text-sm font-medium text-[#1E1E1C] hover:border-[#0F2E27] min-h-[48px]"
          >
            <LayoutGrid className="w-4 h-4 text-[#0F2E27]" aria-hidden="true" />
            <span>View services</span>
          </Link>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#B8935A]/60 px-6 py-3.5 text-sm font-medium text-[#0F2E27] hover:border-[#B8935A] min-h-[48px]"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#B8935A]" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}

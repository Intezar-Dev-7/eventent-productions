import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  MapPin,
  Phone,
} from 'lucide-react';
import { Accordion } from '../components/Accordion';
import { ImageLightbox } from '../components/ImageLightbox';
import { NextStepBand } from '../components/NextStepBand';
import { PageHero } from '../components/PageHero';
import { RevealBlock } from '../components/MotionPrimitives';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';
import { WhatsAppIcon } from '../components/SocialIcons';
import { StockImage } from '../components/StockImage';
import { getServiceBySlug, SERVICES } from '../data/services';
import { SITE_CONFIG, buildWhatsAppEnquiryUrl } from '../data/site';

const SECTION_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'arrangements', label: 'What we arrange' },
  { id: 'process', label: 'Process' },
  { id: 'photos', label: 'Photos' },
  { id: 'faqs', label: 'FAQs' },
];

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!service) {
    return (
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-32 pb-24">
        <SeoHead
          title="Service Not Found – Eventent Productions"
          description="The requested service page could not be found."
          path={`/services/${slug ?? ''}`}
        />
        <h1 className="font-serif text-4xl text-[#1E1E1C]">Service not found</h1>
        <p className="mt-3 text-base text-[#5C5952]">
          Please browse our full list of ten event services in Goa.
        </p>
        <Link
          to="/services"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0F2E27] px-6 py-3 text-sm font-medium text-[#FAF8F4] min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>All services</span>
        </Link>
      </div>
    );
  }

  const whatsappHref = buildWhatsAppEnquiryUrl({ eventType: service.name });
  const relatedServices = SERVICES.filter(
    (s) => s.category === service.category && s.slug !== service.slug
  ).slice(0, 3);

  const words = service.name.split(' ');
  const lastWord = words.pop() ?? '';
  const prefixWords = words.join(' ');

  return (
    <>
      <SeoHead
        title={service.seoTitle}
        description={service.seoDescription}
        path={`/services/${service.slug}`}
        jsonLd={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: service.name, path: `/services/${service.slug}` },
          ]),
        ]}
      />

      <PageHero
        imageKey={service.cardImage}
        eyebrow={`${service.category} · Goa`}
        titlePrefix={prefixWords}
        titleItalic={lastWord}
        summary={service.shortSummary}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.name },
        ]}
      />

      {/* In-page section menu */}
      <nav
        aria-label="Service sections"
        className="border-b border-[#E5E0D8] bg-[#FAF8F4]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-3.5 flex items-center gap-5 overflow-x-auto text-sm">
          {SECTION_TABS.map((tab) => (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              className="whitespace-nowrap shrink-0 py-1.5 font-medium text-[#5C5952] hover:text-[#0F2E27] link-underline transition-colors"
            >
              {tab.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Main Content + Sticky Enquiry Card */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-start">
          <div className="md:col-span-7 lg:col-span-8 space-y-16 lg:space-y-20">
            {/* Overview */}
            <section id="overview" className="scroll-mt-36 space-y-8">
              <RevealBlock>
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#B8935A]">
                  Overview
                </p>
                <h2 className="mt-2 font-serif text-[clamp(1.85rem,3.4vw,2.75rem)] leading-tight text-[#1E1E1C]">
                  How Eventent handles {service.name.toLowerCase()}
                </h2>
                <p className="mt-4 text-base sm:text-lg text-[#2E2D2A] leading-relaxed max-w-[65ch]">
                  {service.intro}
                </p>
              </RevealBlock>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#E5E0D8]">
                <div>
                  <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#B8935A]">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Who it is for</span>
                  </p>
                  <p className="mt-2 text-sm text-[#5C5952] leading-relaxed">
                    {service.whoItIsFor}
                  </p>
                </div>

                <div>
                  <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#B8935A]">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Formats covered</span>
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#1E1E1C]">
                    {service.eventTypes.map((type) => (
                      <li key={type} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1 h-1 rounded-full bg-[#B8935A] shrink-0"
                        />
                        <span>{type}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* What we arrange (icon list of inclusions) */}
            <section
              id="arrangements"
              className="scroll-mt-36 pt-12 border-t border-[#E5E0D8]"
            >
              <RevealBlock>
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#B8935A]">
                  Inclusions
                </p>
                <h2 className="mt-2 font-serif text-[clamp(1.85rem,3.4vw,2.75rem)] leading-tight text-[#1E1E1C]">
                  What we can arrange
                </h2>
                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.whatWeArrange.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 p-4 rounded-[4px] border border-[#E5E0D8] bg-[#F5F1EA]"
                    >
                      <CheckCircle2
                        className="w-5 h-5 text-[#0F2E27] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-sm text-[#1E1E1C] leading-relaxed">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </RevealBlock>
            </section>

            {/* Visual Timeline */}
            <section
              id="process"
              className="scroll-mt-36 pt-12 border-t border-[#E5E0D8]"
            >
              <RevealBlock>
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#B8935A]">
                  Suggested timeline
                </p>
                <h2 className="mt-2 font-serif text-[clamp(1.85rem,3.4vw,2.75rem)] leading-tight text-[#1E1E1C]">
                  Planning process
                </h2>

                <div className="mt-8 relative pl-7 border-l border-[#B8935A] space-y-8">
                  {service.planningProcess.map((step, idx) => (
                    <div key={step.title} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[34px] top-1 w-3 h-3 rounded-full bg-[#0F2E27] border-2 border-[#B8935A]"
                      />
                      <p className="text-xs font-medium text-[#B8935A]">
                        0{idx + 1} · {step.timeline}
                      </p>
                      <h3 className="mt-1 font-serif text-xl text-[#1E1E1C]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#5C5952] leading-relaxed max-w-[60ch]">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </RevealBlock>
            </section>

            {/* Asymmetric Photo Mosaic */}
            <section
              id="photos"
              className="scroll-mt-36 pt-12 border-t border-[#E5E0D8]"
            >
              <RevealBlock>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
                  <div>
                    <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#B8935A]">
                      Event gallery
                    </p>
                    <h2 className="mt-1.5 font-serif text-[clamp(1.85rem,3.4vw,2.75rem)] text-[#1E1E1C]">
                      Style &amp; layout mosaic
                    </h2>
                  </div>
                  <p className="text-xs text-[#5C5952]">
                    Tap any photo to enlarge.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(0)}
                    className="sm:col-span-7 group block text-left cursor-pointer"
                  >
                    <StockImage
                      imageKey={service.galleryImages[0]}
                      aspectClassName="aspect-[4/3] sm:aspect-[16/11]"
                      imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(1)}
                    className="sm:col-span-5 group block text-left cursor-pointer"
                  >
                    <StockImage
                      imageKey={service.galleryImages[1]}
                      aspectClassName="aspect-[4/3] sm:h-full sm:aspect-auto"
                      className="sm:h-full"
                      imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </button>
                  {service.galleryImages[2] && (
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(2)}
                      className="sm:col-span-5 group block text-left cursor-pointer"
                    >
                      <StockImage
                        imageKey={service.galleryImages[2]}
                        aspectClassName="aspect-[4/3]"
                        imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </button>
                  )}
                  {service.galleryImages[3] && (
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(3)}
                      className="sm:col-span-7 group block text-left cursor-pointer"
                    >
                      <StockImage
                        imageKey={service.galleryImages[3]}
                        aspectClassName="aspect-[16/10]"
                        imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </button>
                  )}
                </div>
              </RevealBlock>
            </section>

            {/* 3 Service FAQs */}
            <section
              id="faqs"
              className="scroll-mt-36 pt-12 border-t border-[#E5E0D8]"
            >
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#B8935A]">
                Questions
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.85rem,3.4vw,2.75rem)] text-[#1E1E1C] mb-6">
                Common questions about {service.name.toLowerCase()}
              </h2>
              <Accordion
                items={service.faqs.map((faq, i) => ({
                  id: `${service.slug}-faq-${i}`,
                  question: faq.question,
                  answer: faq.answer,
                }))}
                defaultOpenId={`${service.slug}-faq-0`}
              />
            </section>
          </div>

          {/* Sticky Enquiry Card on Tablet & Desktop */}
          <aside className="md:col-span-5 lg:col-span-4 md:sticky md:top-24 lg:top-28">
            <div className="rounded-[4px] bg-[#0F2E27] text-[#FAF8F4] border border-[#B8935A]/45 p-6 sm:p-7 space-y-5">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#B8935A]">
                Enquire directly
              </p>
              <h2 className="font-serif text-2xl leading-snug text-[#FAF8F4]">
                Discuss {service.name.toLowerCase()} in Goa
              </h2>
              <p className="text-sm text-[#FAF8F4]/80 leading-relaxed">
                Send a pre-filled WhatsApp message to share your preferred dates, guest count, and setting.
              </p>

              <div className="space-y-3 pt-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#FAF8F4] px-5 py-3.5 text-sm font-medium text-[#0F2E27] hover:bg-[#E8D5B5] active:scale-[0.98] transition-all min-h-[48px]"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Enquire on WhatsApp</span>
                </a>

                <Link
                  to="/plan"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#B8935A]/60 px-5 py-3 text-sm font-medium text-[#FAF8F4] hover:border-[#B8935A] hover:bg-[#FAF8F4]/8 transition-colors min-h-[44px]"
                >
                  <span>Try scene builder</span>
                </Link>
              </div>

              <div className="pt-4 border-t border-[#FAF8F4]/15 text-sm">
                <p className="text-xs text-[#FAF8F4]/65 mb-1">Or call directly</p>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 text-[#FAF8F4] hover:text-[#B8935A] font-medium tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#B8935A]" aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {relatedServices.length > 0 && (
              <div className="mt-6 rounded-[4px] border border-[#E5E0D8] bg-[#F5F1EA] p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-[#5C5952] mb-3">
                  Related in {service.category}
                </p>
                <ul className="space-y-2.5">
                  {relatedServices.map((rel) => (
                    <li key={rel.slug}>
                      <Link
                        to={`/services/${rel.slug}`}
                        className="text-sm font-medium text-[#0F2E27] hover:text-[#B8935A] hover:underline block py-0.5"
                      >
                        {rel.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>

      <NextStepBand
        tone="light"
        heading="Explore other event services or build a scene"
        description="View our complete service list across Celebrations, Business Events, and Production."
        relatedLabel="All services"
        relatedTo="/services"
        whatsappEventType={service.name}
      />

      <ImageLightbox
        imageKeys={service.galleryImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}

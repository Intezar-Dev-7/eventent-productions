import { MapPin, Phone } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';
import { NextStepBand } from '../components/NextStepBand';
import { PageHero } from '../components/PageHero';
import { RevealBlock } from '../components/MotionPrimitives';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';
import { WhatsAppIcon } from '../components/SocialIcons';
import { StockImage } from '../components/StockImage';
import { SITE_CONFIG, buildWhatsAppEnquiryUrl } from '../data/site';

export function ContactPage() {
  const whatsappHref = buildWhatsAppEnquiryUrl();

  return (
    <>
      <SeoHead
        title="Contact Eventent Productions – Event Planners in Goa"
        description="Call +91 9765842098 or message Eventent Productions on WhatsApp to enquire about weddings, corporate events, private parties, decor, or sound and stage in Goa."
        path="/contact"
        jsonLd={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />

      <PageHero
        imageKey="woodenStandBeach"
        eyebrow="Contact"
        titlePrefix="Start with a"
        titleItalic="conversation"
        summary="Call us directly, message us on WhatsApp, or use the two-step enquiry form below to send your dates and event outline."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Contact' },
        ]}
      />

      <section className="py-14 sm:py-20 bg-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-start">
            {/* Split left: large photo + direct contact options */}
            <RevealBlock className="md:col-span-5 space-y-6">
              <StockImage
                imageKey="partyRaisedGlasses"
                aspectClassName="aspect-[4/3]"
              />

              <div className="rounded-[4px] bg-[#0F2E27] text-[#FAF8F4] border border-[#B8935A]/45 p-6 sm:p-7 space-y-5">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#B8935A]">
                    Phone
                  </p>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="mt-1.5 inline-flex items-center gap-2.5 text-xl font-serif text-[#FAF8F4] hover:text-[#E8D5B5] py-1 tabular-nums transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#B8935A]" aria-hidden="true" />
                    <span>{SITE_CONFIG.phoneDisplay}</span>
                  </a>
                </div>

                <div className="pt-4 border-t border-[#FAF8F4]/15">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#B8935A]">
                    WhatsApp
                  </p>
                  <p className="mt-1.5 text-sm text-[#FAF8F4]/75">
                    Fastest way to share tentative dates, venue shortlists, or guest numbers.
                  </p>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3.5 inline-flex items-center justify-center gap-2 rounded-full bg-[#FAF8F4] px-5 py-3 text-sm font-medium text-[#0F2E27] hover:bg-[#E8D5B5] transition-colors min-h-[44px]"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Open WhatsApp chat</span>
                  </a>
                </div>

                <div className="pt-4 border-t border-[#FAF8F4]/15">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#B8935A]">
                    Service area
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-2 text-sm text-[#FAF8F4]">
                    <MapPin className="w-4 h-4 text-[#B8935A]" aria-hidden="true" />
                    <span>North Goa, South Goa &amp; Inland Estates</span>
                  </p>
                </div>
              </div>
            </RevealBlock>

            {/* Split right: Two-step WhatsApp enquiry form */}
            <RevealBlock delay={0.1} className="md:col-span-7">
              <div className="border border-[#E5E0D8] rounded-[4px] bg-[#FAF8F4] p-6 sm:p-8 lg:p-10">
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#B8935A]">
                  Enquiry form
                </p>
                <h2 className="mt-2 font-serif text-3xl text-[#1E1E1C]">
                  Send your event details
                </h2>
                <p className="mt-2 text-sm text-[#5C5952] mb-7 max-w-[55ch]">
                  Fields marked with * are required. Nothing is stored on this site—completing the form opens WhatsApp with your details pre-filled.
                </p>
                <EnquiryForm />
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      <NextStepBand
        tone="light"
        heading="Prefer to explore visual settings first?"
        description="Build your scene step by step or browse reference styles for Goa weddings, corporate events, and parties."
        relatedLabel="Plan your event"
        relatedTo="/plan"
      />
    </>
  );
}

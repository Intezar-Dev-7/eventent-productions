import { MapPin } from 'lucide-react';
import { NextStepBand } from '../components/NextStepBand';
import { PageHero } from '../components/PageHero';
import { RevealBlock } from '../components/MotionPrimitives';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';
import { SocialLinksRow } from '../components/SocialIcons';
import { StockImage } from '../components/StockImage';
import { ABOUT_CONTENT } from '../data/whyAndAbout';
import { SITE_CONFIG } from '../data/site';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Eventent Productions – Event Planners in Goa"
        description="About Eventent Productions, an event management company serving North Goa, South Goa, and heritage estates for weddings, parties, corporate events, and production."
        path="/about"
        jsonLd={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ]}
      />

      <PageHero
        imageKey="weddingCoupleBeach"
        videoSrc="https://assets.mixkit.co/videos/5224/5224-720.mp4"
        fullHeight
        scrollTargetId="about-story"
        eyebrow="Who we are"
        titlePrefix="Eventent"
        titleItalic="Productions"
        titleSuffix="in Goa"
        summary={SITE_CONFIG.tagline}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'About' },
        ]}
      />

      {/* Editorial statements + overlapping photography */}
      <section id="about-story" className="py-20 sm:py-28 bg-[#FAF8F4] text-[#1E1E1C]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
            <RevealBlock className="md:col-span-6 space-y-6">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#B8935A]">
                What we do
              </p>
              <h2 className="font-serif text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] text-[#1E1E1C]">
                On-ground planning for coastal, garden, and indoor{' '}
                <em className="italic font-normal text-[#0F2E27]">gatherings</em>
              </h2>
              <p className="text-lg font-serif text-[#0F2E27] leading-relaxed max-w-[55ch]">
                {ABOUT_CONTENT.intro}
              </p>
              <div className="space-y-4 text-base text-[#5C5952] leading-relaxed max-w-[65ch]">
                {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="pt-2">
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#B8935A] mb-3">
                  Follow &amp; connect
                </p>
                <SocialLinksRow tone="light" />
              </div>
            </RevealBlock>

            {/* Overlapping two-photo composition */}
            <div className="md:col-span-6">
              <RevealBlock>
                <div className="relative pb-10 sm:pb-14">
                  <div className="w-[86%] ml-auto">
                    <StockImage
                      imageKey="outdoorFineDining"
                      aspectClassName="aspect-[4/3]"
                    />
                  </div>
                  <div className="w-[62%] -mt-20 sm:-mt-28 relative z-10 border-4 border-[#FAF8F4] shadow-xl rounded-3xl overflow-hidden">
                    <StockImage
                      imageKey="tableSettingFlowers"
                      aspectClassName="aspect-[4/3]"
                    />
                  </div>
                </div>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>

      {/* Deep-green Goa service area section */}
      <section className="py-20 sm:py-24 bg-[#0F2E27] text-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
            <RevealBlock className="md:col-span-5">
              <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#B8935A]">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Area served</span>
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,4vw,3.15rem)] leading-[1.06]">
                North Goa, South Goa &amp; <em className="italic font-normal text-[#E8D5B5]">inland</em> estates
              </h2>
              <p className="mt-4 text-base text-[#FAF8F4]/80 leading-relaxed max-w-[50ch]">
                Whether your guests arrive via Manohar International Airport (Mopa) or Goa International Airport (Dabolim), our team coordinates site inspections, suppliers, and transport across the state.
              </p>
            </RevealBlock>

            <div className="md:col-span-7 divide-y divide-[#B8935A]/30 border-y border-[#B8935A]/30">
              {ABOUT_CONTENT.serviceAreas.map((area, idx) => (
                <RevealBlock key={area} delay={idx * 0.07} className="py-5 flex items-baseline gap-5">
                  <span className="text-xs font-medium text-[#B8935A] tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <p className="text-base text-[#FAF8F4] leading-relaxed">{area}</p>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </section>

      <NextStepBand
        tone="light"
        heading="Read how we run every event from quote to wrap-up"
        description="Review our six working principles and step-by-step coordination timeline."
        relatedLabel="Why choose us"
        relatedTo="/why-choose-us"
      />
    </>
  );
}

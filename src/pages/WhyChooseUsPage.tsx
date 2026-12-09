import { NextStepBand } from '../components/NextStepBand';
import { PageHero } from '../components/PageHero';
import { RevealBlock } from '../components/MotionPrimitives';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';
import { PROCESS_STEPS, WHY_CHOOSE_US_PILLARS } from '../data/whyAndAbout';

export function WhyChooseUsPage() {
  return (
    <>
      <SeoHead
        title="Why Choose Us – Eventent Productions in Goa"
        description="Learn how Eventent Productions plans and manages events in Goa: one point of contact, itemised written quotes, timed run sheets, and practical weather backups."
        path="/why-choose-us"
        jsonLd={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Why Choose Us', path: '/why-choose-us' },
          ]),
        ]}
      />

      <PageHero
        imageKey="tableSettingFlowers"
        eyebrow="Working standards"
        titlePrefix="Calm execution, built on"
        titleItalic="discipline"
        summary="Events feel effortless to guests only when timelines, supplier schedules, permissions, and backups are documented well before setup starts."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Why Choose Us' },
        ]}
      />

      {/* Bold numbered sections alternating light & deep-green */}
      <div>
        {WHY_CHOOSE_US_PILLARS.map((pillar, idx) => {
          const isDark = idx % 2 === 1;
          return (
            <section
              key={pillar.number}
              className={`py-16 sm:py-20 ${
                isDark
                  ? 'bg-[#0F2E27] text-[#FAF8F4]'
                  : 'bg-[#FAF8F4] text-[#1E1E1C] border-b border-[#E5E0D8]'
              }`}
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <RevealBlock>
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 lg:gap-12 items-baseline">
                    <div className="md:col-span-3">
                      <span className="font-serif text-[clamp(3rem,6vw,5rem)] leading-none text-[#B8935A] tabular-nums">
                        {pillar.number}
                      </span>
                    </div>
                    <div className="md:col-span-9 max-w-[65ch]">
                      <h2 className="font-serif text-[clamp(1.85rem,3.6vw,3rem)] leading-tight">
                        {pillar.title}
                      </h2>
                      <p
                        className={`mt-3 text-lg font-serif italic ${
                          isDark ? 'text-[#E8D5B5]' : 'text-[#0F2E27]'
                        }`}
                      >
                        {pillar.summary}
                      </p>
                      <p
                        className={`mt-4 text-base leading-relaxed ${
                          isDark ? 'text-[#FAF8F4]/80' : 'text-[#5C5952]'
                        }`}
                      >
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                </RevealBlock>
              </div>
            </section>
          );
        })}
      </div>

      {/* Process drawn as a clean timeline */}
      <section className="py-20 sm:py-28 bg-[#FAF8F4] text-[#1E1E1C]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl pb-12">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#B8935A]">
              Step-by-step timeline
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2.15rem,4.4vw,3.6rem)] leading-[1.04]">
              From enquiry to <em className="italic font-normal text-[#0F2E27]">wrap-up</em>
            </h2>
          </div>

          <div className="relative pl-8 border-l border-[#B8935A] space-y-10 max-w-3xl">
            {PROCESS_STEPS.map((item) => (
              <RevealBlock key={item.step}>
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[39px] top-1.5 w-3 h-3 rounded-full bg-[#0F2E27] border-2 border-[#B8935A]"
                  />
                  <p className="text-xs font-medium text-[#B8935A] tabular-nums">
                    Step {item.step}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl text-[#1E1E1C]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base text-[#5C5952] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      <NextStepBand
        tone="dark"
        heading="See how this process applies to your event"
        description="Browse our ten services or message us directly with your rough dates."
        relatedLabel="View all services"
        relatedTo="/services"
      />
    </>
  );
}

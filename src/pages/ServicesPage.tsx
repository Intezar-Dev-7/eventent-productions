import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { NextStepBand } from '../components/NextStepBand';
import { PageHero } from '../components/PageHero';
import { RevealBlock } from '../components/MotionPrimitives';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';
import { WhatsAppIcon } from '../components/SocialIcons';
import { StockImage } from '../components/StockImage';
import {
  SERVICE_CATEGORIES,
  getServicesByCategory,
  type ServiceCategory,
} from '../data/services';
import { buildWhatsAppEnquiryUrl } from '../data/site';

function slugifyCategory(name: ServiceCategory): string {
  return name.toLowerCase().replace(/\s+/g, '-');
}

export function ServicesPage() {
  const [activeGroup, setActiveGroup] = useState<ServiceCategory>('Celebrations');

  const jumpToCategory = (name: ServiceCategory) => {
    setActiveGroup(name);
    const el = document.getElementById(slugifyCategory(name));
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <SeoHead
        title="Event Services in Goa – Eventent Productions"
        description="Explore all ten event management services in Goa by Eventent Productions: weddings, engagements, birthday parties, corporate events, launches, live shows, exhibitions, decor, and AV."
        path="/services"
        jsonLd={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
          ]),
        ]}
      />

      <PageHero
        imageKey="tableSettingFlowers"
        eyebrow="Ten services · Three disciplines"
        titlePrefix="Events built with"
        titleItalic="precision"
        titleSuffix="across Goa"
        summary="Book full end-to-end event management or dedicated decor, lighting, and stage production for weddings, private celebrations, and corporate programmes."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services' },
        ]}
      />

      {/* Group jump strip */}
      <div className="border-b border-[#E5E0D8] bg-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2 overflow-x-auto">
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = activeGroup === category.name;
            return (
              <button
                key={category.name}
                type="button"
                onClick={() => jumpToCategory(category.name)}
                className={`whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors min-h-[40px] cursor-pointer ${
                  isActive
                    ? 'bg-[#0F2E27] text-[#FAF8F4]'
                    : 'border border-[#E5E0D8] text-[#5C5952] hover:border-[#0F2E27] hover:text-[#1E1E1C]'
                }`}
              >
                {category.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Alternating deep-green and off-white category bands with alternating image/text blocks */}
      {SERVICE_CATEGORIES.map((category, catIdx) => {
        const items = getServicesByCategory(category.name);
        const isDarkBand = catIdx === 1;
        return (
          <section
            key={category.name}
            id={slugifyCategory(category.name)}
            className={`scroll-mt-28 py-20 sm:py-28 ${
              isDarkBand
                ? 'bg-[#0F2E27] text-[#FAF8F4]'
                : 'bg-[#FAF8F4] text-[#1E1E1C]'
            }`}
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <RevealBlock>
                <div
                  className={`max-w-3xl pb-12 border-b ${
                    isDarkBand ? 'border-[#B8935A]/30' : 'border-[#E5E0D8]'
                  }`}
                >
                  <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#B8935A]">
                    0{catIdx + 1} · Category
                  </p>
                  <h2 className="mt-2 font-serif text-[clamp(2.25rem,4.8vw,4rem)] leading-[1.03]">
                    {category.name}
                  </h2>
                  <p
                    className={`mt-4 text-base leading-relaxed max-w-[65ch] ${
                      isDarkBand ? 'text-[#FAF8F4]/80' : 'text-[#5C5952]'
                    }`}
                  >
                    {category.description}
                  </p>
                </div>
              </RevealBlock>

              <div className="mt-14 space-y-20 sm:space-y-24">
                {items.map((service, idx) => {
                  const imageOnRight = idx % 2 === 1;
                  const whatsappHref = buildWhatsAppEnquiryUrl({
                    eventType: service.name,
                  });

                  return (
                    <RevealBlock key={service.slug}>
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-14 items-center">
                        <div
                          className={`md:col-span-6 ${
                            imageOnRight ? 'md:order-2' : 'md:order-1'
                          }`}
                        >
                          <Link
                            to={`/services/${service.slug}`}
                            className="group block"
                          >
                            <StockImage
                              imageKey={service.cardImage}
                              sizes="(max-width: 768px) 100vw, 50vw"
                              aspectClassName="aspect-[4/3]"
                              imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                            />
                          </Link>
                        </div>

                        <div
                          className={`md:col-span-6 ${
                            imageOnRight ? 'md:order-1' : 'md:order-2'
                          }`}
                        >
                          <p className="text-xs font-medium text-[#B8935A] tabular-nums">
                            {String(idx + 1).padStart(2, '0')} · {service.category}
                          </p>
                          <h3 className="mt-2 font-serif text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.08]">
                            <Link
                              to={`/services/${service.slug}`}
                              className="hover:text-[#B8935A] transition-colors"
                            >
                              {service.name}
                            </Link>
                          </h3>
                          <p
                            className={`mt-4 text-base leading-relaxed max-w-[60ch] ${
                              isDarkBand ? 'text-[#FAF8F4]/85' : 'text-[#5C5952]'
                            }`}
                          >
                            {service.intro}
                          </p>

                          <ul
                            className={`mt-5 space-y-1.5 text-sm ${
                              isDarkBand ? 'text-[#FAF8F4]/75' : 'text-[#5C5952]'
                            }`}
                          >
                            {service.whatWeArrange.slice(0, 3).map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 w-1.5 h-1.5 rounded-full bg-[#B8935A] shrink-0"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-7 flex flex-wrap items-center gap-3">
                            <Link
                              to={`/services/${service.slug}`}
                              className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all min-h-[44px] ${
                                isDarkBand
                                  ? 'bg-[#FAF8F4] text-[#0F2E27] hover:bg-[#E8D5B5]'
                                  : 'bg-[#0F2E27] text-[#FAF8F4] hover:bg-[#0A211C]'
                              }`}
                            >
                              <span>View service details</span>
                              <ArrowRight className="w-4 h-4" aria-hidden="true" />
                            </Link>

                            <a
                              href={whatsappHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition-all min-h-[44px] ${
                                isDarkBand
                                  ? 'border-[#B8935A]/60 text-[#FAF8F4] hover:border-[#B8935A]'
                                  : 'border-[#1E1E1C]/25 text-[#1E1E1C] hover:border-[#0F2E27]'
                              }`}
                            >
                              <WhatsAppIcon className="w-4 h-4" />
                              <span>Enquire</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </RevealBlock>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}

      <NextStepBand
        tone="light"
        heading="Not sure which services you need?"
        description="Use our interactive scene builder to pick your occasion, setting, style, and guest count before reaching out."
        relatedLabel="Open scene planner"
        relatedTo="/plan"
      />
    </>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../../data/services';
import { getImageProps } from '../../data/images';
import { RevealBlock } from '../MotionPrimitives';
import { StockImage } from '../StockImage';

export function HomeServicesShowcase() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = SERVICES[activeIndex];
  const activeImg = getImageProps(activeService.cardImage, false);

  return (
    <section className="py-20 sm:py-28 bg-[#FAF8F4] text-[#1E1E1C] border-t border-[#E5E0D8]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealBlock>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[#B8935A]/45">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#B8935A]">
                Ten disciplines
              </p>
              <h2 className="mt-2 font-serif text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.02] text-[#1E1E1C]">
                Every format, <em className="italic font-normal text-[#0F2E27]">handled</em>
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#0F2E27] hover:text-[#B8935A] transition-colors py-2 shrink-0"
            >
              <span>Explore all services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </RevealBlock>

        {/* DESKTOP: Large typographic list on left + big photo reveal on right */}
        <div className="hidden lg:grid grid-cols-12 gap-12 pt-10 items-start">
          <div className="col-span-6 divide-y divide-[#E5E0D8]">
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <RevealBlock key={service.slug} delay={Math.min(idx * 0.03, 0.2)}>
                  <Link
                    to={`/services/${service.slug}`}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    className="group flex items-baseline justify-between gap-4 py-3.5 transition-colors"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`text-xs font-medium tabular-nums transition-colors ${
                          isActive ? 'text-[#B8935A]' : 'text-[#5C5952]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`font-serif text-2xl xl:text-[26px] leading-snug transition-colors ${
                          isActive
                            ? 'text-[#0F2E27] italic'
                            : 'text-[#1E1E1C] group-hover:text-[#0F2E27]'
                        }`}
                      >
                        {service.name}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-all ${
                        isActive
                          ? 'text-[#B8935A] translate-x-0 opacity-100'
                          : 'text-[#5C5952] -translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'
                      }`}
                      aria-hidden="true"
                    />
                  </Link>
                </RevealBlock>
              );
            })}
          </div>

          <RevealBlock delay={0.12} className="col-span-6 sticky top-28">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-[#EAE4DA] border border-[#E5E0D8]">
              <motion.img
                key={activeService.slug}
                src={activeImg.src}
                srcSet={activeImg.srcSet}
                sizes="(max-width: 1024px) 100vw, 48vw"
                alt={activeImg.alt}
                decoding="async"
                referrerPolicy="no-referrer"
                initial={prefersReduced ? false : { opacity: 0.45 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-5 flex items-start justify-between gap-6">
              <div>
                <h3 className="font-serif text-2xl text-[#1E1E1C]">
                  {activeService.name}
                </h3>
                <p className="mt-1.5 text-sm text-[#5C5952] leading-relaxed max-w-md">
                  {activeService.shortSummary}
                </p>
              </div>
              <Link
                to={`/services/${activeService.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#1E1E1C]/25 px-4 py-2 text-xs font-medium text-[#1E1E1C] hover:border-[#0F2E27] hover:text-[#0F2E27] shrink-0 min-h-[40px]"
              >
                <span>Open</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </RevealBlock>
        </div>

        {/* TABLET (768px to 1023px): Clean 2-column grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:hidden gap-6 pt-10">
          {SERVICES.map((service, idx) => (
            <RevealBlock key={service.slug} delay={Math.min((idx % 2) * 0.05, 0.15)}>
              <Link
                to={`/services/${service.slug}`}
                className="group block h-full"
              >
                <StockImage
                  imageKey={service.cardImage}
                  aspectClassName="aspect-[4/3]"
                  imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="mt-3.5">
                  <p className="text-xs text-[#B8935A] font-medium tabular-nums">
                    {String(idx + 1).padStart(2, '0')} · {service.category}
                  </p>
                  <h3 className="mt-1 font-serif text-xl text-[#1E1E1C] group-hover:text-[#0F2E27] transition-colors">
                    {service.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5C5952] leading-relaxed">
                    {service.shortSummary}
                  </p>
                </div>
              </Link>
            </RevealBlock>
          ))}
        </div>

        {/* MOBILE (< 768px): Swipeable photo cards with peeking next card */}
        <RevealBlock delay={0.08}>
          <div className="md:hidden mt-8 -mx-4 px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4">
          {SERVICES.map((service, idx) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              className="snap-start shrink-0 w-[82vw] sm:w-[56vw] block group"
            >
              <StockImage
                imageKey={service.cardImage}
                aspectClassName="aspect-[4/3]"
              />
              <div className="mt-3">
                <p className="text-xs text-[#B8935A] font-medium tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-1 font-serif text-xl text-[#1E1E1C]">
                  {service.name}
                </h3>
                <p className="mt-1.5 text-sm text-[#5C5952] leading-relaxed">
                  {service.shortSummary}
                </p>
              </div>
            </Link>
          ))}
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}

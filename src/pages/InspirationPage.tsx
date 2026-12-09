import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ImageLightbox } from '../components/ImageLightbox';
import { NextStepBand } from '../components/NextStepBand';
import { PageHero } from '../components/PageHero';
import { RevealBlock } from '../components/MotionPrimitives';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';
import { StockImage } from '../components/StockImage';
import {
  INSPIRATION_GALLERY_KEYS,
  STOCK_IMAGES,
  type ImageKey,
} from '../data/images';

type FilterCategory = 'All' | 'Weddings' | 'Corporate' | 'Parties';
const FILTERS: FilterCategory[] = ['All', 'Weddings', 'Corporate', 'Parties'];

const MASONRY_ASPECTS = [
  'aspect-[4/3]',
  'aspect-[3/4]',
  'aspect-[16/10]',
  'aspect-[4/5]',
  'aspect-[4/3]',
];

export function InspirationPage() {
  const [filter, setFilter] = useState<FilterCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleKeys: ImageKey[] = useMemo(() => {
    if (filter === 'All') return INSPIRATION_GALLERY_KEYS;
    return INSPIRATION_GALLERY_KEYS.filter(
      (key) => STOCK_IMAGES[key].category === filter
    );
  }, [filter]);

  return (
    <>
      <SeoHead
        title="Event Inspiration Gallery in Goa – Eventent Productions"
        description="Browse reference settings and styles for weddings, corporate events, and private parties in Goa."
        path="/inspiration"
        jsonLd={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Inspiration', path: '/inspiration' },
          ]),
        ]}
      />

      <PageHero
        imageKey="weddingBeachArch"
        eyebrow="Gallery"
        titlePrefix="Ideas &"
        titleItalic="styles"
        titleSuffix="for Goa"
        summary="Curated coastal, garden, and indoor settings across weddings, corporate events, and private parties."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Inspiration' },
        ]}
      />

      <section className="py-14 sm:py-20 bg-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-10 border-b border-[#E5E0D8]">
            <div
              role="tablist"
              aria-label="Filter inspiration images"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-[#F3EFE8] border border-[#E5E0D8] self-start"
            >
              {FILTERS.map((item) => {
                const isActive = filter === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setFilter(item);
                      setLightboxIndex(null);
                    }}
                    className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors min-h-[40px] cursor-pointer ${
                      isActive ? 'text-[#FAF8F4]' : 'text-[#5C5952] hover:text-[#1E1E1C]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="inspiration-filter-pill"
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-0 rounded-full bg-[#0F2E27]"
                      />
                    )}
                    <span className="relative z-10">{item}</span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-[#5C5952] tabular-nums">
              {visibleKeys.length} styles · Tap to enlarge
            </p>
          </div>

          {/* CSS columns masonry layout */}
          <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {visibleKeys.map((key, idx) => {
              const asset = STOCK_IMAGES[key];
              const aspectClass = MASONRY_ASPECTS[idx % MASONRY_ASPECTS.length];
              return (
                <RevealBlock key={key} delay={Math.min((idx % 3) * 0.04, 0.12)} className="break-inside-avoid">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="group block w-full text-left cursor-pointer"
                  >
                    <StockImage
                      imageKey={key}
                      aspectClassName={aspectClass}
                      imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="mt-2.5 flex items-baseline justify-between gap-3">
                      <p className="text-sm text-[#1E1E1C] group-hover:text-[#0F2E27] transition-colors">
                        {asset.caption}
                      </p>
                      <span className="text-xs text-[#B8935A] font-medium shrink-0">
                        {asset.category}
                      </span>
                    </div>
                  </button>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      <NextStepBand
        tone="light"
        heading="Ready to pair a setting with your guest count?"
        description="Step through our interactive planner to send your preferred mood and setting directly on WhatsApp."
        relatedLabel="Plan your event"
        relatedTo="/plan"
      />

      <ImageLightbox
        imageKeys={visibleKeys}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}

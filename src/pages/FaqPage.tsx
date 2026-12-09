import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Accordion } from '../components/Accordion';
import { NextStepBand } from '../components/NextStepBand';
import { PageHero } from '../components/PageHero';
import { RevealBlock } from '../components/MotionPrimitives';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';
import { FAQ_CATEGORIES, type FaqCategory } from '../data/faq';

type TabValue = 'all' | FaqCategory['id'];

export function FaqPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<TabValue>('all');

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_CATEGORIES.flatMap((category) =>
      category.items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      }))
    ),
  };

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return FAQ_CATEGORIES.filter((cat) => activeTab === 'all' || cat.id === activeTab)
      .map((cat) => {
        if (!query) return cat;
        return {
          ...cat,
          items: cat.items.filter(
            (item) =>
              item.question.toLowerCase().includes(query) ||
              item.answer.toLowerCase().includes(query)
          ),
        };
      })
      .filter((cat) => cat.items.length > 0);
  }, [searchQuery, activeTab]);

  return (
    <>
      <SeoHead
        title="Frequently Asked Questions – Eventent Productions Goa"
        description="Answers to common questions about booking Eventent Productions, itemised quotes, payments, permits, rain backup plans, and event-day management in Goa."
        path="/faq"
        jsonLd={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'FAQ', path: '/faq' },
          ]),
          faqSchema,
        ]}
      />

      <PageHero
        imageKey="corporateMeeting"
        eyebrow="Frequently asked questions"
        titlePrefix="Clear answers,"
        titleItalic="confirmed"
        titleSuffix="in writing"
        summary="Everything about booking timelines, itemised quotes, payment schedules, Goa permissions, weather backups, and outstation planning."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'FAQ' },
        ]}
      />

      <section className="py-14 sm:py-20 bg-[#FAF8F4]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Search box & Category Tabs */}
          <div className="space-y-5 pb-10 border-b border-[#E5E0D8]">
            <div className="relative max-w-xl">
              <label htmlFor="faq-search" className="sr-only">
                Search frequently asked questions
              </label>
              <Search
                className="w-4 h-4 text-[#5C5952] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="faq-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions (e.g. rain plan, quote, advance, Goa)..."
                className="w-full rounded-full border border-[#E5E0D8] bg-[#FAF8F4] pl-11 pr-5 py-3 text-base text-[#1E1E1C] placeholder:text-[#8A857C] focus:border-[#0F2E27] focus:outline-none min-h-[48px]"
              />
            </div>

            <div
              role="tablist"
              aria-label="FAQ categories"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-[#F3EFE8] border border-[#E5E0D8]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'all'}
                onClick={() => setActiveTab('all')}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-colors min-h-[40px] cursor-pointer ${
                  activeTab === 'all'
                    ? 'bg-[#0F2E27] text-[#FAF8F4]'
                    : 'text-[#5C5952] hover:text-[#1E1E1C]'
                }`}
              >
                All
              </button>
              {FAQ_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === category.id}
                  onClick={() => setActiveTab(category.id)}
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-colors min-h-[40px] cursor-pointer ${
                    activeTab === category.id
                      ? 'bg-[#0F2E27] text-[#FAF8F4]'
                      : 'text-[#5C5952] hover:text-[#1E1E1C]'
                  }`}
                >
                  {category.title}
                </button>
              ))}
            </div>
          </div>

          {filteredCategories.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-serif text-2xl text-[#1E1E1C]">
                No matching questions found
              </p>
              <p className="mt-2 text-sm text-[#5C5952]">
                Try clearing your search or send your question straight to us on WhatsApp.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveTab('all');
                }}
                className="mt-5 rounded-full border border-[#1E1E1C]/25 px-5 py-2.5 text-sm font-medium text-[#1E1E1C] hover:border-[#0F2E27] min-h-[44px] cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#E5E0D8]">
              {filteredCategories.map((category, idx) => (
                <section key={category.id} className="py-12 sm:py-14">
                  <RevealBlock delay={Math.min(idx * 0.05, 0.15)}>
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
                      <div className="md:col-span-4">
                        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#B8935A]">
                          Category
                        </p>
                        <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl text-[#1E1E1C]">
                          {category.title}
                        </h2>
                        <p className="mt-2 text-sm text-[#5C5952] leading-relaxed">
                          {category.description}
                        </p>
                      </div>
                      <div className="md:col-span-8">
                        <Accordion
                          items={category.items}
                          defaultOpenId={
                            category.id === 'booking' && !searchQuery
                              ? category.items[0]?.id
                              : undefined
                          }
                        />
                      </div>
                    </div>
                  </RevealBlock>
                </section>
              ))}
            </div>
          )}
        </div>
      </section>

      <NextStepBand
        tone="light"
        heading="Still have a specific question?"
        description="Send your question through our two-step contact form or message Eventent Productions directly on WhatsApp."
        relatedLabel="Go to contact page"
        relatedTo="/contact"
      />
    </>
  );
}

import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { NextStepBand } from '../components/NextStepBand';
import { PageHero } from '../components/PageHero';
import { RevealBlock } from '../components/MotionPrimitives';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';
import { StockImage } from '../components/StockImage';
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  formatReadableDate,
  type BlogCategory,
} from '../data/blog';

export function BlogListPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogCategory>('All');

  const filteredPosts = useMemo(() => {
    if (selectedCategory === 'All') return BLOG_POSTS;
    return BLOG_POSTS.filter((post) => post.category === selectedCategory);
  }, [selectedCategory]);

  const featuredPost = selectedCategory === 'All' ? filteredPosts[0] : undefined;
  const gridPosts =
    selectedCategory === 'All' ? filteredPosts.slice(1) : filteredPosts;

  return (
    <>
      <SeoHead
        title="Goa Event & Wedding Planning Blog – Eventent Productions"
        description="Practical guides for planning destination weddings, beach permissions, music timings, corporate offsites, and birthday parties in Goa."
        path="/blog"
        jsonLd={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
          ]),
        ]}
      />

      <PageHero
        imageKey="outdoorFineDining"
        eyebrow="Planning journal"
        titlePrefix="Guides for"
        titleItalic="planning"
        titleSuffix="in Goa"
        summary="Clear answers on coastal permits, outdoor music timings, seasonal weather, destination wedding timelines, corporate offsites, and choosing an event partner."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Blog' },
        ]}
      />

      <section className="py-14 sm:py-20 bg-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-10 border-b border-[#E5E0D8]">
            <div
              role="tablist"
              aria-label="Filter articles by category"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-[#F3EFE8] border border-[#E5E0D8] self-start"
            >
              {BLOG_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-colors min-h-[40px] cursor-pointer ${
                    selectedCategory === category
                      ? 'bg-[#0F2E27] text-[#FAF8F4]'
                      : 'text-[#5C5952] hover:text-[#1E1E1C]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <p className="text-xs text-[#5C5952] tabular-nums">
              {filteredPosts.length} articles
            </p>
          </div>

          {/* Magazine featured story */}
          {featuredPost && (
            <RevealBlock>
              <article className="py-12 border-b border-[#E5E0D8]">
                <Link
                  to={`/blog/${featuredPost.slug}`}
                  className="group grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-8 lg:gap-12 items-center"
                >
                  <div className="md:col-span-6 lg:col-span-7">
                    <StockImage
                      imageKey={featuredPost.imageKey}
                      preferHighRes
                      sizes="(max-width: 768px) 100vw, 55vw"
                      aspectClassName="aspect-[16/10]"
                      imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="md:col-span-6 lg:col-span-5">
                    <p className="text-xs text-[#5C5952]">
                      <span className="text-[#B8935A] font-medium">
                        Featured · {featuredPost.category}
                      </span>{' '}
                      · {formatReadableDate(featuredPost.publishedAt)}
                    </p>
                    <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.08] text-[#1E1E1C] group-hover:text-[#0F2E27] transition-colors">
                      <span className="link-underline">{featuredPost.title}</span>
                    </h2>
                    <p className="mt-4 text-base text-[#5C5952] leading-relaxed">
                      {featuredPost.excerpt}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#0F2E27]">
                      <span>Read full guide</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </article>
            </RevealBlock>
          )}

          {/* Editorial multi-column grid */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {gridPosts.map((post, idx) => (
              <RevealBlock key={post.slug} delay={Math.min(idx * 0.04, 0.2)}>
                <article className="h-full flex flex-col">
                  <Link to={`/blog/${post.slug}`} className="group block">
                    <StockImage
                      imageKey={post.imageKey}
                      aspectClassName="aspect-[4/3]"
                      imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="mt-4">
                      <p className="text-xs text-[#5C5952]">
                        <span className="text-[#B8935A] font-medium">
                          {post.category}
                        </span>{' '}
                        · {formatReadableDate(post.publishedAt)} ·{' '}
                        {post.readingMinutes} min read
                      </p>
                      <h2 className="mt-1.5 font-serif text-xl text-[#1E1E1C] group-hover:text-[#0F2E27] transition-colors">
                        <span className="link-underline">{post.title}</span>
                      </h2>
                      <p className="mt-2 text-sm text-[#5C5952] leading-relaxed">
                        {post.excerpt}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#0F2E27]">
                        <span>Read guide</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      <NextStepBand
        tone="light"
        heading="Ready to plan around real dates in Goa?"
        description="Build your event outline in our scene planner or message us directly on WhatsApp."
        relatedLabel="Plan your event"
        relatedTo="/plan"
      />
    </>
  );
}

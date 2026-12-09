import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion, useScroll } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { NextStepBand } from '../components/NextStepBand';
import { PageHero } from '../components/PageHero';
import { RevealBlock } from '../components/MotionPrimitives';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';
import { WhatsAppIcon } from '../components/SocialIcons';
import { StockImage } from '../components/StockImage';
import {
  formatReadableDate,
  getBlogPostBySlug,
  getRelatedBlogPosts,
} from '../data/blog';
import { getImageProps } from '../data/images';
import { getServiceBySlug } from '../data/services';
import { SITE_CONFIG, SITE_URL, buildWhatsAppEnquiryUrl } from '../data/site';

export function BlogArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPostBySlug(slug) : undefined;
  const articleRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: articleRef,
    offset: ['start start', 'end end'],
  });

  if (!post) {
    return (
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-32 pb-24">
        <SeoHead
          title="Article Not Found – Eventent Productions"
          description="The requested planning guide could not be found."
          path={`/blog/${slug ?? ''}`}
        />
        <h1 className="font-serif text-4xl text-[#1E1E1C]">Article not found</h1>
        <p className="mt-3 text-base text-[#5C5952]">
          Browse our full collection of Goa event and wedding planning articles.
        </p>
        <Link
          to="/blog"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0F2E27] px-6 py-3 text-sm font-medium text-[#FAF8F4]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to blog</span>
        </Link>
      </div>
    );
  }

  const relatedService = getServiceBySlug(post.serviceSlug);
  const relatedPosts = getRelatedBlogPosts(post, 3);
  const imageMeta = getImageProps(post.imageKey, true);
  const whatsappHref = buildWhatsAppEnquiryUrl({
    eventType: relatedService?.name,
    details: `Enquiring after reading: ${post.title}`,
  });

  const blogPostingSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.seoDescription,
    image: imageMeta.src,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      '@type': 'Organization',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      url: SITE_URL,
    },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };

  const titleWords = post.title.split(' ');
  const lastWord = titleWords.pop() ?? '';
  const prefixWords = titleWords.join(' ');

  return (
    <>
      <SeoHead
        title={post.seoTitle}
        description={post.seoDescription}
        path={`/blog/${post.slug}`}
        ogType="article"
        ogImage={imageMeta.src}
        jsonLd={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          blogPostingSchema,
        ]}
      />

      {/* Reading progress bar */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
          className="fixed top-0 left-0 right-0 h-[3px] bg-[#B8935A] z-50"
        />
      )}

      <article ref={articleRef}>
        <PageHero
          imageKey={post.imageKey}
          eyebrow={`${post.category} · By ${post.author}`}
          titlePrefix={prefixWords}
          titleItalic={lastWord}
          summary={`Published ${formatReadableDate(
            post.publishedAt
          )} · Last updated ${formatReadableDate(post.updatedAt)} · ${
            post.readingMinutes
          } min read`}
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Blog', to: '/blog' },
            { label: post.title },
          ]}
        />

        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Sticky Table of contents + related service */}
            <aside className="md:col-span-4 md:sticky md:top-24 lg:top-28 space-y-6">
              {post.headings.length > 0 && (
                <nav
                  aria-label="Table of contents"
                  className="border border-[#E5E0D8] rounded-[4px] bg-[#F5F1EA] p-5"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B8935A] mb-3">
                    In this guide
                  </p>
                  <ul className="space-y-2 text-sm">
                    {post.headings.map((h) => (
                      <li key={h.id}>
                        <a
                          href={`#${h.id}`}
                          className="text-[#1E1E1C] hover:text-[#0F2E27] hover:underline leading-snug inline-block py-0.5"
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}

              <div className="border border-[#B8935A]/45 rounded-[4px] bg-[#0F2E27] text-[#FAF8F4] p-5 space-y-4">
                {relatedService && (
                  <div>
                    <p className="text-xs text-[#B8935A] uppercase tracking-wider">
                      Matching service
                    </p>
                    <Link
                      to={`/services/${relatedService.slug}`}
                      className="mt-1 inline-flex items-center gap-1.5 font-serif text-xl text-[#FAF8F4] hover:text-[#E8D5B5] transition-colors"
                    >
                      <span>{relatedService.name} in Goa</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                )}

                <div className="pt-3 border-t border-[#FAF8F4]/15">
                  <p className="text-sm text-[#FAF8F4]/80 mb-3">
                    Planning in Goa and want to confirm dates or practical details?
                  </p>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#FAF8F4] px-5 py-3 text-sm font-medium text-[#0F2E27] hover:bg-[#E8D5B5] transition-colors min-h-[44px]"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            </aside>

            {/* Highlighted Short Answer + Article Body */}
            <div className="md:col-span-8 max-w-[68ch]">
              <RevealBlock>
                <div className="mb-8 rounded-[4px] bg-[#F3EFE8] border-t-2 border-[#B8935A] p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8935A]">
                    Short answer
                  </p>
                  <p className="mt-2 font-serif text-lg sm:text-xl text-[#1E1E1C] leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </RevealBlock>

              <RevealBlock delay={0.08}>
                <div
                  className="article-prose text-base"
                  dangerouslySetInnerHTML={{ __html: post.html }}
                />
              </RevealBlock>
            </div>
          </div>

          {/* Related Articles */}
          <section className="mt-16 pt-12 border-t border-[#E5E0D8]">
            <RevealBlock>
              <div className="flex items-center justify-between gap-4 mb-8">
                <h2 className="font-serif text-2xl sm:text-3xl text-[#1E1E1C]">
                  Related planning guides
                </h2>
                <Link
                  to="/blog"
                  className="text-sm font-medium text-[#0F2E27] hover:text-[#B8935A] hover:underline"
                >
                  All articles
                </Link>
              </div>
            </RevealBlock>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((rel, idx) => (
                <RevealBlock key={rel.slug} delay={Math.min(idx * 0.06, 0.18)}>
                  <Link
                    to={`/blog/${rel.slug}`}
                    className="group block"
                  >
                    <StockImage
                      imageKey={rel.imageKey}
                      aspectClassName="aspect-[4/3]"
                      imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <p className="mt-3 text-xs text-[#5C5952]">
                      <span className="text-[#B8935A] font-medium">
                        {rel.category}
                      </span>{' '}
                      · {formatReadableDate(rel.publishedAt)}
                    </p>
                    <h3 className="mt-1 font-serif text-lg text-[#1E1E1C] group-hover:text-[#0F2E27] transition-colors">
                      {rel.title}
                    </h3>
                  </Link>
                </RevealBlock>
              ))}
            </div>
          </section>
        </div>
      </article>

      <NextStepBand
        tone="light"
        heading="Discuss your event timeline in Goa"
        description="Speak directly with Eventent Productions on WhatsApp or review our services."
        relatedLabel={relatedService ? `View ${relatedService.name}` : 'All services'}
        relatedTo={relatedService ? `/services/${relatedService.slug}` : '/services'}
        whatsappEventType={relatedService?.name}
      />
    </>
  );
}

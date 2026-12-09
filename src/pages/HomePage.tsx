import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Phone } from 'lucide-react';
import { OpeningCurtain } from '../components/OpeningCurtain';
import { RevealBlock } from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';
import { WhatsAppIcon } from '../components/SocialIcons';
import { StockImage } from '../components/StockImage';
import { TentDivider } from '../components/TentMotif';
import { DayWithEventent } from '../components/home/DayWithEventent';
import { HomeServicesShowcase } from '../components/home/HomeServicesShowcase';
import { HomeMiniPlanner } from '../components/home/HomeMiniPlanner';
import { HowWeWorkScroll } from '../components/home/HowWeWorkScroll';
import { OppositeGalleryRows } from '../components/home/OppositeGalleryRows';
import { BLOG_POSTS, formatReadableDate } from '../data/blog';
import { getImageProps, type ImageKey } from '../data/images';
import { SITE_CONFIG, SITE_URL, buildWhatsAppEnquiryUrl } from '../data/site';

const HERO_SLIDES: { key: ImageKey; label: string }[] = [
  { key: 'heroDarkWedding', label: 'Evening wedding reception and sparkler exit' },
  { key: 'heroDarkBirthday', label: 'Nighttime birthday party celebration' },
  { key: 'heroDarkConcert', label: 'Live concert stage lighting and festival crowd' },
  { key: 'heroDarkCorporate', label: 'Dark auditorium corporate conference stage' },
];

const HERO_HEADLINE_WORDS: { text: string; italic?: boolean }[] = [
  { text: 'Celebrations,' },
  { text: 'produced', italic: true },
  { text: 'to' },
  { text: 'the' },
  { text: 'last' },
  { text: 'detail.' },
];

const MARQUEE_WORDS = [
  'Weddings',
  'Launches',
  'Concerts',
  'Birthdays',
  'Offsites',
  'Proposals',
];

const SLIDE_DURATION_MS = 6000;

export function HomePage() {
  const prefersReduced = useReducedMotion();
  const [slideIndex, setSlideIndex] = useState(0);
  const [maskExpanded, setMaskExpanded] = useState(true);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  // Auto-advance hero slideshow every 6 seconds
  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  const latestPosts = BLOG_POSTS.slice(0, 3);
  const leadPost = latestPosts[0];
  const secondaryPosts = latestPosts.slice(1);
  const whatsappHref = buildWhatsAppEnquiryUrl();
  const closingImage = getImageProps('weddingBeachArch', true);

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE_CONFIG.brandName,
    description: `${SITE_CONFIG.tagline}. Event planning and management company in Goa for weddings, private celebrations, corporate events, and stage production.`,
    url: SITE_URL,
    telephone: SITE_CONFIG.phoneDisplay,
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Goa, India',
    },
  };

  return (
    <>
      <SeoHead
        title="Eventent Productions – Event Management Company in Goa"
        description="Event planning and management in Goa by Eventent Productions. For that Perfect and Memorable Celebration across weddings, corporate events, and private parties."
        path="/"
        jsonLd={[localBusinessSchema]}
      />

      <OpeningCurtain
        onPrepareMask={() => setMaskExpanded(false)}
        onStartReveal={() => setMaskExpanded(true)}
      />

      {/* 1. CINEMATIC FULL-SCREEN HERO */}
      <section className="relative min-h-dvh flex flex-col justify-end overflow-hidden bg-[#0F2E27] text-[#FAF8F4]">
        {/* Tent-shaped expanding clip-path mask revealing slideshow */}
        <motion.div
          initial={false}
          animate={{
            clipPath:
              !hasMounted || prefersReduced || maskExpanded
                ? 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)'
                : 'polygon(50% 14%, 82% 88%, 18% 88%)',
          }}
          transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <AnimatePresence initial={false} mode="sync">
            {HERO_SLIDES.map((slide, idx) => {
              if (idx !== slideIndex) return null;
              const img = getImageProps(slide.key, true);
              return (
                <motion.div
                  key={slide.key}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.1, ease: 'easeInOut' }}
                  className="absolute inset-0"
                >
                  <motion.img
                    src={img.src}
                    srcSet={img.srcSet}
                    sizes="100vw"
                    alt={img.alt}
                    loading="eager"
                    decoding="sync"
                    referrerPolicy="no-referrer"
                    initial={prefersReduced ? { scale: 1 } : { scale: 1 }}
                    animate={prefersReduced ? { scale: 1 } : { scale: 1.06 }}
                    transition={{ duration: 6.2, ease: 'linear' }}
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Dark readable gradient scrim */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#091A16]/88 via-[#091A16]/35 to-[#091A16]/45"
          />
        </motion.div>

        {/* Center / Bottom Hero Headline */}
        <div className="relative z-10 mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8 pt-28 md:pt-32 pb-24 sm:pb-16 md:pr-20 lg:pb-20">
          <div className="max-w-5xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#B8935A]">
              Event management in Goa
            </p>

            <h1 className="mt-3 font-serif text-[clamp(2.35rem,7.8vw,7.25rem)] leading-[0.98] text-[#FAF8F4]">
              {HERO_HEADLINE_WORDS.map((word, idx) => (
                <motion.span
                  key={`${word.text}-${idx}`}
                  initial={
                    hasMounted && !prefersReduced
                      ? { opacity: 0, y: 16 }
                      : false
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: hasMounted ? 0.15 + idx * 0.08 : 0,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`inline-block mr-[0.22em] ${
                    word.italic ? 'italic font-normal text-[#E8D5B5]' : ''
                  }`}
                >
                  {word.text}
                </motion.span>
              ))}
            </h1>

            <p className="mt-4 font-serif text-lg sm:text-xl text-[#FAF8F4]/90">
              {SITE_CONFIG.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* 2. MOVING STRIP OF OUTLINED WORDS */}
      <section
        aria-label="Event categories"
        className="py-7 sm:py-10 bg-[#FAF8F4] border-b border-[#E5E0D8] overflow-hidden"
      >
        <div className="flex w-max animate-marquee">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex items-center gap-8 sm:gap-12 pr-8 sm:pr-12"
            >
              {MARQUEE_WORDS.map((word) => (
                <span
                  key={`${dup}-${word}`}
                  className="inline-flex items-center gap-8 sm:gap-12 font-serif text-[clamp(2.5rem,5.5vw,5rem)] leading-none marquee-outline select-none whitespace-nowrap"
                >
                  <span>{word}</span>
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full bg-[#B8935A]/60"
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 3. "A DAY WITH EVENTENT" PINNED SCROLL CENTREPIECE */}
      <DayWithEventent />

      {/* 4. SERVICES SHOWCASE */}
      <HomeServicesShowcase />

      {/* 5. TRY THE PLANNER (LIVE MINI PREVIEW) */}
      <HomeMiniPlanner />

      {/* 6. HOW WE WORK (DEEP GREEN + SELF-DRAWING BRASS LINE) */}
      <HowWeWorkScroll />

      {/* 7. INSPIRATION GALLERY (OPPOSITE SCROLL ROWS) */}
      <OppositeGalleryRows />

      {/* 8. BLOG (MAGAZINE LAYOUT: ONE LARGE, TWO SMALL) */}
      <section className="py-20 sm:py-28 bg-[#FAF8F4] text-[#1E1E1C]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <TentDivider tone="light" className="mb-12" />

          <RevealBlock>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#B8935A]">
                  Planning journal
                </p>
                <h2 className="mt-2 font-serif text-[clamp(2.25rem,5vw,4rem)] leading-[1.03] text-[#1E1E1C]">
                  Notes from <em className="italic font-normal text-[#0F2E27]">Goa</em>
                </h2>
              </div>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#0F2E27] hover:text-[#B8935A] transition-colors py-2 shrink-0"
              >
                <span>Read all planning guides</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Lead large article */}
            {leadPost && (
              <RevealBlock delay={0.05} className="md:col-span-6 lg:col-span-7">
                <article>
                  <Link to={`/blog/${leadPost.slug}`} className="group block">
                    <StockImage
                      imageKey={leadPost.imageKey}
                      preferHighRes
                      sizes="(max-width: 768px) 100vw, 55vw"
                      aspectClassName="aspect-[16/11]"
                      imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="mt-5">
                      <p className="text-xs text-[#5C5952]">
                        <span className="text-[#B8935A] font-medium">
                          {leadPost.category}
                        </span>{' '}
                        · {formatReadableDate(leadPost.publishedAt)} ·{' '}
                        {leadPost.readingMinutes} min read
                      </p>
                      <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-[#1E1E1C] group-hover:text-[#0F2E27] transition-colors leading-tight">
                        <span className="link-underline">{leadPost.title}</span>
                      </h3>
                      <p className="mt-3 text-base text-[#5C5952] leading-relaxed max-w-[60ch]">
                        {leadPost.excerpt}
                      </p>
                    </div>
                  </Link>
                </article>
              </RevealBlock>
            )}

            {/* Two stacked smaller articles */}
            <div className="md:col-span-6 lg:col-span-5 space-y-8 md:border-l md:border-[#E5E0D8] md:pl-7 lg:pl-8">
              {secondaryPosts.map((post, idx) => (
                <RevealBlock
                  key={post.slug}
                  delay={0.12 + idx * 0.08}
                  className="pb-8 border-b border-[#E5E0D8] last:border-b-0 last:pb-0"
                >
                  <article>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="group grid grid-cols-12 gap-4 items-start"
                    >
                      <div className="col-span-5">
                        <StockImage
                          imageKey={post.imageKey}
                          aspectClassName="aspect-[4/3]"
                          imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="col-span-7">
                        <p className="text-[11px] text-[#5C5952]">
                          <span className="text-[#B8935A] font-medium">
                            {post.category}
                          </span>{' '}
                          · {formatReadableDate(post.publishedAt)}
                        </p>
                        <h3 className="mt-1 font-serif text-lg sm:text-xl text-[#1E1E1C] group-hover:text-[#0F2E27] leading-snug">
                          {post.title}
                        </h3>
                        <p className="mt-1.5 text-xs text-[#5C5952] line-clamp-2 leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>
                    </Link>
                  </article>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. CLOSING FULL-SCREEN CALL TO ACTION */}
      <section className="relative min-h-[82dvh] flex items-center overflow-hidden bg-[#0F2E27] text-[#FAF8F4]">
        <img
          src={closingImage.src}
          srcSet={closingImage.srcSet}
          sizes="100vw"
          alt={closingImage.alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#091A16]/90 via-[#0F2E27]/65 to-[#091A16]/60"
        />

        <div className="relative z-10 mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8 py-20">
          <RevealBlock>
            <div className="max-w-4xl">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#B8935A]">
                Begin planning
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.5rem,8vw,7.5rem)] leading-[0.98] text-[#FAF8F4]">
                Tell us the <em className="italic font-normal text-[#E8D5B5]">date.</em>
              </h2>
              <p className="mt-5 text-base sm:text-lg text-[#FAF8F4]/85 max-w-[55ch] leading-relaxed">
                Message Eventent Productions on WhatsApp or call us directly to discuss venues, timelines, and an itemised written quote for your event in Goa.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FAF8F4] px-7 py-4 text-sm font-medium text-[#0F2E27] hover:bg-[#E8D5B5] active:scale-[0.98] transition-all min-h-[50px]"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Enquire on WhatsApp</span>
                </a>

                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B8935A]/65 bg-[#091A16]/35 px-6 py-4 text-sm font-medium text-[#FAF8F4] hover:border-[#B8935A] hover:bg-[#091A16]/55 active:scale-[0.98] transition-all min-h-[50px]"
                >
                  <Phone className="w-4 h-4 text-[#B8935A] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>
    </>
  );
}

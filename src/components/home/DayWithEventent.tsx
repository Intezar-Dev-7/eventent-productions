import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { getImageProps, type ImageKey } from '../../data/images';
import { TentMark } from '../TentMotif';

interface DayChapter {
  id: string;
  timeLabel: string;
  title: string;
  subtitle: string;
  description: string;
  imageKey: ImageKey;
}

const CHAPTERS: DayChapter[] = [
  {
    id: 'morning',
    timeLabel: '9:00 am',
    title: 'Morning',
    subtitle: 'Haldi and welcome',
    description:
      'Shaded garden lawns, brass accents, fresh marigold garlands, and quiet arrival hospitality as guests settle in.',
    imageKey: 'outdoorFineDining',
  },
  {
    id: 'sunset',
    timeLabel: '5:45 pm',
    title: 'Sunset',
    subtitle: 'The ceremony',
    description:
      'Coastal light along the shore, floral aisle styling timed for golden hour, and crisp ceremony sound over sea breeze.',
    imageKey: 'engagementCoupleSunset',
  },
  {
    id: 'night',
    timeLabel: '11:00 pm',
    title: 'Night',
    subtitle: 'The party',
    description:
      'Warm festoon canopies, dining under tree light, stage sound and lighting cues, and smooth transitions into indoor after-hours.',
    imageKey: 'partyBuntingLights',
  },
];

function formatClockFromMinutes(totalMinutes: number): string {
  const rounded = Math.round(totalMinutes / 15) * 15;
  const clamped = Math.max(9 * 60, Math.min(23 * 60, rounded));
  const hours24 = Math.floor(clamped / 60);
  const mins = clamped % 60;
  const suffix = hours24 >= 12 ? 'pm' : 'am';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${hours12}:${String(mins).padStart(2, '0')} ${suffix}`;
}

export function DayWithEventent() {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const clockRef = useRef<HTMLParagraphElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const minutes = 9 * 60 + v * (14 * 60);
    const nextClock = formatClockFromMinutes(minutes);
    if (clockRef.current && clockRef.current.textContent !== nextClock) {
      clockRef.current.textContent = nextClock;
    }

    const nextIndex = v < 0.3 ? 0 : v < 0.68 ? 1 : 2;
    setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
  });

  // Clean editorial tint shifts without muddy khaki midtones
  const bgColor = useTransform(
    scrollYProgress,
    [0, 0.24, 0.34, 0.62, 0.72, 1],
    ['#FAF8F4', '#F3EAD9', '#3B1E18', '#291411', '#0D2620', '#071713']
  );

  // GPU-composited opacity crossfades
  const opacity2 = useTransform(scrollYProgress, [0.22, 0.36], [0, 1]);
  const opacity3 = useTransform(scrollYProgress, [0.58, 0.72], [0, 1]);

  const isLightBackdrop = activeIndex === 0;
  const isSunsetBackdrop = activeIndex === 1;

  const accentColor = isLightBackdrop
    ? 'text-[#8E6A32]'
    : isSunsetBackdrop
    ? 'text-[#F4D5A1]'
    : 'text-[#D9B273]';

  const subtitleItalicColor = isLightBackdrop
    ? 'text-[#0F2E27]'
    : isSunsetBackdrop
    ? 'text-[#F4D5A1]'
    : 'text-[#E8D5B5]';

  const borderTone = isLightBackdrop
    ? 'border-[#8E6A32]/30'
    : isSunsetBackdrop
    ? 'border-[#F4D5A1]/30'
    : 'border-[#B8935A]/35';

  if (prefersReduced) {
    return (
      <section className="py-20 sm:py-28 bg-[#FAF8F4] text-[#1E1E1C] border-t border-[#E5E0D8]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8E6A32]">
              A day with Eventent
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.25rem,5vw,4rem)] leading-[1.04]">
              From morning welcome to <em className="italic font-normal">late-night</em> lights
            </h2>
          </div>

          <div className="space-y-10">
            {CHAPTERS.map((chapter) => {
              const img = getImageProps(chapter.imageKey, false);
              return (
                <div
                  key={chapter.id}
                  className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center border-t border-[#E5E0D8] pt-8"
                >
                  <div className="md:col-span-5">
                    <p className="text-xs font-medium text-[#8E6A32] tabular-nums">
                      {chapter.timeLabel}
                    </p>
                    <h3 className="mt-1 font-serif text-3xl text-[#1E1E1C]">
                      {chapter.title} ·{' '}
                      <em className="italic font-normal text-[#0F2E27]">
                        {chapter.subtitle}
                      </em>
                    </h3>
                    <p className="mt-3 text-base text-[#5C5952] leading-relaxed">
                      {chapter.description}
                    </p>
                  </div>
                  <div className="md:col-span-7 relative rounded-3xl overflow-hidden aspect-[16/10] bg-[#EAE4DA]">
                    <img
                      src={img.src}
                      srcSet={img.srcSet}
                      sizes="(max-width: 768px) 100vw, 58vw"
                      alt={img.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  const img1 = getImageProps(CHAPTERS[0].imageKey, false);
  const img2 = getImageProps(CHAPTERS[1].imageKey, false);
  const img3 = getImageProps(CHAPTERS[2].imageKey, false);
  const current = CHAPTERS[activeIndex];

  return (
    <section
      ref={containerRef}
      aria-label="A day with Eventent"
      className="relative h-[240vh]"
    >
      <motion.div
        style={{ backgroundColor: bgColor }}
        data-nav-dark={isLightBackdrop ? 'false' : 'true'}
        className="sticky top-0 h-dvh w-full overflow-hidden flex items-center"
      >
        <div className="mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8 pt-16 md:pt-24 pb-8">
          {/* Header & live advancing clock */}
          <div className={`flex items-end justify-between gap-4 pb-5 md:pb-6 border-b ${borderTone}`}>
            <div>
              <div
                className={`flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase transition-colors duration-300 ${accentColor}`}
              >
                <TentMark className="w-4 h-3.5" />
                <span>A day with Eventent</span>
              </div>
              <motion.h2
                key={current.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className={`mt-2 font-serif text-[clamp(1.85rem,4.4vw,3.75rem)] leading-[1.03] transition-colors duration-300 ${
                  isLightBackdrop ? 'text-[#1E1E1C]' : 'text-[#FAF8F4]'
                }`}
              >
                {current.title}:{' '}
                <em className={`italic font-normal ${subtitleItalicColor}`}>
                  {current.subtitle}
                </em>
              </motion.h2>
            </div>

            <div className="text-right shrink-0">
              <p
                className={`text-[11px] uppercase tracking-[0.16em] transition-colors duration-300 ${
                  isLightBackdrop ? 'text-[#5C5952]' : 'text-[#FAF8F4]/75'
                }`}
              >
                Schedule
              </p>
              <p
                ref={clockRef}
                className={`font-serif text-2xl sm:text-4xl tabular-nums transition-colors duration-300 ${
                  isLightBackdrop ? 'text-[#0F2E27]' : 'text-[#FAF8F4]'
                }`}
              >
                9:00 am
              </p>
            </div>
          </div>

          <div className="mt-6 md:mt-7 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 lg:gap-10 items-center">
            {/* Chapter text & progress indicators */}
            <div className="md:col-span-5 lg:col-span-4 space-y-4 md:space-y-5">
              <motion.p
                key={current.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className={`text-sm sm:text-base leading-relaxed max-w-[42ch] transition-colors duration-300 ${
                  isLightBackdrop ? 'text-[#2E2D2A]' : 'text-[#FAF8F4]/90'
                }`}
              >
                {current.description}
              </motion.p>

              <div className="space-y-1.5 md:space-y-2 pt-1 md:pt-2">
                {CHAPTERS.map((chap, idx) => (
                  <div
                    key={chap.id}
                    className={`flex items-center justify-between gap-2 py-2 md:py-2.5 border-b transition-colors duration-300 ${
                      idx === activeIndex
                        ? isLightBackdrop
                          ? 'border-[#0F2E27]'
                          : 'border-[#F4D5A1]'
                        : isLightBackdrop
                        ? 'border-[#1E1E1C]/15'
                        : 'border-[#FAF8F4]/20'
                    }`}
                  >
                    <span
                      className={`text-sm font-medium transition-colors duration-300 ${
                        idx === activeIndex
                          ? isLightBackdrop
                            ? 'text-[#0F2E27]'
                            : 'text-[#FAF8F4]'
                          : isLightBackdrop
                          ? 'text-[#5C5952]'
                          : 'text-[#FAF8F4]/60'
                      }`}
                    >
                      {chap.title} — {chap.subtitle}
                    </span>
                    <span
                      className={`text-xs shrink-0 tabular-nums transition-colors duration-300 ${
                        idx === activeIndex
                          ? accentColor
                          : isLightBackdrop
                          ? 'text-[#736E64]'
                          : 'text-[#FAF8F4]/55'
                      }`}
                    >
                      {chap.timeLabel}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Layered GPU opacity crossfade photos */}
            <div className="md:col-span-7 lg:col-span-8">
              <div
                className={`relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-3xl border ${borderTone} bg-[#0F2E27] shadow-2xl`}
              >
                <img
                  src={img1.src}
                  srcSet={img1.srcSet}
                  sizes="(max-width: 768px) 100vw, 60vw"
                  alt={img1.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover"
                />

                <motion.img
                  src={img2.src}
                  srcSet={img2.srcSet}
                  sizes="(max-width: 768px) 100vw, 60vw"
                  alt={img2.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  style={{ opacity: opacity2 }}
                  className="absolute inset-0 h-full w-full object-cover will-change-[opacity] transform-gpu"
                />

                <motion.img
                  src={img3.src}
                  srcSet={img3.srcSet}
                  sizes="(max-width: 768px) 100vw, 60vw"
                  alt={img3.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  style={{ opacity: opacity3 }}
                  className="absolute inset-0 h-full w-full object-cover will-change-[opacity] transform-gpu"
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}


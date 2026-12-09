import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { INSPIRATION_GALLERY_KEYS, type ImageKey } from '../../data/images';
import { StockImage } from '../StockImage';
import { ImageLightbox } from '../ImageLightbox';
import { RevealBlock } from '../MotionPrimitives';

const ROW_ONE: { key: ImageKey; aspect: string; widthClass: string }[] = [
  { key: 'weddingBeachArch', aspect: 'aspect-[4/3]', widthClass: 'w-[68vw] sm:w-[300px] md:w-[330px] lg:w-[400px]' },
  { key: 'tableSettingFlowers', aspect: 'aspect-[3/4]', widthClass: 'w-[54vw] sm:w-[220px] md:w-[240px] lg:w-[270px]' },
  { key: 'corporateSpeakerStage', aspect: 'aspect-[16/10]', widthClass: 'w-[72vw] sm:w-[330px] md:w-[370px] lg:w-[440px]' },
  { key: 'engagementCoupleSunset', aspect: 'aspect-[4/3]', widthClass: 'w-[64vw] sm:w-[280px] md:w-[310px] lg:w-[360px]' },
  { key: 'poolsideSeating', aspect: 'aspect-[3/4]', widthClass: 'w-[54vw] sm:w-[230px] md:w-[245px] lg:w-[280px]' },
];

const ROW_TWO: { key: ImageKey; aspect: string; widthClass: string }[] = [
  { key: 'partyBackyardDinner', aspect: 'aspect-[16/10]', widthClass: 'w-[72vw] sm:w-[320px] md:w-[360px] lg:w-[430px]' },
  { key: 'flowersOnBeach', aspect: 'aspect-[4/3]', widthClass: 'w-[62vw] sm:w-[270px] md:w-[300px] lg:w-[350px]' },
  { key: 'launchLargeHall', aspect: 'aspect-[3/4]', widthClass: 'w-[54vw] sm:w-[220px] md:w-[240px] lg:w-[275px]' },
  { key: 'outdoorFineDining', aspect: 'aspect-[4/3]', widthClass: 'w-[68vw] sm:w-[300px] md:w-[330px] lg:w-[390px]' },
  { key: 'liveShowCrowd', aspect: 'aspect-[16/10]', widthClass: 'w-[70vw] sm:w-[320px] md:w-[350px] lg:w-[420px]' },
];

const ALL_GALLERY_KEYS: ImageKey[] = [
  ...ROW_ONE.map((r) => r.key),
  ...ROW_TWO.map((r) => r.key),
];

export function OppositeGalleryRows() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const xLeft = useTransform(scrollYProgress, [0, 1], ['2%', '-14%']);
  const xRight = useTransform(scrollYProgress, [0, 1], ['-14%', '2%']);

  const openPhoto = (key: ImageKey) => {
    const idx = ALL_GALLERY_KEYS.indexOf(key);
    if (idx !== -1) setLightboxIndex(idx);
  };

  return (
    <section
      ref={sectionRef}
      className="py-20 sm:py-28 bg-[#FAF8F4] text-[#1E1E1C] overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-10">
        <RevealBlock>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#B8935A]">
                Inspiration gallery
              </p>
              <h2 className="mt-2 font-serif text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.03] text-[#1E1E1C]">
                Moods &amp; <em className="italic font-normal text-[#0F2E27]">settings</em>
              </h2>
              <p className="mt-2 text-sm text-[#5C5952]">
                Coastal beaches, garden lawns, and indoor halls across Goa. Tap any frame to enlarge.
              </p>
            </div>
            <Link
              to="/inspiration"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#0F2E27] hover:text-[#B8935A] transition-colors py-2 shrink-0"
            >
              <span>Open full gallery ({INSPIRATION_GALLERY_KEYS.length})</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </RevealBlock>
      </div>

      {/* Row 1 */}
      <div className="overflow-x-auto md:overflow-hidden px-4 sm:px-6 md:px-0">
        <motion.div
          style={{ x: prefersReduced ? 0 : xLeft }}
          className="flex items-end gap-4 sm:gap-5 w-max will-change-transform transform-gpu"
        >
          {ROW_ONE.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => openPhoto(item.key)}
              className={`group shrink-0 text-left cursor-pointer ${item.widthClass}`}
            >
              <StockImage
                imageKey={item.key}
                aspectClassName={item.aspect}
                imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </button>
          ))}
        </motion.div>
      </div>

      {/* Row 2 */}
      <div className="mt-4 sm:mt-5 overflow-x-auto md:overflow-hidden px-4 sm:px-6 md:px-0">
        <motion.div
          style={{ x: prefersReduced ? 0 : xRight }}
          className="flex items-start gap-4 sm:gap-5 w-max will-change-transform transform-gpu"
        >
          {ROW_TWO.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => openPhoto(item.key)}
              className={`group shrink-0 text-left cursor-pointer ${item.widthClass}`}
            >
              <StockImage
                imageKey={item.key}
                aspectClassName={item.aspect}
                imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </button>
          ))}
        </motion.div>
      </div>

      <ImageLightbox
        imageKeys={ALL_GALLERY_KEYS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  getImageProps,
  SCENE_IMAGE_MAP,
  type SceneSetting,
  type SceneTime,
} from '../../data/images';
import { RevealBlock } from '../MotionPrimitives';

const SETTINGS: SceneSetting[] = ['Beach', 'Lawn', 'Indoor'];
const TIMES: SceneTime[] = ['Day', 'Evening'];

export function HomeMiniPlanner() {
  const prefersReduced = useReducedMotion();
  const [setting, setSetting] = useState<SceneSetting>('Beach');
  const [time, setTime] = useState<SceneTime>('Evening');

  const imageKey = SCENE_IMAGE_MAP.Wedding[setting];
  const img = getImageProps(imageKey, false);

  return (
    <section className="py-20 sm:py-28 bg-[#FAF8F4] text-[#1E1E1C] border-t border-[#E5E0D8]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          <RevealBlock className="md:col-span-5">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#B8935A]">
              Try the planner
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.15rem,4.5vw,3.6rem)] leading-[1.04] text-[#1E1E1C]">
              Preview your <em className="italic font-normal text-[#0F2E27]">setting</em> before we talk
            </h2>
            <p className="mt-4 text-base text-[#5C5952] leading-relaxed">
              Toggle the venue environment and time of day to see the mood, then build your complete outline with guest count and style.
            </p>

            <div className="mt-7 space-y-5">
              <div>
                <p className="text-xs font-medium text-[#5C5952] mb-2">Setting</p>
                <div className="grid grid-cols-3 gap-2">
                  {SETTINGS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setSetting(item)}
                      className={`px-3.5 py-2.5 rounded-[4px] text-sm font-medium border transition-colors min-h-[44px] cursor-pointer ${
                        setting === item
                          ? 'bg-[#0F2E27] text-[#FAF8F4] border-[#0F2E27]'
                          : 'bg-[#FAF8F4] text-[#1E1E1C] border-[#E5E0D8] hover:border-[#0F2E27]'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-[#5C5952] mb-2">Time of day</p>
                <div className="grid grid-cols-2 gap-2">
                  {TIMES.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTime(item)}
                      className={`px-3.5 py-2.5 rounded-[4px] text-sm font-medium border transition-colors min-h-[44px] cursor-pointer ${
                        time === item
                          ? 'bg-[#0F2E27] text-[#FAF8F4] border-[#0F2E27]'
                          : 'bg-[#FAF8F4] text-[#1E1E1C] border-[#E5E0D8] hover:border-[#0F2E27]'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8">
              <Link
                to={`/plan?setting=${encodeURIComponent(setting)}&time=${encodeURIComponent(time)}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F2E27] px-6 py-3.5 text-sm font-medium text-[#FAF8F4] hover:bg-[#0A211C] active:scale-[0.98] transition-all min-h-[48px]"
              >
                <span>Build the full plan</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.12} className="md:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#E5E0D8] bg-[#EAE4DA]">
              <motion.img
                key={imageKey}
                src={img.src}
                srcSet={img.srcSet}
                sizes="(max-width: 768px) 100vw, 58vw"
                alt={img.alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                initial={prefersReduced ? false : { opacity: 0.45 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="h-full w-full object-cover"
              />

              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 transition-opacity duration-500 bg-gradient-to-t from-[#091A16]/70 via-[#2C2014]/25 to-[#091A16]/30 ${
                  time === 'Evening' ? 'opacity-100' : 'opacity-0'
                }`}
              />

              <div className="absolute bottom-3 left-3 z-10 text-xs text-[#FAF8F4]">
                <span className="px-3 py-1 bg-[#0F2E27]/85 rounded-full">
                  {setting} · {time}
                </span>
              </div>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}

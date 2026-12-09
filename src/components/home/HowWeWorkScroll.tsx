import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../../data/whyAndAbout';
import { RevealBlock } from '../MotionPrimitives';
import { TentMark } from '../TentMotif';

const TOTAL_STEPS = PROCESS_STEPS.length;

function getDisplayTitle(title: string): string {
  return title === 'Proposal and quote' ? 'Proposal' : title;
}

export function HowWeWorkScroll() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [manualOverride, setManualOverride] = useState(false);

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start 72%', 'end 62%'],
  });

  const railScale = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (manualOverride) return;
    const mapped = Math.min(
      TOTAL_STEPS - 1,
      Math.max(0, Math.floor(v * TOTAL_STEPS))
    );
    setActiveIndex((prev) => (prev === mapped ? prev : mapped));
  });

  const activeStep = PROCESS_STEPS[activeIndex];
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const progressFraction = (activeIndex + 1) / TOTAL_STEPS;
  const dashOffset = circumference * (1 - progressFraction);

  const handleSelectStage = (idx: number) => {
    setManualOverride(true);
    setActiveIndex(idx);
  };

  return (
    <section
      ref={sectionRef}
      onMouseLeave={() => setManualOverride(false)}
      className="relative py-20 sm:py-28 bg-[#0F2E27] text-[#FAF8F4] overflow-x-clip"
    >
      {/* Subtle architectural brass hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(184,147,90,0.12) 1px, transparent 1px)',
          backgroundSize: '180px 100%',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-9 lg:gap-14 items-start">
          {/* LEFT: Sticky architectural dial + live stage spotlight */}
          <div className="md:col-span-5 md:sticky md:top-24 space-y-6 lg:space-y-8">
            <RevealBlock>
              <div className="flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#B8935A]">
                <TentMark className="w-4 h-3.5 text-[#B8935A]" />
                <span>How we work</span>
              </div>
              <h2 className="mt-3 font-serif text-[clamp(2.1rem,4.4vw,3.9rem)] leading-[1.03] text-[#FAF8F4]">
                Six clear stages, <em className="italic font-normal text-[#E8D5B5]">one</em> lead contact
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#FAF8F4]/75 leading-relaxed max-w-[44ch]">
                Scroll through each stage or select a step to inspect how one coordinator guides your celebration from first message to pack-up.
              </p>
            </RevealBlock>

            {/* Brass Orbital Production Gauge */}
            <RevealBlock delay={0.08}>
              <div className="rounded-[4px] border border-[#B8935A]/35 bg-[#0A211C]/80 p-5 sm:p-6 lg:p-7">
                <div className="flex flex-col sm:flex-row md:flex-col xl:flex-row items-center gap-5 lg:gap-6">
                  {/* Circular brass gauge */}
                  <div className="relative w-44 h-44 shrink-0 flex items-center justify-center">
                    <svg
                      viewBox="0 0 200 200"
                      className="w-full h-full -rotate-90"
                      aria-hidden="true"
                    >
                      {/* Background ring */}
                      <circle
                        cx="100"
                        cy="100"
                        r={radius}
                        fill="none"
                        stroke="rgba(250, 248, 244, 0.12)"
                        strokeWidth="2"
                      />
                      {/* Active brass progress arc */}
                      <motion.circle
                        cx="100"
                        cy="100"
                        r={radius}
                        fill="none"
                        stroke="#B8935A"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        animate={{ strokeDashoffset: dashOffset }}
                        transition={{
                          duration: prefersReduced ? 0 : 0.5,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      />
                    </svg>

                    {/* Six perimeter milestone dots */}
                    {PROCESS_STEPS.map((s, idx) => {
                      const angleDeg = -90 + ((idx + 1) / TOTAL_STEPS) * 360;
                      const rad = (angleDeg * Math.PI) / 180;
                      const dotX = 50 + Math.cos(rad) * 42;
                      const dotY = 50 + Math.sin(rad) * 42;
                      const isReached = idx <= activeIndex;
                      return (
                        <button
                          key={s.step}
                          type="button"
                          onClick={() => handleSelectStage(idx)}
                          aria-label={`Jump to stage ${s.step}: ${getDisplayTitle(s.title)}`}
                          style={{ left: `${dotX}%`, top: `${dotY}%` }}
                          className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-all cursor-pointer ${
                            idx === activeIndex
                              ? 'w-3.5 h-3.5 bg-[#E8D5B5] ring-4 ring-[#B8935A]/30'
                              : isReached
                              ? 'w-2.5 h-2.5 bg-[#B8935A]'
                              : 'w-2 h-2 bg-[#FAF8F4]/30 hover:bg-[#FAF8F4]/65'
                          }`}
                        />
                      );
                    })}

                    {/* Centre numeric dial */}
                    <div className="text-center pointer-events-none">
                      <TentMark className="w-5 h-4 text-[#B8935A] mx-auto mb-1" />
                      <motion.p
                        key={activeStep.step}
                        initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22 }}
                        className="font-serif text-4xl text-[#FAF8F4] leading-none tabular-nums"
                      >
                        {activeStep.step}
                      </motion.p>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[#B8935A] tabular-nums">
                        of 0{TOTAL_STEPS}
                      </p>
                    </div>
                  </div>

                  {/* Active stage spotlight readout */}
                  <div className="min-w-0 flex-1 text-center sm:text-left md:text-center xl:text-left">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#B8935A]">
                      Active stage
                    </p>
                    <motion.div
                      key={activeStep.step}
                      initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <h3 className="mt-1 font-serif text-2xl text-[#FAF8F4]">
                        {getDisplayTitle(activeStep.title)}
                      </h3>
                      <p className="mt-2 text-sm text-[#FAF8F4]/80 leading-relaxed">
                        {activeStep.description}
                      </p>
                    </motion.div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#FAF8F4]/12 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-[#E8D5B5]">
                    One lead coordinator from first enquiry to handover
                  </span>
                  <Link
                    to="/why-choose-us"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FAF8F4] hover:text-[#B8935A] transition-colors py-1"
                  >
                    <span>Why choose Eventent</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </RevealBlock>
          </div>

          {/* RIGHT: Interactive scroll-synced 6-stage vertical sequence */}
          <div ref={railRef} className="md:col-span-7 relative pl-8 sm:pl-10">
            {/* Scroll-drawn vertical brass rail */}
            <div
              aria-hidden="true"
              className="absolute left-2.5 sm:left-3 top-4 bottom-4 w-px bg-[#FAF8F4]/15"
            >
              <motion.div
                style={{
                  scaleY: prefersReduced ? 1 : railScale,
                  transformOrigin: 'top',
                }}
                className="h-full w-full bg-[#B8935A] will-change-transform"
              />
            </div>

            <div className="space-y-5">
              {PROCESS_STEPS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <RevealBlock key={item.step} delay={Math.min(idx * 0.05, 0.22)}>
                    <button
                      type="button"
                      onClick={() => handleSelectStage(idx)}
                      onMouseEnter={() => handleSelectStage(idx)}
                      onFocus={() => handleSelectStage(idx)}
                      className={`group relative w-full text-left rounded-[4px] border p-5 sm:p-6 transition-all duration-300 cursor-pointer ${
                        isActive
                          ? 'bg-[#153D34] border-[#B8935A] shadow-xl'
                          : 'bg-[#0B241E]/85 border-[#FAF8F4]/12 hover:border-[#B8935A]/60 hover:bg-[#11332B]'
                      }`}
                    >
                      {/* Rail node */}
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[30px] sm:-left-[34px] top-7 w-3 h-3 rounded-full ring-4 ring-[#0F2E27] transition-all duration-300 ${
                          isActive
                            ? 'bg-[#E8D5B5] scale-125'
                            : idx < activeIndex
                            ? 'bg-[#B8935A]'
                            : 'bg-[#FAF8F4]/30 group-hover:bg-[#B8935A]/80'
                        }`}
                      />

                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <div className="flex items-center gap-3">
                            <span
                              className={`font-serif text-lg tabular-nums transition-colors ${
                                isActive ? 'text-[#E8D5B5]' : 'text-[#B8935A]'
                              }`}
                            >
                              {item.step}
                            </span>
                            <span className="h-px w-6 bg-[#B8935A]/45" aria-hidden="true" />
                            <span className="text-[11px] uppercase tracking-[0.14em] text-[#FAF8F4]/60">
                              Stage {idx + 1}
                            </span>
                          </div>
                          <h3 className="mt-2 font-serif text-2xl sm:text-[26px] text-[#FAF8F4]">
                            {getDisplayTitle(item.title)}
                          </h3>
                          <p
                            className={`mt-2 text-sm leading-relaxed transition-colors ${
                              isActive ? 'text-[#FAF8F4]/90' : 'text-[#FAF8F4]/70'
                            }`}
                          >
                            {item.description}
                          </p>
                        </div>

                        <span
                          aria-hidden="true"
                          className={`mt-1 w-2 h-2 rounded-full shrink-0 transition-opacity duration-300 ${
                            isActive ? 'bg-[#B8935A] opacity-100' : 'opacity-0'
                          }`}
                        />
                      </div>
                    </button>
                  </RevealBlock>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

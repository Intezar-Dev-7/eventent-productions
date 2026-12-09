import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG } from '../data/site';

const SESSION_KEY = 'eventent_opening_seen_v2';

interface OpeningCurtainProps {
  onPrepareMask?: () => void;
  onStartReveal?: () => void;
}

export function OpeningCurtain({
  onPrepareMask,
  onStartReveal,
}: OpeningCurtainProps) {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<'idle' | 'closed' | 'opening' | 'done'>('idle');
  const prepareRef = useRef(onPrepareMask);
  const revealRef = useRef(onStartReveal);
  prepareRef.current = onPrepareMask;
  revealRef.current = onStartReveal;

  useEffect(() => {
    if (prefersReduced) {
      setPhase('done');
      revealRef.current?.();
      return;
    }

    try {
      const seen = sessionStorage.getItem(SESSION_KEY);
      if (seen === '1') {
        setPhase('done');
        revealRef.current?.();
        return;
      }
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage access errors
    }

    prepareRef.current?.();
    setPhase('closed');
    const openTimer = window.setTimeout(() => {
      setPhase('opening');
      revealRef.current?.();
    }, 220);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 1250);

    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(doneTimer);
    };
  }, [prefersReduced]);

  const handleSkip = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore
    }
    revealRef.current?.();
    setPhase('done');
  };

  if (phase === 'idle' || phase === 'done') {
    return null;
  }

  const isOpening = phase === 'opening';

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 overflow-hidden pointer-events-auto"
        role="dialog"
        aria-modal="true"
        aria-label="Eventent Productions opening presentation"
      >
        {/* Left tent flap panel */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: isOpening ? '-102%' : '0%' }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-y-0 left-0 w-1/2 bg-[#FAF8F4] border-r border-[#B8935A]/55 shadow-[inset_-24px_0_48px_rgba(15,46,39,0.04)]"
        >
          <div className="absolute inset-y-0 right-10 w-px bg-[#B8935A]/25" />
          <svg
            viewBox="0 0 120 220"
            className="absolute right-0 top-1/2 -translate-y-1/2 h-[220px] w-[120px] text-[#B8935A]/65 pointer-events-none"
            fill="none"
            aria-hidden="true"
          >
            <path d="M120 12L14 206H120" stroke="currentColor" strokeWidth="1.25" />
            <path d="M120 105L68 206" stroke="currentColor" strokeWidth="1" />
          </svg>
        </motion.div>

        {/* Right tent flap panel */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: isOpening ? '102%' : '0%' }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-y-0 right-0 w-1/2 bg-[#FAF8F4] border-l border-[#B8935A]/55 shadow-[inset_24px_0_48px_rgba(15,46,39,0.04)]"
        >
          <div className="absolute inset-y-0 left-10 w-px bg-[#B8935A]/25" />
          <svg
            viewBox="0 0 120 220"
            className="absolute left-0 top-1/2 -translate-y-1/2 h-[220px] w-[120px] text-[#B8935A]/65 pointer-events-none"
            fill="none"
            aria-hidden="true"
          >
            <path d="M0 12L106 206H0" stroke="currentColor" strokeWidth="1.25" />
            <path d="M0 105L52 206" stroke="currentColor" strokeWidth="1" />
          </svg>
        </motion.div>

        {/* Centre brand mark & tagline */}
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: isOpening ? 0 : 1 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center pointer-events-none"
        >
          <div className="bg-[#FAF8F4]/95 px-7 py-6 rounded-[4px] border border-[#B8935A]/45">
            <p className="font-serif text-2xl sm:text-3xl text-[#1E1E1C] tracking-tight">
              {SITE_CONFIG.brandName}
            </p>
            <p className="mt-2 text-sm sm:text-base text-[#0F2E27] font-medium">
              {SITE_CONFIG.tagline}
            </p>
          </div>
        </motion.div>

        <button
          type="button"
          onClick={handleSkip}
          className="absolute bottom-6 right-6 z-20 min-h-[44px] px-5 py-2 rounded-full border border-[#B8935A]/60 bg-[#FAF8F4]/95 text-sm font-medium text-[#1E1E1C] hover:border-[#0F2E27] hover:text-[#0F2E27] transition-colors cursor-pointer"
        >
          Skip
        </button>
      </div>
    </AnimatePresence>
  );
}

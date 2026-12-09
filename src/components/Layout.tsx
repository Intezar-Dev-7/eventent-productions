import { type ReactNode, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Navigation } from './Navigation';
import { Footer } from './Footer';
import { WhatsAppIcon } from './SocialIcons';
import { buildWhatsAppEnquiryUrl } from '../data/site';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    if (prefersReduced) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (!isFinePointer || isCoarsePointer) return;

    const lenis = new Lenis({
      lerp: 0.16,
      smoothWheel: true,
      touchMultiplier: 1,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [prefersReduced]);

  const whatsappHref = buildWhatsAppEnquiryUrl();

  return (
    <div className="min-h-dvh flex flex-col bg-[#FAF8F4] text-[#1E1E1C] pb-[74px] md:pb-0">
      <Navigation />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={prefersReduced ? false : { opacity: 0.92 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0.92 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      {/* Glowing floating WhatsApp icon with hover prompt */}
      <div className="flex fixed bottom-[70px] right-4 md:bottom-6 md:right-6 z-40 items-center group">
        <span
          role="tooltip"
          className="hidden md:block pointer-events-none mr-3.5 rounded-full bg-[#0F2E27] border border-[#B8935A]/65 px-4 py-2 text-xs font-medium text-[#FAF8F4] whitespace-nowrap shadow-xl opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-200"
        >
          Book your event or chat now
        </span>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Book your event or chat now on WhatsApp"
          className="animate-whatsapp-float relative inline-flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#25D366] text-white border border-white/35 hover:scale-105 active:scale-95 transition-transform"
        >
          <span
            aria-hidden="true"
            className="animate-whatsapp-halo pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/65 -z-10"
          />
          <WhatsAppIcon className="w-6 h-6 md:w-7 md:h-7 relative z-10" />
        </a>
      </div>
    </div>
  );
}

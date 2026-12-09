import { type ReactNode, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

type RevealCallback = () => void;

const callbacks = new WeakMap<Element, RevealCallback>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cb = callbacks.get(entry.target);
            if (cb) {
              cb();
              callbacks.delete(entry.target);
            }
            sharedObserver?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -32px 0px' }
    );
  }
  return sharedObserver;
}

interface RevealBlockProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function RevealBlock({
  children,
  delay = 0,
  className = '',
}: RevealBlockProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94) {
      return;
    }

    setHidden(true);
    const observer = getSharedObserver();
    if (!observer) {
      setHidden(false);
      return;
    }

    callbacks.set(el, () => setHidden(false));
    observer.observe(el);

    return () => {
      callbacks.delete(el);
      observer.unobserve(el);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={
        delay > 0 && !hidden ? { transitionDelay: `${Math.round(delay * 1000)}ms` } : undefined
      }
      className={`reveal-block ${hidden ? 'reveal-hidden' : 'reveal-visible'} ${className}`}
    >
      {children}
    </div>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
}

export function ParallaxFrame({ children, className = '' }: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [isDesktopPointer, setIsDesktopPointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
    const update = () => setIsDesktopPointer(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-3%', '3%']);

  return (
    <div ref={ref} className={`relative overflow-hidden rounded-3xl ${className}`}>
      {isDesktopPointer && !prefersReduced ? (
        <motion.div style={{ y }} className="h-[108%] w-full -mt-[4%]">
          {children}
        </motion.div>
      ) : (
        <div className="h-full w-full">{children}</div>
      )}
    </div>
  );
}

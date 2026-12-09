import { type TouchEvent, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { getImageProps, type ImageKey } from '../data/images';

interface ImageLightboxProps {
  imageKeys: ImageKey[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function ImageLightbox({
  imageKeys,
  activeIndex,
  onClose,
  onChangeIndex,
}: ImageLightboxProps) {
  const prefersReduced = useReducedMotion();
  const touchStartX = useRef<number | null>(null);
  const isOpen = activeIndex !== null && imageKeys[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % imageKeys.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + imageKeys.length) % imageKeys.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, activeIndex, imageKeys.length, onClose, onChangeIndex]);

  if (!isOpen || activeIndex === null) return null;

  const activeKey = imageKeys[activeIndex];
  const { src, alt, caption, category } = getImageProps(activeKey, true);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || imageKeys.length <= 1) return;
    const deltaX = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 42) return;
    if (deltaX < 0) {
      onChangeIndex((activeIndex + 1) % imageKeys.length);
    } else {
      onChangeIndex((activeIndex - 1 + imageKeys.length) % imageKeys.length);
    }
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-label={caption}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#091A16]/90"
        />

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-5xl bg-[#0F2E27] text-[#FAF8F4] rounded-3xl border border-[#B8935A]/45 overflow-hidden shadow-2xl"
        >
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-[#B8935A]/25">
            <div className="text-xs text-[#FAF8F4]/75">
              <span className="text-[#B8935A] font-medium">{category}</span>
              {imageKeys.length > 1 && (
                <>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span className="tabular-nums">
                    {activeIndex + 1} / {imageKeys.length}
                  </span>
                </>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close image viewer"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full text-[#FAF8F4] hover:bg-[#FAF8F4]/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative bg-[#091A16] aspect-[16/10] w-full overflow-hidden">
            <img
              src={src}
              alt={alt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover rounded-2xl"
            />
          </div>

          <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-4 border-t border-[#B8935A]/25">
            <p className="text-sm text-[#FAF8F4]">{caption}</p>
            {imageKeys.length > 1 && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onChangeIndex((activeIndex - 1 + imageKeys.length) % imageKeys.length)
                  }
                  aria-label="Previous image"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#B8935A]/45 text-[#FAF8F4] hover:border-[#B8935A] hover:bg-[#FAF8F4]/10 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex + 1) % imageKeys.length)}
                  aria-label="Next image"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#B8935A]/45 text-[#FAF8F4] hover:border-[#B8935A] hover:bg-[#FAF8F4]/10 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

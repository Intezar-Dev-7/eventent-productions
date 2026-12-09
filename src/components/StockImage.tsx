import { useState } from 'react';
import { getImageProps, type ImageKey } from '../data/images';
import { TentMark } from './TentMotif';

interface StockImageProps {
  imageKey: ImageKey;
  preferHighRes?: boolean;
  priority?: boolean;
  sizes?: string;
  aspectClassName?: string;
  className?: string;
  imgClassName?: string;
  altOverride?: string;
  badgeText?: string;
}

export function StockImage({
  imageKey,
  preferHighRes = false,
  priority = false,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  aspectClassName = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  altOverride,
  badgeText,
}: StockImageProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const { src, srcSet, alt } = getImageProps(imageKey, preferHighRes);

  return (
    <div
      className={`relative overflow-hidden rounded-3xl bg-[#EAE4DA] ${aspectClassName} ${className}`}
    >
      {/* Subtle brass tent-line loading state */}
      {!loaded && !hasError && (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center bg-[#EAE4DA]"
        >
          <TentMark className="w-7 h-6 text-[#B8935A]/60" />
        </div>
      )}

      {hasError ? (
        <div
          role="img"
          aria-label={altOverride ?? alt}
          className="h-full w-full flex items-center justify-center bg-[#E4DDD1]"
        >
          <TentMark className="w-7 h-6 text-[#B8935A]/70" />
        </div>
      ) : (
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={altOverride ?? alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setHasError(true)}
          className={`relative z-10 h-full w-full object-cover ${imgClassName}`}
        />
      )}

      {badgeText && !hasError && (
        <span className="absolute bottom-3 left-3 z-20 px-3 py-1 text-[11px] font-medium tracking-wide bg-[#0F2E27]/80 text-[#FAF8F4] rounded-full">
          {badgeText}
        </span>
      )}
    </div>
  );
}

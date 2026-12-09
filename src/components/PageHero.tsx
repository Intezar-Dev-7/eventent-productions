import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown } from 'lucide-react';
import { getImageProps, type ImageKey } from '../data/images';
import { TentMark } from './TentMotif';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeroProps {
  imageKey: ImageKey;
  videoSrc?: string;
  fullHeight?: boolean;
  scrollTargetId?: string;
  eyebrow: string;
  titlePrefix: string;
  titleItalic: string;
  titleSuffix?: string;
  summary: string;
  breadcrumbs: BreadcrumbItem[];
  children?: ReactNode;
}

export function PageHero({
  imageKey,
  videoSrc,
  fullHeight = false,
  scrollTargetId,
  eyebrow,
  titlePrefix,
  titleItalic,
  titleSuffix = '',
  summary,
  breadcrumbs,
  children,
}: PageHeroProps) {
  const { src, srcSet, alt } = getImageProps(imageKey, true);

  return (
    <section
      className={`relative ${
        fullHeight ? 'min-h-dvh' : 'min-h-[58dvh] sm:min-h-[64dvh]'
      } flex items-end overflow-hidden bg-[#0F2E27] text-[#FAF8F4]`}
    >
      {videoSrc ? (
        <video
          src={videoSrc}
          poster={src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={alt}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <img
          src={src}
          srcSet={srcSet}
          sizes="100vw"
          alt={alt}
          loading="eager"
          decoding="sync"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#091A16]/92 via-[#0F2E27]/68 to-[#091A16]/55"
      />

      <div
        className={`relative z-10 w-full mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 md:pt-32 ${
          fullHeight ? 'pb-24 sm:pb-16 md:pb-14' : 'pb-12 sm:pb-14 lg:pb-16'
        }`}
      >
        <nav aria-label="Breadcrumb" className="mb-5 text-xs text-[#FAF8F4]/75">
          <ol className="flex flex-wrap items-center gap-2">
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.label} className="inline-flex items-center gap-2">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#B8935A]">
                    /
                  </span>
                )}
                {crumb.to ? (
                  <Link
                    to={crumb.to}
                    className="hover:text-[#B8935A] transition-colors py-0.5"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#FAF8F4] font-medium">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex items-center gap-2.5 text-xs font-medium tracking-[0.16em] uppercase text-[#B8935A]">
          <TentMark className="w-4 h-3.5 text-[#B8935A]" />
          <span>{eyebrow}</span>
        </div>

        <h1 className="mt-3 font-serif text-[clamp(2.5rem,6.4vw,5.25rem)] leading-[1.02] text-[#FAF8F4] max-w-4xl">
          {titlePrefix}{' '}
          <em className="italic font-normal text-[#E8D5B5]">{titleItalic}</em>
          {titleSuffix ? ` ${titleSuffix}` : ''}
        </h1>

        <div className="mt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <p className="text-base sm:text-lg text-[#FAF8F4]/85 max-w-[60ch] leading-relaxed">
            {summary}
          </p>

          {scrollTargetId && (
            <a
              href={`#${scrollTargetId}`}
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#E8D5B5] hover:text-[#FAF8F4] transition-colors shrink-0 py-1.5 md:mr-16"
            >
              <span>Scroll to read</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </a>
          )}
        </div>

        {children && <div className="mt-7">{children}</div>}
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { buildWhatsAppEnquiryUrl } from '../data/site';
import { RevealBlock } from './MotionPrimitives';
import { WhatsAppIcon } from './SocialIcons';
import { TentDivider } from './TentMotif';

interface NextStepBandProps {
  tone?: 'light' | 'dark';
  eyebrow?: string;
  heading: string;
  description: string;
  relatedLabel: string;
  relatedTo: string;
  whatsappEventType?: string;
}

export function NextStepBand({
  tone = 'light',
  eyebrow = 'Next step',
  heading,
  description,
  relatedLabel,
  relatedTo,
  whatsappEventType,
}: NextStepBandProps) {
  const isDark = tone === 'dark';
  const whatsappHref = buildWhatsAppEnquiryUrl(
    whatsappEventType ? { eventType: whatsappEventType } : undefined
  );

  return (
    <section
      className={`py-16 sm:py-24 ${
        isDark ? 'bg-[#0F2E27] text-[#FAF8F4]' : 'bg-[#FAF8F4] text-[#1E1E1C]'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <TentDivider tone={tone} className="mb-12" />

        <RevealBlock>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#B8935A]">
                {eyebrow}
              </p>
              <h2
                className={`mt-3 font-serif text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] ${
                  isDark ? 'text-[#FAF8F4]' : 'text-[#1E1E1C]'
                }`}
              >
                {heading}
              </h2>
              <p
                className={`mt-4 text-base leading-relaxed max-w-[60ch] ${
                  isDark ? 'text-[#FAF8F4]/80' : 'text-[#5C5952]'
                }`}
              >
                {description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium active:scale-[0.98] transition-all min-h-[48px] ${
                  isDark
                    ? 'bg-[#FAF8F4] text-[#0F2E27] hover:bg-[#EDE6D8]'
                    : 'bg-[#0F2E27] text-[#FAF8F4] hover:bg-[#0A211C]'
                }`}
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Enquire on WhatsApp</span>
              </a>

              <Link
                to={relatedTo}
                className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium border active:scale-[0.98] transition-all min-h-[48px] ${
                  isDark
                    ? 'border-[#B8935A]/60 text-[#FAF8F4] hover:border-[#B8935A] hover:bg-[#FAF8F4]/8'
                    : 'border-[#1E1E1C]/25 text-[#1E1E1C] hover:border-[#0F2E27] hover:text-[#0F2E27]'
                }`}
              >
                <span>{relatedLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}

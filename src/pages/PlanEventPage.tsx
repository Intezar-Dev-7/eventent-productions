import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { NextStepBand } from '../components/NextStepBand';
import { PageHero } from '../components/PageHero';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';
import { WhatsAppIcon } from '../components/SocialIcons';
import {
  getImageProps,
  SCENE_IMAGE_MAP,
  type ImageKey,
  type SceneOccasion,
  type SceneSetting,
  type SceneStyle,
  type SceneTime,
} from '../data/images';
import { buildWhatsAppEnquiryUrl } from '../data/site';

interface PictureOption<T extends string> {
  value: T;
  label: string;
  caption: string;
  imageKey: ImageKey;
}

const OCCASION_OPTIONS: PictureOption<SceneOccasion>[] = [
  {
    value: 'Wedding',
    label: 'Wedding',
    caption: 'Beachfront ceremonies, lawns & multi-day celebrations',
    imageKey: 'weddingFloralAltar',
  },
  {
    value: 'Corporate',
    label: 'Corporate',
    caption: 'Offsites, conferences, launches & team retreats',
    imageKey: 'corporateSeatedAudience',
  },
  {
    value: 'Private Party',
    label: 'Private Party',
    caption: 'Birthdays, anniversaries, proposals & family dinners',
    imageKey: 'partyBackyardDinner',
  },
];

const SETTING_OPTIONS: PictureOption<SceneSetting>[] = [
  {
    value: 'Beach',
    label: 'Beach',
    caption: 'Open-air shoreline and seaside decks',
    imageKey: 'weddingBeachArch',
  },
  {
    value: 'Lawn',
    label: 'Lawn',
    caption: 'Resort gardens, palms & heritage estates',
    imageKey: 'outdoorFineDining',
  },
  {
    value: 'Indoor',
    label: 'Indoor',
    caption: 'Ballrooms, private dining & exhibition halls',
    imageKey: 'tableSettingFlowers',
  },
];

const TIME_OPTIONS: PictureOption<SceneTime>[] = [
  {
    value: 'Day',
    label: 'Day',
    caption: 'Bright natural light and afternoon gatherings',
    imageKey: 'poolsideSeating',
  },
  {
    value: 'Evening',
    label: 'Evening',
    caption: 'Sunset golden hour into warm night lighting',
    imageKey: 'partyBuntingLights',
  },
];

const STYLE_OPTIONS: PictureOption<SceneStyle>[] = [
  {
    value: 'Classic',
    label: 'Classic',
    caption: 'Timeless florals, linen tables & warm ambient light',
    imageKey: 'tableSettingFlowers',
  },
  {
    value: 'Minimal',
    label: 'Minimal',
    caption: 'Clean lines, open space & understated coastal framing',
    imageKey: 'woodenStandBeach',
  },
  {
    value: 'Tropical',
    label: 'Tropical',
    caption: 'Lush foliage, botanical colours & garden warmth',
    imageKey: 'flowersOnBeach',
  },
];

const STEP_LABELS = [
  'Occasion',
  'Setting',
  'Time of day',
  'Style',
  'Guests & details',
  'Review',
];

export function PlanEventPage() {
  const [searchParams] = useSearchParams();
  const prefersReduced = useReducedMotion();

  const [step, setStep] = useState(0);
  const [occasion, setOccasion] = useState<SceneOccasion>('Wedding');
  const [setting, setSetting] = useState<SceneSetting>('Beach');
  const [time, setTime] = useState<SceneTime>('Evening');
  const [style, setStyle] = useState<SceneStyle>('Classic');
  const [guests, setGuests] = useState<number>(150);
  const [date, setDate] = useState('');
  const [name, setName] = useState('');
  const [imgError, setImgError] = useState(false);

  // Pre-fill from home hero quick planner or mini planner
  useEffect(() => {
    const qOccasion = searchParams.get('occasion') as SceneOccasion | null;
    const qSetting = searchParams.get('setting') as SceneSetting | null;
    const qTime = searchParams.get('time') as SceneTime | null;
    const qGuests = Number(searchParams.get('guests'));

    if (qOccasion && ['Wedding', 'Corporate', 'Private Party'].includes(qOccasion)) {
      setOccasion(qOccasion);
    }
    if (qSetting && ['Beach', 'Lawn', 'Indoor'].includes(qSetting)) {
      setSetting(qSetting);
    }
    if (qTime && ['Day', 'Evening'].includes(qTime)) {
      setTime(qTime);
    }
    if (!Number.isNaN(qGuests) && qGuests >= 10 && qGuests <= 1000) {
      setGuests(qGuests);
    }
  }, [searchParams]);

  const previewImageKey = SCENE_IMAGE_MAP[occasion][setting];
  const { src, srcSet, alt } = getImageProps(previewImageKey, false);

  const whatsappUrl = buildWhatsAppEnquiryUrl({
    occasion,
    setting,
    time,
    style,
    guests: `${guests} guests`,
    date,
    name,
  });

  const progressPercent = ((step + 1) / STEP_LABELS.length) * 100;

  return (
    <>
      <SeoHead
        title="Plan Your Event in Goa – Interactive Scene Builder | Eventent Productions"
        description="Build your Goa event outline step by step with visual scene previews, then send your plan directly to Eventent Productions on WhatsApp."
        path="/plan"
        jsonLd={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Plan Your Event', path: '/plan' },
          ]),
        ]}
      />

      <PageHero
        imageKey="outdoorFineDining"
        eyebrow="Interactive scene builder"
        titlePrefix="Shape your"
        titleItalic="celebration"
        summary="Move step by step through occasion, setting, time of day, style, and guest count to preview a matching scene before sending it on WhatsApp."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Plan Your Event' },
        ]}
      />

      <section className="py-14 sm:py-20 bg-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Progress header */}
          <div className="pb-8 border-b border-[#E5E0D8]">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
              <span className="text-[#B8935A] uppercase tracking-[0.14em]">
                Step {step + 1} of {STEP_LABELS.length} · {STEP_LABELS[step]}
              </span>
              <span className="text-[#5C5952] tabular-nums">
                {Math.round(progressPercent)}% complete
              </span>
            </div>
            <div className="mt-3 h-1 w-full bg-[#E5E0D8] overflow-hidden rounded-full">
              <div
                className="h-full bg-[#B8935A] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {STEP_LABELS.map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setStep(idx)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors min-h-[36px] cursor-pointer ${
                    idx === step
                      ? 'bg-[#0F2E27] text-[#FAF8F4]'
                      : idx < step
                      ? 'bg-[#F3EFE8] text-[#0F2E27] border border-[#B8935A]/45'
                      : 'text-[#5C5952] hover:text-[#1E1E1C]'
                  }`}
                >
                  {idx + 1}. {label}
                </button>
              ))}
            </div>
          </div>

          {/* Stacked on mobile (preview visible on top), 2-column on tablet & desktop */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Persistent Live Preview (Top on mobile, Right sticky on tablet & desktop) */}
            <div className="order-1 md:order-2 md:col-span-6 md:sticky md:top-24 lg:top-28">
              <div className="relative overflow-hidden rounded-3xl border border-[#E5E0D8] bg-[#EAE4DA] aspect-[16/10]">
                {imgError ? (
                  <div
                    role="img"
                    aria-label={alt}
                    className="h-full w-full bg-[#EAE4DA]"
                  />
                ) : (
                  <motion.img
                    key={previewImageKey}
                    src={src}
                    srcSet={srcSet}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    alt={alt}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    initial={prefersReduced ? false : { opacity: 0.45 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="h-full w-full object-cover"
                  />
                )}

                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-500 bg-gradient-to-t from-[#091A16]/72 via-[#2C2014]/25 to-[#091A16]/30 ${
                    time === 'Evening' ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </div>

              <div className="mt-4 rounded-[4px] border border-[#E5E0D8] bg-[#F5F1EA] p-5">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#5C5952]">
                  <span>
                    Occasion: <strong className="text-[#1E1E1C]">{occasion}</strong>
                  </span>
                  <span>
                    Setting: <strong className="text-[#1E1E1C]">{setting}</strong>
                  </span>
                  <span>
                    Time: <strong className="text-[#1E1E1C]">{time}</strong>
                  </span>
                  <span>
                    Style: <strong className="text-[#1E1E1C]">{style}</strong>
                  </span>
                  <span className="tabular-nums">
                    Guests: <strong className="text-[#1E1E1C]">{guests}</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Active Step Controls (Left on tablet & desktop) */}
            <div className="order-2 md:order-1 md:col-span-6 space-y-6">
              {step === 0 && (
                <div>
                  <h2 className="font-serif text-3xl text-[#1E1E1C]">
                    What are we planning?
                  </h2>
                  <p className="mt-2 text-sm text-[#5C5952]">
                    Choose the primary occasion so we match the right layout and hospitality flow.
                  </p>
                  <div className="mt-6 grid grid-cols-1 gap-3.5">
                    {OCCASION_OPTIONS.map((opt) => {
                      const active = occasion === opt.value;
                      const thumb = getImageProps(opt.imageKey, false);
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => {
                            setImgError(false);
                            setOccasion(opt.value);
                          }}
                          className={`group text-left rounded-[4px] border p-3 flex items-center gap-4 transition-all cursor-pointer ${
                            active
                              ? 'border-[#0F2E27] bg-[#0F2E27] text-[#FAF8F4]'
                              : 'border-[#E5E0D8] bg-[#FAF8F4] text-[#1E1E1C] hover:border-[#0F2E27]'
                          }`}
                        >
                          <img
                            src={thumb.src}
                            alt={opt.label}
                            referrerPolicy="no-referrer"
                            className="w-16 h-16 object-cover rounded-full shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="font-serif text-lg">{opt.label}</p>
                            <p
                              className={`text-xs mt-0.5 ${
                                active ? 'text-[#FAF8F4]/75' : 'text-[#5C5952]'
                              }`}
                            >
                              {opt.caption}
                            </p>
                          </div>
                          {active && (
                            <Check
                              className="w-5 h-5 text-[#B8935A] shrink-0 mr-1"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 1 && (
                <div>
                  <h2 className="font-serif text-3xl text-[#1E1E1C]">
                    Choose your setting
                  </h2>
                  <p className="mt-2 text-sm text-[#5C5952]">
                    Select the environment that fits your guest list and season in Goa.
                  </p>
                  <div className="mt-6 grid grid-cols-1 gap-3.5">
                    {SETTING_OPTIONS.map((opt) => {
                      const active = setting === opt.value;
                      const thumb = getImageProps(opt.imageKey, false);
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => {
                            setImgError(false);
                            setSetting(opt.value);
                          }}
                          className={`text-left rounded-[4px] border p-3 flex items-center gap-4 transition-all cursor-pointer ${
                            active
                              ? 'border-[#0F2E27] bg-[#0F2E27] text-[#FAF8F4]'
                              : 'border-[#E5E0D8] bg-[#FAF8F4] text-[#1E1E1C] hover:border-[#0F2E27]'
                          }`}
                        >
                          <img
                            src={thumb.src}
                            alt={opt.label}
                            referrerPolicy="no-referrer"
                            className="w-16 h-16 object-cover rounded-full shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="font-serif text-lg">{opt.label}</p>
                            <p
                              className={`text-xs mt-0.5 ${
                                active ? 'text-[#FAF8F4]/75' : 'text-[#5C5952]'
                              }`}
                            >
                              {opt.caption}
                            </p>
                          </div>
                          {active && (
                            <Check
                              className="w-5 h-5 text-[#B8935A] shrink-0 mr-1"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h2 className="font-serif text-3xl text-[#1E1E1C]">
                    Day or evening?
                  </h2>
                  <p className="mt-2 text-sm text-[#5C5952]">
                    Evening ceremonies transition straight into ambient string lighting and stage cues.
                  </p>
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {TIME_OPTIONS.map((opt) => {
                      const active = time === opt.value;
                      const thumb = getImageProps(opt.imageKey, false);
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setTime(opt.value)}
                          className={`text-left rounded-2xl border p-2 overflow-hidden transition-all cursor-pointer ${
                            active
                              ? 'border-[#0F2E27] bg-[#0F2E27] text-[#FAF8F4]'
                              : 'border-[#E5E0D8] bg-[#FAF8F4] text-[#1E1E1C] hover:border-[#0F2E27]'
                          }`}
                        >
                          <img
                            src={thumb.src}
                            alt={opt.label}
                            referrerPolicy="no-referrer"
                            className="w-full h-36 object-cover rounded-xl"
                          />
                          <div className="p-4 flex items-center justify-between gap-2">
                            <div>
                              <p className="font-serif text-xl">{opt.label}</p>
                              <p
                                className={`text-xs mt-1 ${
                                  active ? 'text-[#FAF8F4]/75' : 'text-[#5C5952]'
                                }`}
                              >
                                {opt.caption}
                              </p>
                            </div>
                            {active && (
                              <Check
                                className="w-5 h-5 text-[#B8935A] shrink-0"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h2 className="font-serif text-3xl text-[#1E1E1C]">
                    Select a visual style
                  </h2>
                  <p className="mt-2 text-sm text-[#5C5952]">
                    This guides floral choices, table linens, and entrance styling.
                  </p>
                  <div className="mt-6 grid grid-cols-1 gap-3.5">
                    {STYLE_OPTIONS.map((opt) => {
                      const active = style === opt.value;
                      const thumb = getImageProps(opt.imageKey, false);
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setStyle(opt.value)}
                          className={`text-left rounded-[4px] border p-3 flex items-center gap-4 transition-all cursor-pointer ${
                            active
                              ? 'border-[#0F2E27] bg-[#0F2E27] text-[#FAF8F4]'
                              : 'border-[#E5E0D8] bg-[#FAF8F4] text-[#1E1E1C] hover:border-[#0F2E27]'
                          }`}
                        >
                          <img
                            src={thumb.src}
                            alt={opt.label}
                            referrerPolicy="no-referrer"
                            className="w-16 h-16 object-cover rounded-full shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="font-serif text-lg">{opt.label}</p>
                            <p
                              className={`text-xs mt-0.5 ${
                                active ? 'text-[#FAF8F4]/75' : 'text-[#5C5952]'
                              }`}
                            >
                              {opt.caption}
                            </p>
                          </div>
                          {active && (
                            <Check
                              className="w-5 h-5 text-[#B8935A] shrink-0 mr-1"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-serif text-3xl text-[#1E1E1C]">
                      Guest count &amp; optional dates
                    </h2>
                    <p className="mt-2 text-sm text-[#5C5952]">
                      Estimate your guest count and add your date or name if you have them ready.
                    </p>
                  </div>

                  <div className="border border-[#E5E0D8] rounded-[4px] bg-[#F5F1EA] p-5">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="scene-guests"
                        className="text-sm font-medium text-[#1E1E1C]"
                      >
                        Guest count
                      </label>
                      <span className="font-serif text-2xl text-[#0F2E27] tabular-nums">
                        {guests} guests
                      </span>
                    </div>
                    <input
                      id="scene-guests"
                      type="range"
                      min={10}
                      max={1000}
                      step={10}
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="eventent-slider w-full mt-5"
                    />
                    <div className="mt-2 flex justify-between text-xs text-[#5C5952] tabular-nums">
                      <span>10</span>
                      <span>500</span>
                      <span>1,000</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="scene-date"
                        className="block text-sm font-medium text-[#1E1E1C] mb-1.5"
                      >
                        Event date (optional)
                      </label>
                      <input
                        id="scene-date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full rounded-[4px] border border-[#E5E0D8] bg-[#FAF8F4] px-3.5 py-2.5 text-base text-[#1E1E1C] focus:border-[#0F2E27] focus:outline-none min-h-[46px]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="scene-name"
                        className="block text-sm font-medium text-[#1E1E1C] mb-1.5"
                      >
                        Your name (optional)
                      </label>
                      <input
                        id="scene-name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Optional"
                        className="w-full rounded-[4px] border border-[#E5E0D8] bg-[#FAF8F4] px-3.5 py-2.5 text-base text-[#1E1E1C] placeholder:text-[#8A857C] focus:border-[#0F2E27] focus:outline-none min-h-[46px]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 5 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-serif text-3xl text-[#1E1E1C]">
                      Review your event outline
                    </h2>
                    <p className="mt-2 text-sm text-[#5C5952]">
                      Everything below is formatted straight into a WhatsApp message to our team in Goa.
                    </p>
                  </div>

                  <div className="rounded-[4px] border border-[#B8935A]/45 bg-[#0F2E27] text-[#FAF8F4] p-6 space-y-5">
                    <dl className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
                      <div>
                        <dt className="text-xs text-[#B8935A]">Occasion</dt>
                        <dd className="mt-0.5 font-medium">{occasion}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#B8935A]">Setting</dt>
                        <dd className="mt-0.5 font-medium">{setting}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#B8935A]">Time of day</dt>
                        <dd className="mt-0.5 font-medium">{time}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#B8935A]">Style</dt>
                        <dd className="mt-0.5 font-medium">{style}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#B8935A]">Guests</dt>
                        <dd className="mt-0.5 font-medium tabular-nums">
                          {guests} guests
                        </dd>
                      </div>
                      {date && (
                        <div>
                          <dt className="text-xs text-[#B8935A]">Date</dt>
                          <dd className="mt-0.5 font-medium tabular-nums">{date}</dd>
                        </div>
                      )}
                      {name && (
                        <div>
                          <dt className="text-xs text-[#B8935A]">Name</dt>
                          <dd className="mt-0.5 font-medium">{name}</dd>
                        </div>
                      )}
                    </dl>

                    <div className="pt-4 border-t border-[#FAF8F4]/15">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#FAF8F4] px-6 py-3.5 text-sm font-medium text-[#0F2E27] hover:bg-[#E8D5B5] active:scale-[0.98] transition-all min-h-[48px]"
                      >
                        <WhatsAppIcon className="w-4 h-4 shrink-0" />
                        <span>Send my plan on WhatsApp</span>
                      </a>
                      <p className="mt-2.5 text-xs text-center text-[#FAF8F4]/70">
                        This opens WhatsApp. Press send there to reach us.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Back & Next wizard navigation */}
              <div className="pt-6 border-t border-[#E5E0D8] flex items-center justify-between gap-4">
                <button
                  type="button"
                  disabled={step === 0}
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1E1E1C]/25 px-5 py-3 text-sm font-medium text-[#1E1E1C] hover:border-[#0F2E27] disabled:opacity-40 disabled:cursor-not-allowed min-h-[44px] cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back</span>
                </button>

                {step < STEP_LABELS.length - 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setStep((s) => Math.min(STEP_LABELS.length - 1, s + 1))
                    }
                    className="inline-flex items-center gap-2 rounded-full bg-[#0F2E27] px-6 py-3 text-sm font-medium text-[#FAF8F4] hover:bg-[#0A211C] active:scale-[0.98] transition-all min-h-[44px] cursor-pointer"
                  >
                    <span>
                      {step === STEP_LABELS.length - 2 ? 'Review plan' : 'Next'}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <NextStepBand
        tone="light"
        heading="Browse reference settings before locking your look"
        description="Filter our inspiration gallery by Weddings, Corporate, or Parties."
        relatedLabel="View inspiration gallery"
        relatedTo="/inspiration"
      />
    </>
  );
}

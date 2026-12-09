import { type FormEvent, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from './SocialIcons';
import { SERVICES } from '../data/services';
import { buildWhatsAppEnquiryUrl } from '../data/site';

interface EnquiryFormProps {
  defaultEventType?: string;
}

const EVENT_TYPE_OPTIONS = [...SERVICES.map((s) => s.name), 'Other'];

export function EnquiryForm({ defaultEventType = '' }: EnquiryFormProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState(defaultEventType);
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('');
  const [location, setLocation] = useState('');
  const [budget, setBudget] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    eventType?: string;
  }>({});
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState<string | null>(null);

  const validateStepOne = (): boolean => {
    const nextErrors: typeof errors = {};
    if (!name.trim()) {
      nextErrors.name = 'Please enter your name so we know who to address.';
    }
    const cleanedPhone = phone.replace(/[^\d+]/g, '');
    if (!cleanedPhone || cleanedPhone.length < 7) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!eventType.trim()) {
      nextErrors.eventType = 'Please choose the type of event you are planning.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStepOne()) {
      setStep(2);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateStepOne()) {
      setStep(1);
      return;
    }

    const url = buildWhatsAppEnquiryUrl({
      name,
      phone,
      eventType,
      date,
      guests,
      location,
      budget,
      details: message,
    });

    setLastWhatsappUrl(url);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const inputClass = (hasError?: boolean) =>
    `w-full rounded-[4px] border px-3.5 py-2.5 text-base bg-[#FAF8F4] text-[#1E1E1C] placeholder:text-[#8A857C] focus:outline-none min-h-[46px] transition-colors ${
      hasError
        ? 'border-[#9A2E25] focus:border-[#9A2E25]'
        : 'border-[#E5E0D8] focus:border-[#0F2E27]'
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Two-step progress header */}
      <div>
        <div className="flex items-center justify-between text-xs font-medium">
          <span className="text-[#B8935A] uppercase tracking-[0.14em]">
            Step {step} of 2 · {step === 1 ? 'Your details' : 'Event details'}
          </span>
          <span className="text-[#5C5952] tabular-nums">
            {step === 1 ? '50%' : '100%'}
          </span>
        </div>
        <div className="mt-2.5 h-1 w-full bg-[#E5E0D8] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#B8935A] transition-all duration-300"
            style={{ width: step === 1 ? '50%' : '100%' }}
          />
        </div>
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <div>
            <label
              htmlFor="enquiry-name"
              className="block text-sm font-medium text-[#1E1E1C] mb-1.5"
            >
              Name <span className="text-[#B8935A]">*</span>
            </label>
            <input
              id="enquiry-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              aria-invalid={Boolean(errors.name)}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="Your full name"
              className={inputClass(Boolean(errors.name))}
            />
            {errors.name && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-[#9A2E25]">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="enquiry-phone"
              className="block text-sm font-medium text-[#1E1E1C] mb-1.5"
            >
              Phone / WhatsApp <span className="text-[#B8935A]">*</span>
            </label>
            <input
              id="enquiry-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              aria-invalid={Boolean(errors.phone)}
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
              }}
              placeholder="+91 98..."
              className={inputClass(Boolean(errors.phone))}
            />
            {errors.phone && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-[#9A2E25]">
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="enquiry-type"
              className="block text-sm font-medium text-[#1E1E1C] mb-1.5"
            >
              Event type <span className="text-[#B8935A]">*</span>
            </label>
            <select
              id="enquiry-type"
              name="eventType"
              required
              aria-invalid={Boolean(errors.eventType)}
              value={eventType}
              onChange={(e) => {
                setEventType(e.target.value);
                if (errors.eventType) {
                  setErrors((prev) => ({ ...prev, eventType: undefined }));
                }
              }}
              className={inputClass(Boolean(errors.eventType))}
            >
              <option value="">Select a service</option>
              {EVENT_TYPE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.eventType && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-[#9A2E25]">
                {errors.eventType}
              </p>
            )}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={handleNext}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#0F2E27] px-6 py-3.5 text-sm font-medium text-[#FAF8F4] hover:bg-[#0A211C] active:scale-[0.98] transition-all min-h-[48px] cursor-pointer"
            >
              <span>Continue to event details</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="enquiry-date"
                className="block text-sm font-medium text-[#1E1E1C] mb-1.5"
              >
                Event date
              </label>
              <input
                id="enquiry-date"
                name="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={inputClass()}
              />
            </div>

            <div>
              <label
                htmlFor="enquiry-guests"
                className="block text-sm font-medium text-[#1E1E1C] mb-1.5"
              >
                Guest count
              </label>
              <input
                id="enquiry-guests"
                name="guests"
                type="number"
                inputMode="numeric"
                min={1}
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                placeholder="Approximate guests"
                className={inputClass()}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="enquiry-location"
                className="block text-sm font-medium text-[#1E1E1C] mb-1.5"
              >
                Location in Goa
              </label>
              <input
                id="enquiry-location"
                name="location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="North Goa, South Goa, or venue"
                className={inputClass()}
              />
            </div>

            <div>
              <label
                htmlFor="enquiry-budget"
                className="block text-sm font-medium text-[#1E1E1C] mb-1.5"
              >
                Budget range (optional)
              </label>
              <input
                id="enquiry-budget"
                name="budget"
                type="text"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="Optional target budget"
                className={inputClass()}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="enquiry-message"
              className="block text-sm font-medium text-[#1E1E1C] mb-1.5"
            >
              Message
            </label>
            <textarea
              id="enquiry-message"
              name="message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share schedule notes, venue status, or any setup requirements."
              className={`${inputClass()} min-h-[112px] py-3`}
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3.5">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1E1E1C]/25 px-5 py-3.5 text-sm font-medium text-[#1E1E1C] hover:border-[#0F2E27] min-h-[48px] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Back</span>
            </button>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F2E27] px-6 py-3.5 text-sm font-medium text-[#FAF8F4] hover:bg-[#0A211C] active:scale-[0.98] transition-all min-h-[48px] cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Send enquiry on WhatsApp</span>
            </button>
          </div>
          <p className="text-xs text-[#5C5952]">
            This opens WhatsApp. Press send there to reach us.
          </p>
        </div>
      )}

      {lastWhatsappUrl && (
        <div className="rounded-[4px] border border-[#B8935A]/55 bg-[#F3EFE8] p-4 text-sm text-[#1E1E1C]">
          <p>
            Your enquiry message is formatted for WhatsApp. If WhatsApp did not open automatically,{' '}
            <a
              href={lastWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#0F2E27] underline underline-offset-2"
            >
              tap here to open WhatsApp
            </a>
            .
          </p>
        </div>
      )}
    </form>
  );
}

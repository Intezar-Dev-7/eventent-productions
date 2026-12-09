export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqCategory {
  id: 'booking' | 'planning' | 'payments' | 'event-day';
  title: string;
  description: string;
  items: FaqItem[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: 'booking',
    title: 'Booking',
    description: 'Timelines, availability, and working with us from outside Goa.',
    items: [
      {
        id: 'how-early-to-book',
        question: 'How early should we book Eventent Productions?',
        answer:
          'Reach out as soon as you have rough dates and a guest count. Peak winter months in Goa (November to February) see popular beachfront hotels and lawns reserve well in advance, so earlier enquiries give you wider venue choices. Shorter timelines for smaller parties or corporate meetings can often be accommodated depending on vendor availability.',
      },
      {
        id: 'outstation-clients',
        question: 'Can we plan our event if we live outside Goa?',
        answer:
          'Yes. Most weddings and corporate offsites we coordinate are hosted by families and teams travelling into Goa. We handle venue scouting, site inspections, local vendor meetings, and regular video or phone updates, and share photo and layout references before you arrive.',
      },
      {
        id: 'book-only-decor-or-sound',
        question: 'Do we have to book full planning, or can we book only decor or production?',
        answer:
          'You can book full end-to-end planning or engage us specifically for Decor and Theme Styling or Sound, Lighting and Stage. Tell us what you already have in place and we will scope our work around it.',
      },
      {
        id: 'site-visits',
        question: 'Do you arrange venue visits before we confirm?',
        answer:
          'Yes. Once we shortlist properties that fit your guest count, setting, and budget range, we coordinate scheduled walkthroughs in Goa or share video walkthroughs and floor notes if you cannot travel ahead of time.',
      },
    ],
  },
  {
    id: 'planning',
    title: 'Planning',
    description: 'Quotes, permissions, rain plans, and local coordination in Goa.',
    items: [
      {
        id: 'how-quotes-work',
        question: 'How do quotes work?',
        answer:
          'After an initial consultation, we prepare a written plan and an itemised quote broken down by category—such as venue support, decor, sound and lighting, catering coordination, and logistics. Any optional upgrades, taxes, or venue-specific charges are listed clearly so you can adjust scope before confirming.',
      },
      {
        id: 'permits-and-sound-rules',
        question: 'Who handles permissions and music timing rules in Goa?',
        answer:
          'Outdoor events, public beach setups, and amplified sound in Goa are subject to local authority permissions and outdoor loudspeaker timing limits. We guide you on which permissions apply to your chosen venue and coordinate with the property and relevant local offices so approvals are confirmed in advance.',
      },
      {
        id: 'rain-and-weather-plans',
        question: 'What happens if it rains on an outdoor event?',
        answer:
          'Every open-air beach or lawn plan includes a written weather backup—whether holding an indoor banquet hall at the same property, scheduling waterproof tenting, or setting a clear cut-off time to shift the setup before guests arrive.',
      },
      {
        id: 'vendor-flexibility',
        question: 'Can we bring our own photographer, artist, or caterer?',
        answer:
          'Yes. If you already have preferred specialists, we integrate them into the master schedule, manage load-in timings, power requirements, and technical riders, and coordinate them alongside local teams.',
      },
    ],
  },
  {
    id: 'payments',
    title: 'Payments',
    description: 'Booking advances, payment schedules, and cancellation terms.',
    items: [
      {
        id: 'advance-payment',
        question: 'How much advance payment is required to confirm dates?',
        answer:
          'The exact booking advance and stage-wise payment schedule depend on the event scale, venue requirements, and vendor lock-in terms, and are confirmed in your written quote before you commit.',
      },
      {
        id: 'payment-milestones',
        question: 'How are remaining payments structured?',
        answer:
          'Payments are typically split across clear milestones tied to vendor bookings, production start, and event week, with all due dates and deliverables documented in the written quote.',
      },
      {
        id: 'cancellation-and-rescheduling',
        question: 'What is your cancellation or date-change policy?',
        answer:
          'Cancellation and rescheduling terms vary based on how close the change is to the event date and the policies of individual venues and suppliers. Exact terms are stated plainly in the written quote and agreement prior to booking.',
      },
    ],
  },
  {
    id: 'event-day',
    title: 'Event Day',
    description: 'On-site supervision, run sheets, and breakdown.',
    items: [
      {
        id: 'who-is-on-site',
        question: 'Who manages the event on the day itself?',
        answer:
          'Your dedicated point of contact leads an on-site coordination team from setup through dismantling. We work from a timed run sheet covering vendor arrival, sound checks, floral installation, guest hospitality, and stage cues.',
      },
      {
        id: 'power-backup',
        question: 'How do you handle power backup for sound and lighting?',
        answer:
          'For outdoor lawns, beaches, and non-hotel venues, we include generator planning and technical supervision in the production scope so stage audio, lighting, and catering areas remain supported.',
      },
      {
        id: 'clean-up-and-teardown',
        question: 'Does Eventent handle pack-up and venue clearance after the event?',
        answer:
          'Yes. Our production crew oversees dismantling of decor, stage structures, and equipment after guests depart, ensuring the venue is cleared on schedule.',
      },
    ],
  },
];

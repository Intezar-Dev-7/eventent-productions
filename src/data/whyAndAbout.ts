export interface WhyChooseUsPillar {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_US_PILLARS: WhyChooseUsPillar[] = [
  {
    number: '01',
    title: 'One point of contact',
    summary: 'A single coordinator from the first call until pack-up.',
    detail:
      'Instead of chasing separate decorators, sound engineers, transport coordinators, and venue managers, you speak with one person at Eventent who knows every detail of your schedule and budget.',
  },
  {
    number: '02',
    title: 'Written plan and itemised quote',
    summary: 'Clear line-by-line scope with no guesswork.',
    detail:
      'Every proposal breaks down what is included across venue support, decor, stage production, and logistics. Optional items, venue charges, and applicable taxes are separated cleanly so you know exactly what you are approving.',
  },
  {
    number: '03',
    title: 'Local vendor coordination',
    summary: 'Reliable teams across North and South Goa.',
    detail:
      'We coordinate local florists, fabricators, sound and lighting technicians, hospitality staff, and transport providers, managing technical riders, load-in slots, and venue access rules on your behalf.',
  },
  {
    number: '04',
    title: 'Timed run sheet for event day',
    summary: 'Every cue, arrival, and transition mapped on paper.',
    detail:
      'Before event day, all teams receive a minute-by-minute run sheet covering sound checks, floral handovers, catering readiness, ceremony or stage cues, and breakdown timings.',
  },
  {
    number: '05',
    title: 'Weather and power backup planning',
    summary: 'Practical contingencies built in before they are needed.',
    detail:
      'Coastal winds, sudden rain, or remote lawn power constraints can disrupt outdoor gatherings. We plan indoor hall holds, waterproof structures, and silent generator support early in the schedule.',
  },
  {
    number: '06',
    title: 'Plain, timely communication',
    summary: 'Honest timelines, regular check-ins, and fast answers.',
    detail:
      'Whether you are based in Goa or planning from another city or country, we share clear updates at each milestone and flag decisions early so nothing is rushed in the final week.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Enquiry',
    description:
      'Share your occasion, rough dates, guest count, and preferred part of Goa on WhatsApp or via our form.',
  },
  {
    step: '02',
    title: 'Consultation',
    description:
      'We discuss your priorities, venue preferences, timing constraints, and practical requirements on a call.',
  },
  {
    step: '03',
    title: 'Proposal and quote',
    description:
      'You receive a tailored concept direction, venue or setup suggestions, and a clear itemised quote.',
  },
  {
    step: '04',
    title: 'Planning',
    description:
      'We lock in venues and vendors, manage permissions, refine floor layouts, and prepare the event-day run sheet.',
  },
  {
    step: '05',
    title: 'Event day',
    description:
      'Our team arrives ahead of setup to oversee decor, sound checks, guest flow, and every programme transition.',
  },
  {
    step: '06',
    title: 'Wrap-up',
    description:
      'We supervise dismantling, clear the venue on schedule, and close out final vendor settlements cleanly.',
  },
];

export const ABOUT_CONTENT = {
  heading: 'About Eventent Productions',
  intro:
    'Eventent Productions is an event management company based in Goa, planning and producing weddings, private celebrations, corporate gatherings, and live production setups across the state.',
  paragraphs: [
    'We work across North and South Goa—from beachfront resorts and heritage estates to private villas, garden lawns, and indoor conference halls. Whether a client needs full multi-day wedding coordination or technical stage, sound, and lighting for a one-evening programme, we bring structure and calm on-ground execution.',
    'Because many of our clients travel to Goa from other cities or abroad, we act as your dependable local team on the ground. We scout venues, check access and sound rules, coordinate florists and production crews, and keep every commitment documented in writing.',
    'Our approach is straightforward: listen carefully, quote transparently, prepare backup plans for weather and logistics, and run event day to a clear timetable so hosts and guests can be present in the moment.',
  ],
  serviceAreas: [
    'North Goa: Candolim, Calangute, Baga, Anjuna, Vagator, Morjim, Ashwem, Panaji, Dona Paula',
    'South Goa: Majorda, Utorda, Betalbatim, Colva, Benaulim, Varca, Cavelossim, Mobor, Canacona',
    'Inland and Heritage Estates: Old Goa, Divar, Assagao, Siolim, Saligao, Loutolim, Chandor',
  ],
};

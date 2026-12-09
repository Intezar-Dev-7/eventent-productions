import type { ImageKey } from './images';

export type ServiceCategory = 'Celebrations' | 'Business Events' | 'Production';

export interface ServiceProcessStep {
  timeline: string;
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  name: string;
  category: ServiceCategory;
  cardImage: ImageKey;
  galleryImages: ImageKey[];
  shortSummary: string;
  intro: string;
  whoItIsFor: string;
  eventTypes: string[];
  whatWeArrange: string[];
  planningProcess: ServiceProcessStep[];
  faqs: ServiceFaq[];
  seoTitle: string;
  seoDescription: string;
}

export const SERVICE_CATEGORIES: {
  name: ServiceCategory;
  description: string;
}[] = [
  {
    name: 'Celebrations',
    description:
      'Weddings, proposals, milestone birthdays, and family gatherings across Goa beaches, lawns, and indoor venues.',
  },
  {
    name: 'Business Events',
    description:
      'Conferences, corporate offsites, product launches, live shows, and trade exhibitions managed end-to-end.',
  },
  {
    name: 'Production',
    description:
      'Custom decor styling, floral work, sound systems, stage fabrication, lighting, and power support.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: 'weddings',
    name: 'Weddings',
    category: 'Celebrations',
    cardImage: 'weddingBeachArch',
    galleryImages: [
      'weddingBeachArch',
      'weddingFloralAltar',
      'weddingCoupleBeach',
      'outdoorFineDining',
    ],
    shortSummary:
      'Beach, lawn, and banquet weddings across Goa—from haldi and mehendi to ceremony and reception.',
    intro:
      'As wedding planners in Goa, Eventent Productions manages multi-day destination weddings and intimate single-day ceremonies across coastal resorts, heritage lawns, and indoor banquet halls. We coordinate venues, decor, hospitality, sound, and day-of schedules so families can focus on hosting their guests.',
    whoItIsFor:
      'Couples and families planning a beach wedding in Goa, a garden lawn ceremony, or a resort buyout—whether you live locally or are travelling in from another city or country.',
    eventTypes: [
      'Beach weddings and coastal sunset ceremonies',
      'Garden lawn and heritage estate weddings',
      'Indoor hotel banquet weddings and monsoon celebrations',
      'Pre-wedding functions: haldi, mehendi, and sangeet nights',
      'Wedding ceremonies and evening receptions',
    ],
    whatWeArrange: [
      'Venue shortlisting and site walkthroughs in North and South Goa',
      'Mandap, ceremony arch, stage, and floral decor design',
      'Catering and bar coordination with resort or external teams',
      'Photography and videography team scheduling',
      'Live bands, DJs, folk performers, and emcee coordination',
      'Guest hotel room blocks, airport pickups, and local transfers',
      'Full event-day coordination with a timed run sheet',
    ],
    planningProcess: [
      {
        timeline: '6 to 14 months ahead',
        title: 'Venue shortlisting and date lock',
        description:
          'We match your guest count and preferred coastline to available venues, check outdoor sound rules, and confirm dates.',
      },
      {
        timeline: '4 to 6 months ahead',
        title: 'Design concept and key vendor bookings',
        description:
          'We finalise function-wise moodboards, itemised budgets, caterers, photographers, and entertainment.',
      },
      {
        timeline: '1 to 3 months ahead',
        title: 'Logistics, permissions, and layouts',
        description:
          'We coordinate airport transfers, rooming lists, coastal or sound permissions, and rain backup plans.',
      },
      {
        timeline: 'Event week',
        title: 'Production and on-site supervision',
        description:
          'Our crew oversees stage build, floral installation, sound checks, and every function transition.',
      },
    ],
    faqs: [
      {
        question: 'Can you manage both North Goa and South Goa weddings?',
        answer:
          'Yes. We plan weddings across North Goa beaches and boutique properties as well as large South Goa resorts and quiet lawns.',
      },
      {
        question: 'How do you handle outdoor sound limits and beach permissions?',
        answer:
          'We clarify venue-specific rules early, coordinate required local permissions, and schedule amplified outdoor music within allowed timings before shifting to indoor after-parties where permitted.',
      },
      {
        question: 'What if we already booked our hotel and only need planning and decor?',
        answer:
          'We regularly work with couples who have already chosen their venue and need design, vendor management, production, and day-of coordination.',
      },
    ],
    seoTitle: 'Wedding Planners in Goa – Eventent Productions',
    seoDescription:
      'End-to-end beach, lawn, and banquet wedding planning in Goa by Eventent Productions. Haldi, mehendi, sangeet, ceremony, and reception coordination.',
  },
  {
    slug: 'engagements-and-proposals',
    name: 'Engagements and Proposals',
    category: 'Celebrations',
    cardImage: 'engagementCoupleSunset',
    galleryImages: [
      'engagementCoupleSunset',
      'flowersOnBeach',
      'tableSettingFlowers',
      'partyRaisedGlasses',
    ],
    shortSummary:
      'Ring ceremonies, beach proposals, and private celebration dinners styled around quiet Goan settings.',
    intro:
      'Whether you are planning a quiet surprise proposal at sunset or a formal ring ceremony with family and close friends, Eventent sets up the space, lighting, florals, and music cleanly and discreetly.',
    whoItIsFor:
      'Individuals planning a surprise proposal in Goa and couples hosting an intimate engagement party or formal ring ceremony.',
    eventTypes: [
      'Private sunset beach proposals',
      'Surprise villa or cliffside proposal setups',
      'Formal ring ceremonies at resorts or heritage homes',
      'Engagement cocktail evenings and sit-down family dinners',
    ],
    whatWeArrange: [
      'Location scouting for privacy, tide timing, and sunset angle',
      'Custom floral backdrop, walkway candles, or table styling',
      'Fresh floral bouquets and table arrangements',
      'Acoustic musicians, violinist, or curated background sound',
      'Discreet photography and short highlight video coverage',
    ],
    planningProcess: [
      {
        timeline: '4 to 8 weeks ahead (proposals) / 2 to 4 months (engagements)',
        title: 'Setting selection and timing',
        description:
          'We recommend quiet spots or banquet rooms suited to your group size and preferred time of day.',
      },
      {
        timeline: '2 to 4 weeks ahead',
        title: 'Decor sketch and music brief',
        description:
          'You approve the floral palette, seating plan, and written quote with clear setup timings.',
      },
      {
        timeline: '1 week ahead',
        title: 'Schedule and surprise cues',
        description:
          'For proposals, we confirm arrival cues with the photographer and venue team so nothing spoils the moment.',
      },
      {
        timeline: 'Event day',
        title: 'Setup, celebration, and clear-down',
        description:
          'Everything is placed ahead of your arrival and cleared neatly once the evening wraps up.',
      },
    ],
    faqs: [
      {
        question: 'Can you arrange a last-minute proposal in Goa?',
        answer:
          'Simple floral and candle setups with photography can often be organised on shorter notice depending on location availability and musician schedules.',
      },
      {
        question: 'Do public beaches allow private proposal setups?',
        answer:
          'Public beaches are open to all and subject to local regulations. For guaranteed privacy and permissions, we recommend beachfront resort lawns, private coves, or seaside restaurant decks.',
      },
      {
        question: 'Can you include family hospitality for a formal ring ceremony?',
        answer:
          'Yes. For formal engagements, we coordinate catering, stage seating, photography, welcome drinks, and guest parking.',
      },
    ],
    seoTitle: 'Engagements and Proposals in Goa – Eventent Productions',
    seoDescription:
      'Private beach proposals, ring ceremonies, and engagement dinner planning in Goa with Eventent Productions.',
  },
  {
    slug: 'birthday-parties',
    name: 'Birthday Parties',
    category: 'Celebrations',
    cardImage: 'partyFriendsLaughing',
    galleryImages: [
      'partyFriendsLaughing',
      'partyBuntingLights',
      'partyBackyardDinner',
      'partyRaisedGlasses',
    ],
    shortSummary:
      'Children’s birthdays, milestone dinners, and surprise celebrations across villas, lawns, and indoor spaces.',
    intro:
      'From playful daytime birthday gatherings for children to milestone 30th, 40th, 50th, and 60th dinners for friends and family, Eventent handles venue sourcing, themed decor, catering coordination, and entertainment.',
    whoItIsFor:
      'Families living in Goa and groups travelling to celebrate a milestone birthday in a private villa, restaurant, or hotel lawn.',
    eventTypes: [
      'Children’s themed daytime parties and garden play setups',
      'Milestone adult birthdays (21st, 30th, 40th, 50th, 60th+)',
      'Surprise birthday dinners and villa pool gatherings',
      'Brunch celebrations and sunset cocktail parties',
    ],
    whatWeArrange: [
      'Villa, lawn, restaurant terrace, or banquet room shortlisting',
      'Custom theme styling, balloon/floral work, and welcome signage',
      'Catering, grazing tables, and custom cake coordination',
      'DJs, live acoustic sets, magicians, or children’s activity hosts',
      'Warm festoon lighting, sound system, and candid photography',
    ],
    planningProcess: [
      {
        timeline: '4 to 8 weeks ahead',
        title: 'Guest list, venue, and theme brief',
        description:
          'We lock in the setting, confirm indoor rain options if outdoors, and align on food and entertainment style.',
      },
      {
        timeline: '2 to 3 weeks ahead',
        title: 'Decor layout and cake/menu confirmation',
        description:
          'We share visual references, table layouts, and an itemised quote for final sign-off.',
      },
      {
        timeline: 'Event week',
        title: 'Vendor alignment and villa access check',
        description:
          'We verify power points, parking, and load-in hours with the property owner or manager.',
      },
      {
        timeline: 'Event day',
        title: 'On-site setup and hosting support',
        description:
          'Decor, lighting, audio, and cake delivery are coordinated before your guests step in.',
      },
    ],
    faqs: [
      {
        question: 'Do you style parties hosted at private holiday villas in Goa?',
        answer:
          'Yes, provided the villa owner permits events and respects local neighbourhood sound limits. We check house rules before booking vendors.',
      },
      {
        question: 'Can you organise entertainment for children’s parties?',
        answer:
          'Yes. We arrange craft stations, games hosts, puppeteers, magicians, and age-appropriate seating.',
      },
      {
        question: 'How small or large can a birthday celebration be?',
        answer:
          'We manage intimate dinners for 15 guests as comfortably as 200-guest lawn celebrations.',
      },
    ],
    seoTitle: 'Birthday Party Planners in Goa – Eventent Productions',
    seoDescription:
      'Children’s, milestone, and surprise birthday party planning in Goa. Decor, venues, catering coordination, cakes, and entertainment.',
  },
  {
    slug: 'anniversaries-and-family-celebrations',
    name: 'Anniversaries and Family Celebrations',
    category: 'Celebrations',
    cardImage: 'partyBackyardDinner',
    galleryImages: [
      'partyBackyardDinner',
      'tableSettingFlowers',
      'outdoorFineDining',
      'partyRaisedGlasses',
    ],
    shortSummary:
      'Wedding anniversaries, christenings, baby showers, and multi-generation family reunions in Goa.',
    intro:
      'Family milestones call for warm, comfortable spaces where elders, parents, and children can spend unhurried time together. Eventent plans calm, well-paced gatherings with thoughtful seating, acoustics, and hospitality.',
    whoItIsFor:
      'Families celebrating silver or golden anniversaries, welcoming a new child with a christening or baby shower, or hosting an extended-family reunion in Goa.',
    eventTypes: [
      'Milestone wedding anniversaries and vow renewals',
      'Christening luncheons and naming ceremonies',
      'Baby showers and daytime high teas',
      'Multi-day family reunions across heritage villas or resorts',
    ],
    whatWeArrange: [
      'Accessible venue selection suited to senior guests and children',
      'Long-table dining styling, fresh florals, and printed menus',
      'Catering coordination for regional Goan or custom menus',
      'Soft live music, photo slideshows, and speech audio setup',
      'Portrait and candid family photography',
    ],
    planningProcess: [
      {
        timeline: '6 to 10 weeks ahead',
        title: 'Venue and accessibility review',
        description:
          'We shortlist venues with shaded seating, step-free access where needed, and comfortable acoustics.',
      },
      {
        timeline: '3 to 4 weeks ahead',
        title: 'Table styling and menu planning',
        description:
          'We confirm floral palettes, seating plans, dietary notes, and microphone/music arrangements.',
      },
      {
        timeline: '1 week ahead',
        title: 'Final guest count and programme order',
        description:
          'We share a clear sequence covering welcome drinks, toasts, cake cutting, and group photos.',
      },
      {
        timeline: 'Event day',
        title: 'Quiet on-ground coordination',
        description:
          'Our team manages timing and vendors smoothly in the background so family hosts stay relaxed.',
      },
    ],
    faqs: [
      {
        question: 'Can you help arrange a Goan-style family lunch after a church christening?',
        answer:
          'Yes. We coordinate nearby heritage halls, boutique restaurants, or lawns with shaded seating, floral centrepieces, and live acoustic music.',
      },
      {
        question: 'Do you set up projection or screens for family photo tributes?',
        answer:
          'Yes. We provide screens or LED displays, sound checks, and cue management for family speeches and slideshows.',
      },
      {
        question: 'Can you help coordinate rooms and airport pickups for relatives travelling in?',
        answer:
          'Yes. We can manage airport transfer schedules and rooming coordination alongside the venue.',
      },
    ],
    seoTitle: 'Anniversaries & Family Celebrations in Goa – Eventent Productions',
    seoDescription:
      'Anniversary dinners, christenings, baby showers, and family reunion planning across Goa by Eventent Productions.',
  },
  {
    slug: 'corporate-events',
    name: 'Corporate Events',
    category: 'Business Events',
    cardImage: 'corporateMeeting',
    galleryImages: [
      'corporateMeeting',
      'corporateSeatedAudience',
      'corporateNetworking',
      'poolsideSeating',
    ],
    shortSummary:
      'Conferences, leadership offsites, team-building retreats, and annual award nights across Goa.',
    intro:
      'Eventent Productions supports HR, leadership, and marketing teams with structured corporate event management in Goa—combining reliable conference AV, smooth delegate registration, hospitality logistics, and evening gala production.',
    whoItIsFor:
      'Companies, startups, and associations hosting leadership offsites, dealer meets, annual conferences, or employee retreats in Goa.',
    eventTypes: [
      'Annual conferences and multi-track summits',
      'Executive offsites and strategy workshops',
      'Team-building retreats and outdoor activity days',
      'Gala dinners and annual award nights',
    ],
    whatWeArrange: [
      'Conference hotel and meeting room shortlisting',
      'Delegate registration desks, badge printing, and welcome kits',
      'Stage, projection, microphones, and conference AV technicians',
      'Working lunches, coffee breaks, and gala dinner coordination',
      'Flight-synced airport transfers, coach logistics, and room blocks',
      'On-site floor managers and stage cue callers',
    ],
    planningProcess: [
      {
        timeline: '6 to 12 weeks ahead',
        title: 'Brief, rooming capacity, and venue lock',
        description:
          'We match plenary capacity, breakout rooms, and airport proximity (Mopa or Dabolim) to your agenda.',
      },
      {
        timeline: '3 to 5 weeks ahead',
        title: 'Technical specs, branding, and agenda mapping',
        description:
          'We finalise stage dimensions, screen layouts, delegate flow, and team activity schedules.',
      },
      {
        timeline: '1 week ahead',
        title: 'Delegate manifest and transport matrix',
        description:
          'We lock arrival schedules, coach manifests, AV decks, and cue-to-cue run sheets.',
      },
      {
        timeline: 'Event days',
        title: 'Show calling and hospitality control',
        description:
          'Our crew oversees registration, AV transitions, breakout resets, and evening gala execution.',
      },
    ],
    faqs: [
      {
        question: 'Which part of Goa is better for a corporate conference or offsite?',
        answer:
          'South Goa resorts offer larger self-contained conference lawns and calmer retreats near Dabolim Airport, while North Goa works well for smaller offsites and easier access from Mopa Airport.',
      },
      {
        question: 'Do you handle airport pickups for staggered team flights?',
        answer:
          'Yes. We build a consolidated flight tracker and assign vehicles and hospitality staff at the airport.',
      },
      {
        question: 'Can you run both daytime conference sessions and an evening awards night?',
        answer:
          'Yes. We manage plenary AV during the day and transition smoothly into stage lighting, sound, and hosting for evening awards.',
      },
    ],
    seoTitle: 'Corporate Event Management in Goa – Eventent Productions',
    seoDescription:
      'Conferences, corporate offsites, team building, and award nights in Goa managed by Eventent Productions.',
  },
  {
    slug: 'product-launches-and-brand-activations',
    name: 'Product Launches and Brand Activations',
    category: 'Business Events',
    cardImage: 'launchLargeHall',
    galleryImages: [
      'launchLargeHall',
      'corporateSpeakerStage',
      'corporateNetworking',
      'woodenStandBeach',
    ],
    shortSummary:
      'Product unveilings, retail and outdoor brand activations, press previews, and promotional showcases.',
    intro:
      'When introducing a product or running a live consumer activation in Goa, brand presentation and operational timing matter equally. Eventent fabricates clean display zones, manages stage reveals, and handles local permissions and crew.',
    whoItIsFor:
      'Consumer brands, hospitality groups, automotive companies, and marketing agencies staging launches or seasonal activations in Goa.',
    eventTypes: [
      'Press and dealer product launches',
      'Outdoor pop-up brand activations and experiential booths',
      'Mall, promenade, and resort promotional showcases',
      'VIP preview evenings and media roundtables',
    ],
    whatWeArrange: [
      'Launch concept layout and 3D/spatial zoning',
      'Custom stage backdrops, plinths, and branded signage',
      'Reveal lighting, LED walls, and crisp voice/music audio',
      'Experienced anchors, emcees, and brand promoters',
      'Media seating, press registration, and photo-call backdrops',
    ],
    planningProcess: [
      {
        timeline: '4 to 8 weeks ahead',
        title: 'Site survey and brand guidelines review',
        description:
          'We inspect venue dimensions, power supply, rigging limits, and permission requirements.',
      },
      {
        timeline: '2 to 3 weeks ahead',
        title: 'Fabrication drawings and artwork sign-off',
        description:
          'We approve print proofs, stage cues, lighting plots, and promotional staffing briefs.',
      },
      {
        timeline: '48 hours prior',
        title: 'Build-up and technical rehearsals',
        description:
          'We fabricate on site, test LED/audio playback, and rehearse the reveal cue with presenters.',
      },
      {
        timeline: 'Event day',
        title: 'Live activation management and dismantle',
        description:
          'We oversee guest and media flow through the event and clear all structures cleanly.',
      },
    ],
    faqs: [
      {
        question: 'Can you print and fabricate branded structures locally in Goa?',
        answer:
          'Yes. We work with local carpentry, metal fabrication, and large-format printing partners in Goa to reduce interstate transport delays.',
      },
      {
        question: 'Do you assist with permissions for outdoor public activations?',
        answer:
          'Yes. We advise on site-specific permissions required by venue owners or local authorities before fabrication begins.',
      },
      {
        question: 'Can you provide bilingual or English-speaking anchors and promoters?',
        answer:
          'Yes. We brief and coordinate local hosts, emcees, and on-ground promotional staff matched to your audience.',
      },
    ],
    seoTitle: 'Product Launches & Brand Activations in Goa – Eventent Productions',
    seoDescription:
      'Stage launches, branded installations, mall and outdoor activations in Goa planned and fabricated by Eventent Productions.',
  },
  {
    slug: 'live-shows-and-festivals',
    name: 'Live Shows and Festivals',
    category: 'Business Events',
    cardImage: 'liveShowCrowd',
    galleryImages: [
      'liveShowCrowd',
      'corporateSpeakerStage',
      'partyBuntingLights',
      'woodenStandBeach',
    ],
    shortSummary:
      'Concerts, cultural programmes, music showcases, and community festivals with structured crowd and stage control.',
    intro:
      'Live shows require disciplined technical riders, reliable power distribution, clear crowd entry/exit routes, and strict compliance with Goa sound regulations. Eventent coordinates stage production, artist hospitality, and on-ground crowd flow.',
    whoItIsFor:
      'Festival organisers, cultural committees, hospitality venues, and touring event promoters staging ticketed or invite-only live shows in Goa.',
    eventTypes: [
      'Live music concerts and sunset sessions',
      'Cultural programmes and performing arts evenings',
      'Seasonal food, music, and community festivals',
      'Ticketed outdoor arena or amphitheatre showcases',
    ],
    whatWeArrange: [
      'Artist liaison, technical rider fulfilment, and backstage green rooms',
      'Coordination of local event, sound, and safety permissions',
      'Main stage trussing, PA sound systems, and show lighting',
      'Barricading, entry lane management, and security coordination',
      'Box-office desk setup and wristband/ticketing support',
    ],
    planningProcess: [
      {
        timeline: '8 to 14 weeks ahead',
        title: 'Ground survey and permission roadmap',
        description:
          'We review ground capacity, access roads, emergency lanes, and sound curfew rules.',
      },
      {
        timeline: '4 to 6 weeks ahead',
        title: 'Artist riders and site layout',
        description:
          'We match audio consoles, backline, stage roofing, and generator capacity to performer requirements.',
      },
      {
        timeline: 'Event week',
        title: 'Rigging, sound checks, and entry lanes',
        description:
          'We build the stage early enough for thorough line checks and brief security and ticketing teams.',
      },
      {
        timeline: 'Show day',
        title: 'Stage management and curfew compliance',
        description:
          'Stage managers keep set changeovers on time and ensure outdoor sound finishes within permitted hours.',
      },
    ],
    faqs: [
      {
        question: 'What are the music timing rules for outdoor shows in Goa?',
        answer:
          'Outdoor amplified sound is generally restricted after 10 pm in Goa. We schedule headliner sets early and confirm venue-specific permissions in writing beforehand.',
      },
      {
        question: 'Can you fulfil specific artist audio and lighting riders?',
        answer:
          'Yes. Share the technical rider early and our production team will quote matching consoles, microphones, monitors, and lighting rigs.',
      },
      {
        question: 'Do you manage crowd barricading and box-office queues?',
        answer:
          'Yes. We design entry lanes, badge or wristband exchange desks, and coordinate local security personnel.',
      },
    ],
    seoTitle: 'Live Shows & Festivals Management in Goa – Eventent Productions',
    seoDescription:
      'Stage production, artist coordination, permissions, crowd flow, and ticketing support for live shows and festivals in Goa.',
  },
  {
    slug: 'exhibitions-and-trade-shows',
    name: 'Exhibitions and Trade Shows',
    category: 'Business Events',
    cardImage: 'exhibitionCrowdIndoors',
    galleryImages: [
      'exhibitionCrowdIndoors',
      'launchLargeHall',
      'corporateSeatedAudience',
      'corporateNetworking',
    ],
    shortSummary:
      'Expos, pop-up markets, and B2B trade shows with clear floor plans, stall fabrication, and visitor flow.',
    intro:
      'Successful exhibitions depend on sensible aisle widths, dependable stall power, clear wayfinding, and smooth exhibitor move-in. Eventent manages floor planning, shell-scheme or custom stalls, signage, and visitor registration.',
    whoItIsFor:
      'Trade associations, B2B event organisers, lifestyle market curators, and corporate expos hosting exhibitors in Goa.',
    eventTypes: [
      'Industry trade shows and B2B expos',
      'Lifestyle, design, and craft pop-up markets',
      'Conference partner pavilions and sponsor booths',
      'University or career fairs and indoor showcases',
    ],
    whatWeArrange: [
      'Scaled floor plans with stall numbering and fire aisle compliance',
      'Octanorm shell schemes, wooden stalls, and fascia branding',
      'Directional signage, registration totems, and hall banners',
      'Dedicated power distribution and lighting per booth',
      'Exhibitor check-in desk and visitor badge registration',
    ],
    planningProcess: [
      {
        timeline: '6 to 10 weeks ahead',
        title: 'Hall measurement and floor plan drafting',
        description:
          'We map booth sizes, pillar clearances, registration lobby space, and power load capacities.',
      },
      {
        timeline: '3 to 4 weeks ahead',
        title: 'Exhibitor manuals and fascia print files',
        description:
          'We collate exhibitor power needs, furniture counts, and booth signage print artwork.',
      },
      {
        timeline: '24 to 48 hours prior',
        title: 'Shell build and exhibitor move-in',
        description:
          'Stalls, lighting, and power sockets are handed over cleanly before exhibitors arrive to dress their booths.',
      },
      {
        timeline: 'Exhibition days',
        title: 'Floor support and dismantling',
        description:
          'Technicians remain on standby for power or signage fixes through closing and tear-down.',
      },
    ],
    faqs: [
      {
        question: 'Can you build custom sponsor booths alongside standard shell-scheme stalls?',
        answer:
          'Yes. We produce both standard modular stalls and custom wooden or branded sponsor pavilions within the same floor plan.',
      },
      {
        question: 'Do you handle outdoor canopy exhibitions as well as indoor halls?',
        answer:
          'Yes. For outdoor grounds, we supply weather-resistant pagoda tents, raised flooring, and perimeter lighting.',
      },
      {
        question: 'How do you manage exhibitor load-in without congestion?',
        answer:
          'We assign staggered move-in slots and vehicle access passes so freight and booth teams move smoothly.',
      },
    ],
    seoTitle: 'Exhibitions & Trade Shows in Goa – Eventent Productions',
    seoDescription:
      'Floor planning, stall fabrication, signage, power distribution, and visitor registration for exhibitions and expos in Goa.',
  },
  {
    slug: 'decor-and-theme-styling',
    name: 'Decor and Theme Styling',
    category: 'Production',
    cardImage: 'tableSettingFlowers',
    galleryImages: [
      'tableSettingFlowers',
      'weddingFloralAltar',
      'flowersOnBeach',
      'partyBuntingLights',
    ],
    shortSummary:
      'Floral styling, ceremony structures, banquet table settings, themed installations, and entrance design.',
    intro:
      'Our decor team designs and builds cohesive event environments suited to Goa’s coastal light, tropical gardens, and indoor banquet rooms—with careful attention to wind stability, fresh flowers, and clean finishing.',
    whoItIsFor:
      'Clients or partner planners looking for dedicated floral, structural, and theme styling for weddings, parties, or corporate dinners.',
    eventTypes: [
      'Floral mandaps, beach arches, and ceremony aisles',
      'Long banquet and round table centrepieces and linen styling',
      'Themed party backdrops, lounges, and photo installations',
      'Entrance gates, welcome boards, and ceiling drapes',
    ],
    whatWeArrange: [
      'Moodboards, colour palettes, and scaled venue sketches',
      'Custom carpentry and metal backdrop fabrication',
      'Fresh seasonal floral sourcing and on-site arranging',
      'Furniture rentals, lounge seating, and dining table styling',
      'Complete installation and post-event dismantling',
    ],
    planningProcess: [
      {
        timeline: '4 to 10 weeks ahead',
        title: 'Visual brief and palette alignment',
        description:
          'We review your reference photos, venue architecture, and budget to propose practical design directions.',
      },
      {
        timeline: '2 to 4 weeks ahead',
        title: 'Itemised decor quote and floor placement',
        description:
          'Every floral element, drape, entrance piece, and furniture item is listed clearly in writing.',
      },
      {
        timeline: '3 to 5 days prior',
        title: 'Workshop prep and fresh flower orders',
        description:
          'Structures are pre-built and painted in our workshop while fresh blooms are ordered to arrive on schedule.',
      },
      {
        timeline: 'Event day',
        title: 'Rigging, floral finishing, and strike',
        description:
          'Our decor crew installs structures early, completes fresh florals closer to guest arrival, and clears down after.',
      },
    ],
    faqs: [
      {
        question: 'Do coastal winds in Goa affect outdoor decor?',
        answer:
          'Yes. We design weighted bases, choose sturdy floral mechanics, and select fabrics and flowers that hold up cleanly in sea breezes.',
      },
      {
        question: 'Can we book Eventent solely for decor if we are handling other vendors?',
        answer:
          'Yes. We regularly partner with families, hosts, and corporate teams strictly for Decor and Theme Styling.',
      },
      {
        question: 'Can you adapt decor quickly if an outdoor setup moves indoors due to rain?',
        answer:
          'Yes. When designing outdoor layouts, we plan modular backdrops and centrepieces that transfer cleanly into the indoor backup hall.',
      },
    ],
    seoTitle: 'Event Decor & Theme Styling in Goa – Eventent Productions',
    seoDescription:
      'Custom floral design, ceremony structures, banquet table styling, and theme decor in Goa by Eventent Productions.',
  },
  {
    slug: 'sound-lighting-and-stage',
    name: 'Sound, Lighting and Stage',
    category: 'Production',
    cardImage: 'corporateSpeakerStage',
    galleryImages: [
      'corporateSpeakerStage',
      'liveShowCrowd',
      'corporateSeatedAudience',
      'partyBuntingLights',
    ],
    shortSummary:
      'Professional audio systems, stage and trussing, architectural and show lighting, LED walls, and power backup.',
    intro:
      'Good sound and thoughtful lighting shape how an event feels—whether ensuring every keynote speaker is heard clearly in a conference hall or lighting a beachfront dinner warmly without harsh glare.',
    whoItIsFor:
      'Corporate organisers, wedding planners, live bands, and private hosts needing dependable AV equipment, stage structures, and experienced technicians in Goa.',
    eventTypes: [
      'Conference plenary and breakout audio-visual setups',
      'Wedding sangeet stages, DJ sound, and ambient dinner lighting',
      'Live concert PA rigs, stage monitors, and trussing',
      'Outdoor architectural uplighting, fairy lights, and festoon strings',
    ],
    whatWeArrange: [
      'Line-array and point-source PA sound systems and digital mixers',
      'Modular stage platforms, steps, carpeting, and box trussing',
      'Warm ambient uplighting, moving heads, and stage wash lights',
      'Indoor/outdoor LED video walls and confidence monitors',
      'Dedicated sound engineers, lighting operators, and silent generator backup',
    ],
    planningProcess: [
      {
        timeline: '3 to 8 weeks ahead',
        title: 'Technical site check and acoustic review',
        description:
          'We measure stage footprints, ceiling heights, ambient noise levels, and three-phase power access.',
      },
      {
        timeline: '2 weeks ahead',
        title: 'Equipment list and rigging plot',
        description:
          'We issue an itemised technical specification covering sound, lighting, trussing, and backup power.',
      },
      {
        timeline: 'Day before / morning of event',
        title: 'Load-in, rigging, and sound check',
        description:
          'Crew sets up early to test microphones, focus lights, and calibrate LED screens prior to rehearsals.',
      },
      {
        timeline: 'Event hours',
        title: 'Live operation and teardown',
        description:
          'Technicians operate audio and lighting cues live throughout the programme and strike neatly afterwards.',
      },
    ],
    faqs: [
      {
        question: 'Do you supply silent generators for outdoor venues?',
        answer:
          'Yes. Where venue house power is insufficient for sound, lighting, and LED screens, we arrange silent DG sets and distribution cabling.',
      },
      {
        question: 'Can you provide rain-protected outdoor lighting and stage roofs?',
        answer:
          'Yes. We supply IP-rated outdoor lighting fixtures and covered truss canopies where weather protection is required.',
      },
      {
        question: 'Do technicians stay on site for the full event?',
        answer:
          'Yes. Every production booking includes dedicated sound and lighting technicians on site from setup through wrap-up.',
      },
    ],
    seoTitle: 'Sound, Lighting & Stage Production in Goa – Eventent Productions',
    seoDescription:
      'Sound systems, stage and trussing, event lighting, LED screens, technicians, and power backup across Goa.',
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export function getServicesByCategory(category: ServiceCategory): ServiceItem[] {
  return SERVICES.filter((service) => service.category === category);
}

import type { FesticEvent } from '@/types'

export const EVENTS: FesticEvent[] = [
  {
    id: 'evt-filmy-club-nye-2026',
    name: 'The Filmy Club — Bollywood New Year Party',
    slug: 'the-filmy-club-new-years-eve',
    tagline: 'Nareva Events & Co. presents a Bollywood-style New Year celebration in Alwar.',
    description:
      'Celebrate New Year’s Eve 2026 at Hotel Saroop Vilas, Alwar with The Filmy Club — Bollywood New Year Party presented by Nareva Events & Co., PR managed by Soundwave Entertainment, and Festic as the official ticketing partner. Experience a high-energy Bollywood, Punjabi & Commercial DJ night, full Bollywood-themed décor, photo booths, content creation zones, multiple food stalls, games & surprises, and a grand New Year 2027 countdown.',
    category: 'Bollywood Parties',
    posterImage: '/assets/events/filmy-club-poster-1.jpg',
    galleryImages: [
      '/assets/events/filmy-club-poster-1.jpg',
      '/assets/events/filmy-club-poster-2.jpg',
    ],
    date: '2026-12-31',
    displayDate: 'Thu, 31 Dec 2026',
    time: '7:00 PM onwards',
    venue: 'Hotel Saroop Vilas, Alwar',
    venueAddress: 'Hotel Saroop Vilas, Alwar, Rajasthan',
    city: 'Alwar',
    citySlug: 'alwar',
    state: 'Rajasthan',
    ticketPrice: null,
    priceSummaryLabel: 'Pass Enquiry / Counters',
    ticketCategories: [
      {
        id: 'tier-filmy-entry',
        name: 'General Pass Request',
        description:
          'Standard entry to The Filmy Club Bollywood New Year Party at Hotel Saroop Vilas.',
        price: null,
        priceLabel: 'Enquire at Counters / Call',
        perks: [
          'Crazy Bollywood DJ Night (Bollywood | Punjabi | Commercial Hits)',
          'Bollywood Theme Setup, Photo Booths & Content Creation Zone',
          'Food Stalls, Fun Activities, Games & Grand 2027 Countdown',
        ],
        maxPerOrder: 6,
      },
      {
        id: 'tier-filmy-group',
        name: 'Group / Couple Pass Request',
        description:
          'Coordinate group or couple passes directly with the event desk or offline counters.',
        price: null,
        priceLabel: 'Contact Event Desk',
        perks: [
          'Entry for couples or groups',
          'Full access to DJ floor, photo booths & countdown',
          'Dress Code: Bollywood Theme (Dress Filmy, Party Better!)',
        ],
        maxPerOrder: 4,
      },
    ],
    organiser: {
      id: 'org-nareva-events',
      name: 'Nareva Events & Co.',
      verified: true,
      tagline: 'Presenting The Filmy Club — Bollywood New Year Party in Alwar.',
      prManagedBy: 'Soundwave Entertainment',
      ticketingPartner: 'Festic',
      city: 'Alwar',
    },
    eventHighlights: [
      'Crazy Bollywood DJ Night — Bollywood | Punjabi | Commercial Hits',
      'Bollywood Theme Setup & Décor — A Filmy Vibe All Around',
      'Special Bollywood Photo Booths — Themed Props & Backdrops',
      'Content Creation Zone — Capture Your Best Party Moments',
      'Instagram-worthy Photography Spots — Perfect for Your Feed',
      'Multiple Food Stalls — A Variety of Delicious Options',
      'Premium Event Arrangements — Well-Planned Setup & Crowd Flow',
      'Professional Sound & Lighting — High-Energy Party Experience',
      'Fun Activities, Games & Surprises — For Non-Stop Entertainment',
      'Grand New Year Countdown — Let’s Welcome 2027 Together!',
    ],
    dressCode: 'Bollywood Theme — Dress Filmy, Party Better!',
    offlineCounters: [
      {
        name: 'Shutter Cafe',
        location: 'Jail Circle, Near Medical College, Alwar',
      },
      {
        name: 'Kagzi Dry Fruits',
        location: 'Nangli Circle, Alwar',
      },
    ],
    contactNumbers: ['9588960664', '9667158111'],
    featured: true,
    tags: [
      'The Filmy Club',
      'Nareva Events',
      'Hotel Saroop Vilas',
      'Bollywood NYE',
      'Alwar',
    ],
  },
]

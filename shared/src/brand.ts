/** Brand level constants shared by the API, the web app and the email templates. */

export const BRAND = {
  name: 'Festic',
  legalName: 'Festic Entertainment Technologies',
  tagline: 'Your City. Your Events. Your Festic.',
  secondTagline: 'Find Your Vibe. Book Your Night.',
  description:
    'Discover the best parties, concerts, DJ nights, festivals and entertainment events happening around you.',
  finalCtaHeading: 'Where Every Celebration Begins.',
  supportEmail: 'support@festic.in',
  ticketsEmail: 'tickets@festic.in',
  supportPhone: '+91 90000 00000',
  gstin: '',
  social: {
    instagram: 'https://instagram.com/festic',
    facebook: 'https://facebook.com/festic',
    twitter: 'https://twitter.com/festic',
    youtube: 'https://youtube.com/@festic',
  },
} as const;

/** Launch city. Additional cities are seeded through the admin dashboard. */
export const LAUNCH_CITY = {
  name: 'Alwar',
  slug: 'alwar',
  state: 'Rajasthan',
  country: 'India',
} as const;

export const DEFAULT_CATEGORIES = [
  { name: 'Concerts', slug: 'concerts', icon: 'Mic2', accentColor: '#7546FF', sortOrder: 1 },
  { name: 'DJ Nights', slug: 'dj-nights', icon: 'Disc3', accentColor: '#FF4FA3', sortOrder: 2 },
  { name: 'Clubbing', slug: 'clubbing', icon: 'Martini', accentColor: '#22D3EE', sortOrder: 3 },
  { name: 'Festivals', slug: 'festivals', icon: 'PartyPopper', accentColor: '#F59E0B', sortOrder: 4 },
  { name: 'Bollywood Parties', slug: 'bollywood-parties', icon: 'Music4', accentColor: '#EC4899', sortOrder: 5 },
  { name: 'Comedy', slug: 'comedy', icon: 'Laugh', accentColor: '#10B981', sortOrder: 6 },
] as const;

export const QUERY_KEYS = {
  me: ['auth', 'me'] as const,
  events: (params?: unknown) => ['events', params ?? {}] as const,
  event: (slug: string) => ['event', slug] as const,
  categories: ['categories'] as const,
  cities: ['cities'] as const,
  myBookings: (params?: unknown) => ['bookings', 'me', params ?? {}] as const,
  booking: (id: string) => ['booking', id] as const,
  myTickets: ['tickets', 'me'] as const,
  organiserEvents: (params?: unknown) => ['organiser', 'events', params ?? {}] as const,
  organiserOverview: ['organiser', 'overview'] as const,
  organiserAnalytics: (params?: unknown) => ['organiser', 'analytics', params ?? {}] as const,
  organiserBookings: (params?: unknown) => ['organiser', 'bookings', params ?? {}] as const,
  organiserPayouts: ['organiser', 'payouts'] as const,
  adminOverview: ['admin', 'overview'] as const,
  adminUsers: (params?: unknown) => ['admin', 'users', params ?? {}] as const,
  adminEvents: (params?: unknown) => ['admin', 'events', params ?? {}] as const,
  adminBookings: (params?: unknown) => ['admin', 'bookings', params ?? {}] as const,
  adminRefunds: (params?: unknown) => ['admin', 'refunds', params ?? {}] as const,
  adminPayouts: (params?: unknown) => ['admin', 'payouts', params ?? {}] as const,
  adminOrganisers: (params?: unknown) => ['admin', 'organisers', params ?? {}] as const,
  adminAuditLogs: (params?: unknown) => ['admin', 'audit-logs', params ?? {}] as const,
  adminSettings: ['admin', 'settings'] as const,
  notifications: ['notifications'] as const,
} as const;

export type EventCategory =
  | 'DJ Nights'
  | 'Concerts'
  | 'Clubbing'
  | 'Bollywood Parties'
  | 'Festivals'
  | 'Comedy Shows'

export interface TicketTier {
  id: string
  name: string
  description: string
  price: number | null
  priceLabel?: string
  perks: string[]
  maxPerOrder: number
}

export interface OfflineCounter {
  name: string
  location: string
}

export interface EventOrganiser {
  id: string
  name: string
  verified: boolean
  tagline: string
  prManagedBy?: string
  managedBy?: string
  ticketingPartner?: string
  city: string
}

export interface AboutFeature {
  label: string
  value: string
  note?: string
}

export interface FesticEvent {
  id: string
  name: string
  slug: string
  tagline: string
  description: string
  aboutIntro?: string
  aboutFeatures?: AboutFeature[]
  category: EventCategory
  posterImage: string
  galleryImages?: string[]
  date: string
  displayDate: string
  time: string
  venue: string
  venueAddress: string
  city: string
  citySlug: string
  state: string
  ticketPrice: number | null
  priceSummaryLabel: string
  ticketCategories: TicketTier[]
  organiser: EventOrganiser
  eventHighlights: string[]
  dressCode?: string
  entryPolicy?: string
  onlineScannerOnly?: boolean
  offlineCounters?: OfflineCounter[]
  contactNumbers?: string[]
  featured?: boolean
  status?: 'upcoming' | 'completed'
  enquiryEnabled?: boolean
  tags: string[]
}

export interface CityInfo {
  slug: string
  name: string
  state: string
  tagline: string
  active: boolean
  eventCount: number
  highlightNeighborhoods: string[]
}

export interface DemoUser {
  id: string
  name: string
  email: string
  phone: string
  city: string
  avatarInitials: string
  joinedAt: string
  isDemo: true
}

export interface DemoBooking {
  id: string
  bookingCode: string
  eventId: string
  eventSlug: string
  eventName: string
  eventPoster: string
  eventDate: string
  eventTime: string
  venue: string
  city: string
  tierId: string
  tierName: string
  quantity: number
  unitPrice: number | null
  totalAmount: number | null
  attendeeName: string
  attendeeEmail: string
  attendeePhone: string
  bookedAt: string
  qrPayload: string
  isDemoPass: true
}

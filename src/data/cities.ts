import type { CityInfo } from '@/types'

export const CITIES: CityInfo[] = [
  {
    slug: 'alwar',
    name: 'Alwar',
    state: 'Rajasthan',
    tagline: 'Discover live events and New Year celebrations in Alwar, Rajasthan.',
    active: true,
    eventCount: 2,
    highlightNeighborhoods: [
      'Hotel Flamingoo Banquet (200 ft Road)',
      'Hotel Saroop Vilas',
      'Jail Circle',
      'Nangli Circle',
    ],
  },
]

export const DEFAULT_CITY_SLUG = 'alwar'

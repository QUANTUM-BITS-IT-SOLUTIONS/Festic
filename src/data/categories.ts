import type { EventCategory } from '@/types'

export interface CategoryMeta {
  name: EventCategory
  slug: string
  description: string
  accentFrom: string
  accentTo: string
  iconName:
    | 'Disc3'
    | 'Music'
    | 'Sparkles'
    | 'PartyPopper'
    | 'Flame'
    | 'Mic2'
}

export const CATEGORIES: CategoryMeta[] = [
  {
    name: 'DJ Nights',
    slug: 'dj-nights',
    description: 'High-BPM electronic sets, laser lightshows, and late-night drops.',
    accentFrom: '#7546FF',
    accentTo: '#4F7BFF',
    iconName: 'Disc3',
  },
  {
    name: 'Concerts',
    slug: 'concerts',
    description: 'Live Sufi, indie, rock, and acoustic performances under the stars.',
    accentFrom: '#8A4FFF',
    accentTo: '#FF4FA3',
    iconName: 'Music',
  },
  {
    name: 'Clubbing',
    slug: 'clubbing',
    description: 'VIP bottle tables, velvet lounges, and curated after-hours nightlife.',
    accentFrom: '#FF4FA3',
    accentTo: '#FF785A',
    iconName: 'Sparkles',
  },
  {
    name: 'Bollywood Parties',
    slug: 'bollywood-parties',
    description: 'Desi remixes, dhol beats, and high-glam Bollywood dancefloors.',
    accentFrom: '#D946EF',
    accentTo: '#FF4FA3',
    iconName: 'PartyPopper',
  },
  {
    name: 'Festivals',
    slug: 'festivals',
    description: 'Multi-stage open-air music, food, and cultural weekenders.',
    accentFrom: '#7546FF',
    accentTo: '#EC4899',
    iconName: 'Flame',
  },
  {
    name: 'Comedy Shows',
    slug: 'comedy-shows',
    description: 'Stand-up specials, improv nights, and crowd-work comedy clubs.',
    accentFrom: '#6366F1',
    accentTo: '#A855F7',
    iconName: 'Mic2',
  },
]

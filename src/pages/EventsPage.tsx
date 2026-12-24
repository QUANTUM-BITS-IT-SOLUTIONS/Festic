import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Calendar, MapPin, RotateCcw, Search } from 'lucide-react'
import { EventCard } from '@/components/events/EventCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { CATEGORIES } from '@/data/categories'
import { CITIES } from '@/data/cities'
import { EVENTS } from '@/data/events'
import { cn } from '@/utils/cn'

export function EventsPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const [query, setQuery] = useState(searchParams.get('q') ?? '')
  const [city, setCity] = useState(searchParams.get('city') ?? 'all')
  const [category, setCategory] = useState(searchParams.get('category') ?? 'all')
  const [dateWindow, setDateWindow] = useState(searchParams.get('date') ?? 'all')

  const syncParams = (next: {
    q?: string
    city?: string
    category?: string
    date?: string
  }) => {
    const params = new URLSearchParams()
    const nq = next.q ?? query
    const nc = next.city ?? city
    const ncat = next.category ?? category
    const nd = next.date ?? dateWindow

    if (nq.trim()) params.set('q', nq.trim())
    if (nc !== 'all') params.set('city', nc)
    if (ncat !== 'all') params.set('category', ncat)
    if (nd !== 'all') params.set('date', nd)
    setSearchParams(params, { replace: true })
  }

  const resetFilters = () => {
    setQuery('')
    setCity('all')
    setCategory('all')
    setDateWindow('all')
    setSearchParams({}, { replace: true })
  }

  const filteredEvents = useMemo(() => {
    const q = query.trim().toLowerCase()
    return EVENTS.filter((event) => {
      if (city !== 'all' && event.citySlug !== city) return false
      if (category !== 'all' && event.category !== category) return false

      if (dateWindow === 'december' && !event.date.startsWith('2026-12')) return false
      if (dateWindow === 'christmas' && event.date !== '2026-12-25') return false
      if (dateWindow === 'nye' && event.date !== '2026-12-31') return false

      if (q) {
        const haystack = [
          event.name,
          event.tagline,
          event.aboutIntro ?? '',
          event.dressCode ?? '',
          ...(event.aboutFeatures?.flatMap((f) => [f.label, f.value, f.note ?? '']) ?? []),
          event.venue,
          event.city,
          event.category,
          event.organiser.name,
          ...event.tags,
        ]
          .join(' ')
          .toLowerCase()
        if (!haystack.includes(q)) return false
      }
      return true
    })
  }, [query, city, category, dateWindow])

  const hasActiveFilters =
    query.trim() !== '' ||
    city !== 'all' ||
    category !== 'all' ||
    dateWindow !== 'all'

  return (
    <div className="container py-6 sm:py-14">
      <div className="mb-6 space-y-2.5 sm:mb-8 sm:space-y-3">
        <Badge variant="pink">Event Discovery</Badge>
        <h1 className="font-display text-3xl font-extrabold text-white sm:text-5xl">
          Discover Events
        </h1>
        <p className="max-w-2xl text-sm text-[#A5A3B5] sm:text-base">
          Browse verified live events listed on Festic in Alwar, Rajasthan.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="mb-6 space-y-3.5 rounded-2xl border border-white/10 bg-[#101020]/90 p-3.5 sm:mb-8 sm:space-y-4 sm:p-5">
        <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-3">
          <div className="relative col-span-2 md:col-span-1">
            <Search className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#A5A3B5]" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                syncParams({ q: e.target.value })
              }}
              placeholder="Search event, venue, or organiser..."
              className="h-11 min-h-[44px] w-full rounded-xl border border-white/12 bg-[#080812] pl-10 pr-4 text-base text-white placeholder:text-[#A5A3B5]/65 focus:border-[#7546FF] focus:outline-none sm:text-sm"
            />
          </div>

          <Select
            value={city}
            onValueChange={(val) => {
              setCity(val)
              syncParams({ city: val })
            }}
          >
            <SelectTrigger>
              <div className="flex items-center gap-2 truncate">
                <MapPin className="h-4 w-4 shrink-0 text-[#FF4FA3]" />
                <SelectValue placeholder="All Cities" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Cities</SelectItem>
              {CITIES.map((c) => (
                <SelectItem key={c.slug} value={c.slug}>
                  {c.name}, {c.state}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={dateWindow}
            onValueChange={(val) => {
              setDateWindow(val)
              syncParams({ date: val })
            }}
          >
            <SelectTrigger>
              <div className="flex items-center gap-2 truncate">
                <Calendar className="h-4 w-4 shrink-0 text-[#7546FF]" />
                <SelectValue placeholder="Any Date" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any Date</SelectItem>
              <SelectItem value="december">December 2026</SelectItem>
              <SelectItem value="christmas">Christmas (25 Dec)</SelectItem>
              <SelectItem value="nye">New Year’s Eve (31 Dec)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Category Pills */}
        <div className="-mx-3.5 flex items-center gap-2 overflow-x-auto px-3.5 pt-1 pb-1 no-scrollbar sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          <button
            type="button"
            onClick={() => {
              setCategory('all')
              syncParams({ category: 'all' })
            }}
            className={cn(
              'min-h-[38px] shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all',
              category === 'all'
                ? 'border-transparent bg-gradient-to-r from-[#7546FF] to-[#FF4FA3] text-white'
                : 'border-white/10 bg-[#080812] text-[#A5A3B5] hover:text-white',
            )}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => {
                setCategory(cat.name)
                syncParams({ category: cat.name })
              }}
              className={cn(
                'min-h-[38px] shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all',
                category === cat.name
                  ? 'border-transparent bg-gradient-to-r from-[#7546FF] to-[#FF4FA3] text-white'
                  : 'border-white/10 bg-[#080812] text-[#A5A3B5] hover:text-white',
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
          <span className="text-xs text-[#A5A3B5]">
            Showing <strong className="text-white">{filteredEvents.length}</strong>{' '}
            {filteredEvents.length === 1 ? 'event' : 'events'}
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF4FA3] hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {filteredEvents.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((event, idx) => (
            <EventCard key={event.id} event={event} index={idx} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-white/10 bg-[#101020]/70 px-6 py-16 text-center">
          <p className="font-display text-2xl font-bold text-white">
            No matching events listed yet
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#A5A3B5]">
            Reset filters to view active Alwar events, or submit your own event
            to list on Festic.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button onClick={resetFilters}>Show All Events</Button>
            <Button variant="outline" asChild>
              <Link to="/sell-tickets">List Your Event</Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

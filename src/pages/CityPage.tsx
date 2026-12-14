import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Compass, MapPin } from 'lucide-react'
import { EventCard } from '@/components/events/EventCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CATEGORIES } from '@/data/categories'
import { CITIES } from '@/data/cities'
import { EVENTS } from '@/data/events'
import { useFestic } from '@/hooks/useFestic'
import { cn } from '@/utils/cn'

export function CityPage() {
  const { slug } = useParams<{ slug: string }>()
  const { setSelectedCitySlug } = useFestic()
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const cityInfo = useMemo(() => CITIES.find((c) => c.slug === slug), [slug])

  useEffect(() => {
    if (cityInfo?.active) {
      setSelectedCitySlug(cityInfo.slug)
    }
    setSelectedCategory('all')
  }, [cityInfo, setSelectedCitySlug])

  const cityEvents = useMemo(() => {
    if (!cityInfo) return []
    return EVENTS.filter((e) => {
      if (e.citySlug !== cityInfo.slug) return false
      if (selectedCategory !== 'all' && e.category !== selectedCategory) return false
      return true
    })
  }, [cityInfo, selectedCategory])

  if (!cityInfo) {
    return (
      <div className="container py-24 text-center">
        <h1 className="font-display text-3xl font-extrabold text-white">
          City Not Found
        </h1>
        <p className="mt-2 text-sm text-[#A5A3B5]">
          Festic is currently live in Alwar, Rajasthan.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button asChild>
            <Link to="/city/alwar">Explore Alwar</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/events">All Events</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="pb-12 sm:pb-20">
      <section className="relative overflow-hidden border-b border-white/10 py-8 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-[#7546FF]/20 blur-[120px]"
        />
        <div className="container relative space-y-4 sm:space-y-6">
          <div className="max-w-3xl space-y-2.5 sm:space-y-3">
            <Badge variant="pink">
              <Compass className="h-3.5 w-3.5" />
              {cityInfo.name}, {cityInfo.state}
            </Badge>
            <h1 className="font-display text-3xl font-extrabold text-white sm:text-5xl">
              Events in {cityInfo.name}
            </h1>
            <p className="text-sm text-[#A5A3B5] sm:text-base">{cityInfo.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#A5A3B5]">
              Listed Locations:
            </span>
            {cityInfo.highlightNeighborhoods.map((area) => (
              <span
                key={area}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#101020] px-3 py-1 text-xs text-[#DFDCEB]"
              >
                <MapPin className="h-3 w-3 text-[#FF4FA3]" />
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="container pt-6 sm:pt-10">
        <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={cn(
                'min-h-[38px] shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all',
                selectedCategory === 'all'
                  ? 'border-transparent bg-gradient-to-r from-[#7546FF] to-[#FF4FA3] text-white'
                  : 'border-white/10 bg-[#101020] text-[#A5A3B5] hover:text-white',
              )}
            >
              All in {cityInfo.name}
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.name)}
                className={cn(
                  'min-h-[38px] shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all',
                  selectedCategory === cat.name
                    ? 'border-transparent bg-gradient-to-r from-[#7546FF] to-[#FF4FA3] text-white'
                    : 'border-white/10 bg-[#101020] text-[#A5A3B5] hover:text-white',
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>
          <span className="text-xs text-[#A5A3B5]">
            {cityEvents.length} {cityEvents.length === 1 ? 'event' : 'events'} listed
          </span>
        </div>

        {cityEvents.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cityEvents.map((event, idx) => (
              <EventCard key={event.id} event={event} index={idx} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-white/10 bg-[#101020]/70 px-6 py-12 text-center">
            <p className="font-display text-xl font-bold text-white">
              No {selectedCategory} events listed in {cityInfo.name} yet
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => setSelectedCategory('all')}
            >
              Show All {cityInfo.name} Events
            </Button>
          </div>
        )}
      </section>
    </div>
  )
}

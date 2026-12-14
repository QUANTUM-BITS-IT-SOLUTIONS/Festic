import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Disc3,
  Flame,
  Mic2,
  Music,
  PartyPopper,
  Sparkles,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { CATEGORIES, type CategoryMeta } from '@/data/categories'
import { EVENTS } from '@/data/events'

const ICON_MAP: Record<
  CategoryMeta['iconName'],
  React.ComponentType<{ className?: string }>
> = {
  Disc3,
  Music,
  Sparkles,
  PartyPopper,
  Flame,
  Mic2,
}

export function CategoriesPage() {
  return (
    <div className="container py-6 sm:py-16">
      <div className="mb-6 max-w-2xl space-y-2.5 sm:mb-10 sm:space-y-3">
        <Badge variant="pink">Event Genres</Badge>
        <h1 className="font-display text-3xl font-extrabold text-white sm:text-5xl">
          Explore Event Categories
        </h1>
        <p className="text-sm leading-relaxed text-[#A5A3B5] sm:text-base">
          Browse event categories on Festic or submit an upcoming celebration in
          any genre.
        </p>
      </div>

      <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((cat) => {
          const Icon = ICON_MAP[cat.iconName]
          const categoryEvents = EVENTS.filter((e) => e.category === cat.name)
          const featuredInCat = categoryEvents[0]

          return (
            <div
              key={cat.slug}
              className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#101020]/90 glass-panel-hover"
            >
              {featuredInCat ? (
                <div className="relative h-48 overflow-hidden bg-[#080812]">
                  <img
                    src={featuredInCat.posterImage}
                    alt={cat.name}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101020] via-[#101020]/35 to-transparent" />
                  <div
                    className="absolute bottom-4 left-5 flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-xl"
                    style={{
                      background: `linear-gradient(135deg, ${cat.accentFrom}, ${cat.accentTo})`,
                    }}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <Badge className="absolute right-4 top-4" variant="confirmed">
                    {categoryEvents.length} Live
                  </Badge>
                </div>
              ) : (
                <div className="flex items-center justify-between px-6 pt-6">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-xl"
                    style={{
                      background: `linear-gradient(135deg, ${cat.accentFrom}, ${cat.accentTo})`,
                    }}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <Badge variant="outline">0 Listed</Badge>
                </div>
              )}

              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-display text-2xl font-bold text-white">
                  {cat.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#A5A3B5]">
                  {cat.description}
                </p>

                {featuredInCat ? (
                  <div className="mt-5 rounded-2xl border border-white/10 bg-[#080812]/70 p-3.5">
                    <p className="text-[11px] uppercase tracking-wider text-[#FF4FA3]">
                      Featured Listing
                    </p>
                    <Link
                      to={`/events/${featuredInCat.slug}`}
                      className="mt-1 block font-display text-sm font-bold text-white hover:text-[#D9C7FF]"
                    >
                      {featuredInCat.name}
                    </Link>
                    <p className="mt-1 text-xs text-[#A5A3B5]">
                      {featuredInCat.venue} • {featuredInCat.displayDate}
                    </p>
                  </div>
                ) : (
                  <div className="mt-5 rounded-2xl border border-white/10 bg-[#080812]/50 p-3.5 text-xs text-[#A5A3B5]">
                    No upcoming {cat.name.toLowerCase()} listed yet in Alwar.
                  </div>
                )}

                <Link
                  to={
                    featuredInCat
                      ? `/events?category=${encodeURIComponent(cat.name)}`
                      : '/sell-tickets'
                  }
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#D5C3FF] hover:text-white"
                >
                  <span>
                    {featuredInCat
                      ? `Explore ${cat.name}`
                      : `Host a ${cat.name} Event`}
                  </span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

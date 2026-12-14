import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BarChart3,
  Calendar,
  CheckCircle2,
  Compass,
  Disc3,
  Flame,
  MapPin,
  Mic2,
  Music,
  PartyPopper,
  Phone,
  QrCode,
  ShieldCheck,
  Sparkles,
  Store,
  Ticket,
  Zap,
} from 'lucide-react'
import { SectionHeader } from '@/components/common/SectionHeader'
import { DigitalTicketCard } from '@/components/events/DigitalTicketCard'
import { EventCard } from '@/components/events/EventCard'
import { EventSearchBar } from '@/components/events/EventSearchBar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CATEGORIES, type CategoryMeta } from '@/data/categories'
import { EVENTS } from '@/data/events'
import type { DemoBooking } from '@/types'
import { cn } from '@/utils/cn'

const CATEGORY_ICON_MAP: Record<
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

const UPCOMING_TABS = [
  'All Events',
  'Bollywood Parties',
  'DJ Nights',
  'Concerts',
  'Comedy Shows',
] as const

export function HomePage() {
  const [activeTab, setActiveTab] =
    useState<(typeof UPCOMING_TABS)[number]>('All Events')
  const [previewTierIdx, setPreviewTierIdx] = useState(0)

  const featuredConfirmed = EVENTS[0]

  const upcomingEvents = useMemo(() => {
    if (activeTab === 'All Events') return EVENTS
    return EVENTS.filter((e) => e.category === activeTab)
  }, [activeTab])

  const alwarEvents = useMemo(
    () => EVENTS.filter((e) => e.citySlug === 'alwar'),
    [],
  )

  const selectedPreviewTier =
    featuredConfirmed?.ticketCategories[previewTierIdx] ??
    featuredConfirmed?.ticketCategories[0]

  const sampleTicketPreview: DemoBooking | null = useMemo(() => {
    if (!featuredConfirmed || !selectedPreviewTier) return null
    return {
      id: 'preview-pass',
      bookingCode: `FST-PREVIEW-${previewTierIdx + 1}`,
      eventId: featuredConfirmed.id,
      eventSlug: featuredConfirmed.slug,
      eventName: featuredConfirmed.name,
      eventPoster: featuredConfirmed.posterImage,
      eventDate: featuredConfirmed.displayDate,
      eventTime: featuredConfirmed.time,
      venue: featuredConfirmed.venue,
      city: featuredConfirmed.city,
      tierId: selectedPreviewTier.id,
      tierName: selectedPreviewTier.name,
      quantity: 1,
      unitPrice: selectedPreviewTier.price,
      totalAmount: selectedPreviewTier.price,
      attendeeName: 'Guest Name (Preview)',
      attendeeEmail: '',
      attendeePhone: '',
      bookedAt: new Date().toISOString(),
      qrPayload: `FESTIC|PREVIEW|${featuredConfirmed.id}|${selectedPreviewTier.id}`,
      isDemoPass: true,
    }
  }, [featuredConfirmed, previewTierIdx, selectedPreviewTier])

  return (
    <div className="pb-10 sm:pb-16">
      {/* 2. CINEMATIC HERO SECTION */}
      <section className="relative overflow-hidden border-b border-white/10 pt-6 pb-10 sm:pt-14 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ambient-grid opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#7546FF]/25 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#FF4FA3]/20 blur-[130px]"
        />

        <div className="container relative">
          <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="space-y-5 sm:space-y-6"
            >
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#7546FF]/35 bg-[#101020]/90 px-3 py-1.5 text-[11px] font-medium text-[#E0D3FF] sm:px-3.5 sm:text-xs">
                <span className="h-2 w-2 rounded-full bg-[#FF4FA3] animate-pulse" />
                <span>Now Live in Alwar, Rajasthan</span>
                <span className="hidden text-white/30 sm:inline">•</span>
                <span className="hidden text-[#FF9ECE] sm:inline">Official Ticketing Partner</span>
              </div>

              <h1 className="font-display text-[2.25rem] font-extrabold leading-[1.12] tracking-normal text-white sm:text-5xl lg:text-[3.5rem]">
                Your City. <br />
                Your Events. <br />
                <span className="text-neon-gradient">Your Festic.</span>
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-[#A5A3B5] sm:text-lg">
                Discover live celebrations, DJ nights, concerts, and New Year
                parties in Alwar—starting with The Filmy Club Bollywood New Year
                Party at Hotel Saroop Vilas.
              </p>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                <Button size="lg" className="w-full sm:w-auto" asChild>
                  <Link to="/events">
                    Discover Events
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                {featuredConfirmed && (
                  <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
                    <Link to={`/events/${featuredConfirmed.slug}`}>
                      The Filmy Club NYE
                    </Link>
                  </Button>
                )}
              </div>

              {/* Real Event Metadata Highlights */}
              {featuredConfirmed && (
                <div className="grid max-w-lg grid-cols-3 gap-2.5 border-t border-white/10 pt-5 sm:gap-5 sm:pt-6">
                  <div className="min-w-0 space-y-0.5 sm:space-y-1">
                    <p className="font-display text-sm font-bold leading-snug text-white sm:text-xl">
                      31 Dec 2026
                    </p>
                    <p className="text-[11px] leading-normal text-[#A5A3B5] sm:text-xs">
                      7:00 PM onwards
                    </p>
                  </div>
                  <div className="min-w-0 space-y-0.5 sm:space-y-1">
                    <p className="font-display text-sm font-bold leading-snug text-white sm:text-xl">
                      Alwar
                    </p>
                    <p className="truncate text-[11px] leading-normal text-[#A5A3B5] sm:text-xs">
                      Hotel Saroop Vilas
                    </p>
                  </div>
                  <div className="min-w-0 space-y-0.5 sm:space-y-1">
                    <p className="truncate font-display text-sm font-bold leading-snug text-white sm:text-xl">
                      Nareva Events
                    </p>
                    <p className="text-[11px] leading-normal text-[#A5A3B5] sm:text-xs">
                      Confirmed listing
                    </p>
                  </div>
                </div>
              )}
            </motion.div>

            {/* Right: Hero Featured Poster Spotlight */}
            {featuredConfirmed && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="relative mx-auto w-full max-w-md lg:ml-auto"
              >
                <div className="absolute -inset-1 rounded-[28px] bg-gradient-to-br from-[#7546FF]/50 via-[#FF4FA3]/40 to-transparent blur-xl opacity-75" />
                <div className="relative overflow-hidden rounded-[26px] border border-white/15 bg-[#101020] p-3.5 shadow-2xl">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#080812]">
                    <img
                      src={featuredConfirmed.posterImage}
                      alt={featuredConfirmed.name}
                      className="h-full w-full object-cover object-top"
                    />
                    <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
                      <Badge variant="confirmed" className="backdrop-blur-md">
                        <CheckCircle2 className="h-3 w-3" />
                        Confirmed Event
                      </Badge>
                      <Badge variant="neon">31 Dec 2026</Badge>
                    </div>
                  </div>

                  <div className="mt-3.5 space-y-2.5 px-1.5 pb-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs leading-normal text-[#C8C5D6]">
                      <Calendar className="h-3.5 w-3.5 text-[#FF4FA3]" />
                      <span>{featuredConfirmed.displayDate}</span>
                      <span>•</span>
                      <span>{featuredConfirmed.time}</span>
                    </div>
                    <h2 className="font-display text-xl font-bold leading-snug text-white">
                      {featuredConfirmed.name}
                    </h2>
                    <p className="flex items-center gap-1.5 text-xs leading-normal text-[#A5A3B5]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#7546FF]" />
                      <span>{featuredConfirmed.venue}</span>
                    </p>
                    <div className="flex items-center justify-between border-t border-white/10 pt-3">
                      <div>
                        <span className="text-[11px] uppercase tracking-wider text-[#A5A3B5]">
                          Tickets
                        </span>
                        <p className="font-display text-sm font-bold leading-tight text-white">
                          {featuredConfirmed.priceSummaryLabel}
                        </p>
                      </div>
                      <Button size="sm" asChild>
                        <Link to={`/events/${featuredConfirmed.slug}`}>
                          View Event
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* 3. EVENT SEARCH INTERFACE */}
          <div className="mt-8 sm:mt-14">
            <EventSearchBar />
          </div>
        </div>
      </section>

      {/* 4. FEATURED EVENT SECTION (THE FILMY CLUB NYE) */}
      {featuredConfirmed && (
        <section className="container py-10 sm:py-20">
          <SectionHeader
            eyebrow="Confirmed Alwar Event"
            title="The Filmy Club — Bollywood New Year Party"
            description="Presented by Nareva Events & Co. (PR managed by Soundwave Entertainment) with Festic as official ticketing partner."
            actionLabel="Full Event Page"
            actionTo={`/events/${featuredConfirmed.slug}`}
            className="mb-6 sm:mb-8"
          />

          <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-br from-[#131328] via-[#101020] to-[#1A102B] p-4 sm:rounded-3xl sm:p-8 lg:p-10">
            <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-[#FF4FA3]/15 blur-[110px]" />
            <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
              <div className="grid gap-3">
                <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#080812]">
                  <img
                    src={featuredConfirmed.posterImage}
                    alt={featuredConfirmed.name}
                    className="w-full object-contain"
                  />
                </div>
                {featuredConfirmed.galleryImages?.[1] && (
                  <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#080812]/70 p-2.5">
                    <img
                      src={featuredConfirmed.galleryImages[1]}
                      alt="The Filmy Club Hindi & Counter Info Poster"
                      className="h-16 w-16 shrink-0 rounded-xl border border-white/10 object-cover"
                    />
                    <div className="min-w-0 text-xs">
                      <p className="font-semibold text-white">
                        Official Counter &amp; Hindi Poster Included
                      </p>
                      <p className="mt-0.5 text-[#A5A3B5] leading-snug">
                        Switch between both official posters on the event
                        details page.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Badge variant="confirmed">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Confirmed Event
                  </Badge>
                  <Badge variant="pink">{featuredConfirmed.category}</Badge>
                  {featuredConfirmed.dressCode && (
                    <Badge variant="outline">{featuredConfirmed.dressCode}</Badge>
                  )}
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
                    {featuredConfirmed.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A5A3B5] sm:text-base">
                    {featuredConfirmed.description}
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {featuredConfirmed.eventHighlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#080812]/60 p-3 text-xs leading-relaxed text-[#DFDCEB]"
                    >
                      <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4FA3]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Real Offline Ticket Counters & Contact from Poster */}
                {(featuredConfirmed.offlineCounters ||
                  featuredConfirmed.contactNumbers) && (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {featuredConfirmed.offlineCounters?.map((counter) => (
                      <div
                        key={counter.name}
                        className="rounded-2xl border border-white/10 bg-[#080812]/75 p-4"
                      >
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#D6C5FF]">
                          <Store className="h-4 w-4 text-[#FF4FA3]" />
                          <span>Ticket Counter: {counter.name}</span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#A5A3B5]">
                          {counter.location}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                  <Button size="lg" className="w-full sm:w-auto" asChild>
                    <Link to={`/booking/${featuredConfirmed.id}`}>
                      Demo Pass Preview
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
                    <Link to={`/events/${featuredConfirmed.slug}`}>
                      View Posters &amp; Details
                    </Link>
                  </Button>
                  {featuredConfirmed.contactNumbers?.[0] && (
                    <Button size="lg" variant="ghost" className="w-full sm:w-auto" asChild>
                      <a href={`tel:${featuredConfirmed.contactNumbers[0]}`}>
                        <Phone className="h-4 w-4 text-[#FF4FA3]" />
                        {featuredConfirmed.contactNumbers.join(' / ')}
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. UPCOMING EVENTS */}
      <section className="container py-10 sm:py-16">
        <SectionHeader
          eyebrow="Live Listings"
          title="Upcoming Events"
          description="Confirmed events currently listed on Festic."
          actionLabel="Explore All Events"
          actionTo="/events"
          className="mb-5 sm:mb-6"
        />

        {/* Interactive Tabs */}
        <div className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:mb-8 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          {UPCOMING_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={cn(
                'min-h-[40px] shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:text-sm',
                activeTab === tab
                  ? 'border-transparent bg-gradient-to-r from-[#7546FF] to-[#FF4FA3] text-white shadow-[0_6px_22px_-6px_rgba(117,70,255,0.6)]'
                  : 'border-white/10 bg-[#101020] text-[#A5A3B5] hover:border-white/25 hover:text-white',
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {upcomingEvents.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {upcomingEvents.map((event, idx) => (
              <EventCard key={event.id} event={event} index={idx} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-[#101020]/70 p-10 text-center">
            <p className="font-display text-lg font-bold text-white">
              No {activeTab} events listed yet
            </p>
            <p className="mt-1.5 text-sm text-[#A5A3B5]">
              Organising a {activeTab} night in Alwar? Submit your event to list
              on Festic.
            </p>
            <Button variant="outline" className="mt-5" asChild>
              <Link to="/sell-tickets">List Your Event</Link>
            </Button>
          </div>
        )}
      </section>

      {/* 6. EXPLORE BY CATEGORY */}
      <section className="container py-10 sm:py-20">
        <SectionHeader
          eyebrow="Browse Categories"
          title="Explore by Category"
          description="Jump into the category you want or host an event in your genre."
          actionLabel="All Categories"
          actionTo="/categories"
          className="mb-6 sm:mb-8"
        />

        <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICON_MAP[cat.iconName]
            const count = EVENTS.filter((e) => e.category === cat.name).length
            return (
              <Link
                key={cat.slug}
                to={`/events?category=${encodeURIComponent(cat.name)}`}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#101020]/90 p-5 sm:p-6 glass-panel-hover"
              >
                <div
                  className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-lg"
                  style={{
                    background: `linear-gradient(135deg, ${cat.accentFrom}, ${cat.accentTo})`,
                  }}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-[#E2D4FF]">
                    {cat.name}
                  </h3>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-xs text-[#A5A3B5]">
                    {count === 1 ? '1 event' : `${count} events`}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#A5A3B5]">
                  {cat.description}
                </p>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF4FA3]">
                  <span>Browse {cat.name}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* 7. POPULAR IN ALWAR */}
      <section className="border-y border-white/10 bg-[#0B0B17]/85 py-10 sm:py-20">
        <div className="container">
          <SectionHeader
            eyebrow="Home City"
            title="Popular in Alwar"
            description="Confirmed live celebrations and ticket counters across Alwar, Rajasthan."
            actionLabel="Open Alwar City Page"
            actionTo="/city/alwar"
            className="mb-6 sm:mb-8"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {alwarEvents.map((event, idx) => (
              <EventCard key={event.id} event={event} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. HOW FESTIC WORKS */}
      <section className="container py-10 sm:py-20">
        <SectionHeader
          eyebrow="Simple Experience"
          title="How Festic Works"
          description="Built for fast local event discovery and effortless pass previews."
          align="center"
          className="mb-8 sm:mb-12"
        />

        <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
          {[
            {
              step: '01',
              icon: Compass,
              title: 'Discover Alwar Events',
              body: 'Browse verified local event details, venues, dates, and official offline ticket counters.',
            },
            {
              step: '02',
              icon: Ticket,
              title: 'Preview Pass Selection',
              body: 'Select your pass option or contact the event desk directly using the listed organiser numbers.',
            },
            {
              step: '03',
              icon: QrCode,
              title: 'View Your Digital Pass',
              body: 'Keep your generated demo pass and QR preview accessible inside My Tickets.',
            },
          ].map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.step}
                className="relative rounded-2xl border border-white/10 bg-[#101020]/85 p-7"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-[#7546FF]/25 to-[#FF4FA3]/25 text-white">
                    <Icon className="h-6 w-6 text-[#FF4FA3]" />
                  </div>
                  <span className="font-display text-3xl font-extrabold text-white/15">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A5A3B5]">
                  {item.body}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* 9. ORGANISER PROMOTION SECTION */}
      <section className="container py-6 sm:py-12">
        <div className="relative overflow-hidden rounded-2xl border border-[#7546FF]/35 bg-gradient-to-r from-[#171232] via-[#121024] to-[#23102A] p-5 sm:rounded-3xl sm:p-10 lg:p-12">
          <div className="grid items-center gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-8">
            <div className="space-y-4">
              <Badge variant="pink">For Venues, Clubs &amp; Promoters</Badge>
              <h2 className="font-display text-2xl font-extrabold leading-snug text-white sm:text-4xl">
                Host &amp; List Your Event in Alwar with Festic
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-[#C9C6D8] sm:text-base">
                Organising a New Year party, DJ night, college fest, or live
                concert? Showcase your posters, venue details, and pass tiers on
                Festic.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Button size="lg" className="w-full sm:w-auto" asChild>
                  <Link to="/sell-tickets">
                    Partner with Festic
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                {
                  icon: Zap,
                  title: 'Fast Event Setup',
                  text: 'Posters, schedule, highlights, and venue details in one view.',
                },
                {
                  icon: QrCode,
                  title: 'Digital Pass Ready',
                  text: 'Clean QR pass layouts designed for rapid gate checks.',
                },
                {
                  icon: BarChart3,
                  title: 'Clear Pass Tiers',
                  text: 'Highlight entry options and offline counters transparently.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Official Listing',
                  text: 'Present verified organiser and PR partner details clearly.',
                },
              ].map((perk) => {
                const Icon = perk.icon
                return (
                  <div
                    key={perk.title}
                    className="rounded-2xl border border-white/10 bg-[#080812]/65 p-4"
                  >
                    <Icon className="mb-2 h-5 w-5 text-[#FF4FA3]" />
                    <p className="font-display text-sm font-bold text-white">
                      {perk.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#A5A3B5]">
                      {perk.text}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 10. DIGITAL TICKET PREVIEW */}
      {featuredConfirmed && sampleTicketPreview && (
        <section className="container py-10 sm:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
            <div className="space-y-4 sm:space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FF4FA3]">
                Interactive Pass Preview
              </p>
              <h2 className="font-display text-2xl font-extrabold leading-snug text-white sm:text-4xl">
                Digital Ticket Preview
              </h2>
              <p className="text-sm leading-relaxed text-[#A5A3B5] sm:text-base">
                Preview how Festic renders a digital pass for{' '}
                <strong className="text-white">{featuredConfirmed.name}</strong>.
                Switch pass options below to update the preview QR.
              </p>

              <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
                {featuredConfirmed.ticketCategories.map((tier, idx) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setPreviewTierIdx(idx)}
                    className={cn(
                      'min-h-[40px] shrink-0 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all',
                      previewTierIdx === idx
                        ? 'border-[#FF4FA3]/70 bg-[#FF4FA3]/15 text-white'
                        : 'border-white/10 bg-[#101020] text-[#A5A3B5] hover:text-white',
                    )}
                  >
                    {tier.name}
                  </button>
                ))}
              </div>

              <div className="pt-1">
                <Button variant="outline" className="w-full sm:w-auto" asChild>
                  <Link to="/my-tickets">Open My Tickets</Link>
                </Button>
              </div>
            </div>

            <DigitalTicketCard booking={sampleTicketPreview} compact />
          </div>
        </section>
      )}

      {/* 11. FINAL CTA */}
      <section className="container pt-2 pb-4 sm:pt-4 sm:pb-8">
        <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#101020] px-5 py-10 text-center sm:rounded-3xl sm:px-12 sm:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(117,70,255,0.28),transparent_68%)]"
          />
          <div className="relative mx-auto max-w-2xl space-y-4 sm:space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FF4FA3]">
              Your City. Your Events. Your Festic.
            </p>
            <h2 className="font-display text-2xl font-extrabold leading-snug text-white sm:text-5xl">
              Celebrate New Year’s Eve in Alwar
            </h2>
            <p className="text-sm leading-relaxed text-[#A5A3B5] sm:text-base">
              View full details for The Filmy Club — Bollywood New Year Party at
              Hotel Saroop Vilas, or partner with Festic to list your upcoming
              event.
            </p>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-3.5">
              <Button size="lg" className="w-full sm:w-auto" asChild>
                <Link to="/events">
                  Browse Events
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
                <Link to="/sell-tickets">Host an Event</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

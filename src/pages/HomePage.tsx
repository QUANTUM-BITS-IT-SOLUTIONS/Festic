import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  BarChart3,
  Calendar,
  CheckCircle2,
  Compass,
  Disc3,
  Flame,
  MapPin,
  MessageSquareText,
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
import {
  DressCodeSwatches,
  EventAboutContent,
  formatDressCodeValue,
  hasRedBlackWhitePalette,
} from '@/components/events/EventAboutContent'
import { EventCard } from '@/components/events/EventCard'
import { EventSearchBar } from '@/components/events/EventSearchBar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CATEGORIES, type CategoryMeta } from '@/data/categories'
import { EVENTS } from '@/data/events'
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
  ...CATEGORIES.map((c) => c.name),
] as const

export function HomePage() {
  const [activeTab, setActiveTab] =
    useState<(typeof UPCOMING_TABS)[number]>('All Events')

  const featuredWorks = useMemo(
    () =>
      [...EVENTS]
        .filter((e) => e.featured)
        .sort((a, b) => Number(a.status === 'completed') - Number(b.status === 'completed')),
    [],
  )
  const [heroEventIdx, setHeroEventIdx] = useState(0)
  const heroEvent = featuredWorks[heroEventIdx] ?? EVENTS[0]

  const upcomingEvents = useMemo(() => {
    const active = EVENTS.filter((e) => e.status !== 'completed')
    if (activeTab === 'All Events') return active
    return active.filter((e) => e.category === activeTab)
  }, [activeTab])

  const alwarEvents = useMemo(
    () => EVENTS.filter((e) => e.citySlug === 'alwar'),
    [],
  )

  return (
    <div className="pb-10 sm:pb-16">
      {/* 2. PROFESSIONAL TRUST-FIRST HERO SECTION */}
      <section className="relative overflow-hidden border-b border-white/10 pt-7 pb-10 sm:pt-14 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ambient-grid opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-8 h-96 w-96 rounded-full bg-[#7546FF]/20 blur-[140px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#FF4FA3]/15 blur-[140px]"
        />

        <div className="container relative">
          <div className="grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
            {/* Left Copy & Credibility Signals */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="space-y-5 sm:space-y-6"
            >
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/12 bg-[#101020]/90 px-3.5 py-1.5 text-[11px] font-medium text-[#E0D3FF] backdrop-blur-md sm:text-xs">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                <span>Official Event Discovery &amp; Ticketing</span>
                <span className="text-white/25">•</span>
                <span className="text-[#C7C4D6]">Alwar, Rajasthan</span>
              </div>

              <h1 className="font-display text-[2.2rem] font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
                Verified Events. <br />
                Seamless Entry. <br />
                <span className="text-neon-gradient">Your Festic.</span>
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-[#A5A3B5] sm:text-lg">
                Your trusted platform for live celebrations, venue schedules,
                official passes, and online scanner check-ins across Alwar—built
                for guests who want reliable details and organisers who run
                serious events.
              </p>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                <Button size="lg" className="w-full sm:w-auto" asChild>
                  <Link to="/events">
                    Explore Events
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto"
                  asChild
                >
                  <a href="#our-works">View Our Works</a>
                </Button>
                <Link
                  to="/sell-tickets"
                  className="inline-flex items-center justify-center gap-1 px-1 py-2 text-xs font-semibold text-[#D6C5FF] transition-colors hover:text-white sm:justify-start sm:text-sm"
                >
                  Host an event
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* Trust & Reliability Pillars */}
              <div className="grid max-w-xl grid-cols-1 gap-2.5 border-t border-white/10 pt-5 sm:grid-cols-3 sm:gap-4 sm:pt-6">
                <div className="flex items-start gap-2.5 sm:flex-col sm:gap-1.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-400/25 bg-emerald-500/10 text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold leading-snug text-white">
                      Verified Listings
                    </p>
                    <p className="text-[11px] leading-snug text-[#A5A3B5]">
                      Confirmed venues, timings &amp; organiser credits
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 sm:flex-col sm:gap-1.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#7546FF]/35 bg-[#7546FF]/15 text-[#D6C5FF]">
                    <QrCode className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold leading-snug text-white">
                      Online Scanner Ready
                    </p>
                    <p className="text-[11px] leading-snug text-[#A5A3B5]">
                      Clear digital check-in &amp; counter entry rules
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 sm:flex-col sm:gap-1.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#FF4FA3]/30 bg-[#FF4FA3]/10 text-[#FF9ECE]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold leading-snug text-white">
                      Direct Helpdesk
                    </p>
                    <p className="text-[11px] leading-snug text-[#A5A3B5]">
                      Official reservation &amp; counter contacts
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: Interactive Confirmed Events Desk */}
            {heroEvent && (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="relative mx-auto w-full max-w-xl lg:ml-auto"
              >
                <div className="absolute -inset-1 rounded-[28px] bg-gradient-to-br from-[#7546FF]/35 via-[#FF4FA3]/25 to-transparent blur-2xl opacity-70" />
                <div className="relative overflow-hidden rounded-[26px] border border-white/15 bg-[#0D0D1C]/95 shadow-2xl backdrop-blur-xl">
                  {/* Desk Header */}
                  <div className="flex items-center justify-between border-b border-white/10 bg-[#121226]/80 px-4 py-3 sm:px-5">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#E6E3F2]">
                        Active Lineup • Alwar
                      </span>
                    </div>
                    <Badge variant="outline" className="text-[10px]">
                      {featuredWorks.length} Confirmed
                    </Badge>
                  </div>

                  {/* Active Event Structured Preview */}
                  <div className="p-4 sm:p-5">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={heroEvent.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="grid gap-4 sm:grid-cols-[148px_1fr] sm:items-start"
                      >
                        <Link
                          to={`/events/${heroEvent.slug}`}
                          className="group relative mx-auto w-full max-w-[200px] overflow-hidden rounded-2xl border border-white/12 bg-[#080812] sm:mx-0 sm:max-w-none"
                        >
                          <img
                            src={heroEvent.posterImage}
                            alt={heroEvent.name}
                            className="aspect-[3/4] w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </Link>

                        <div className="flex min-w-0 flex-col space-y-3">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <Badge variant="confirmed" className="text-[10px]">
                              <CheckCircle2 className="h-3 w-3" />
                              {heroEvent.status === 'completed' ? 'Completed' : 'Confirmed'}
                            </Badge>
                            <Badge variant="default" className="text-[10px]">
                              {heroEvent.category}
                            </Badge>
                          </div>

                          <div>
                            <h2 className="font-display text-lg font-bold leading-snug text-white sm:text-xl">
                              {heroEvent.name}
                            </h2>
                            <p className="mt-1 text-xs leading-relaxed text-[#A5A3B5]">
                              Organised by{' '}
                              <span className="font-medium text-[#E6E3F2]">
                                {heroEvent.organiser.name}
                              </span>
                              {heroEvent.organiser.managedBy
                                ? ` • Managed by ${heroEvent.organiser.managedBy}`
                                : heroEvent.organiser.prManagedBy
                                  ? ` • PR by ${heroEvent.organiser.prManagedBy}`
                                  : ''}
                            </p>
                          </div>

                          <div className="space-y-1.5 rounded-xl border border-white/10 bg-[#080812]/70 p-3 text-xs text-[#D5D2E3]">
                            <p className="flex items-center gap-2">
                              <Calendar className="h-3.5 w-3.5 shrink-0 text-[#FF4FA3]" />
                              <span>
                                {heroEvent.displayDate} • {heroEvent.time}
                              </span>
                            </p>
                            <p className="flex items-start gap-2">
                              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7546FF]" />
                              <span>{heroEvent.venue}</span>
                            </p>
                          </div>

                          {heroEvent.dressCode && (
                            <div className="inline-flex w-fit items-center gap-2 rounded-lg border border-white/12 bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-medium text-[#E6E3F2]">
                              {hasRedBlackWhitePalette(heroEvent.dressCode) && (
                                <DressCodeSwatches size="sm" borderClassName="border-[#0B0B18]" />
                              )}
                              <span>
                                Dress Code: {formatDressCodeValue(heroEvent.dressCode)}
                              </span>
                            </div>
                          )}

                          {heroEvent.status === 'completed' ? (
                            <div className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-500/12 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-200">
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
                              <span>Completed successfully</span>
                            </div>
                          ) : heroEvent.onlineScannerOnly ? (
                            <div className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-[#FF4FA3]/35 bg-[#FF4FA3]/12 px-2.5 py-1.5 text-[11px] font-semibold text-[#FFE0EF]">
                              <QrCode className="h-3.5 w-3.5 shrink-0 text-[#FF4FA3]" />
                              <span>Entry valid only with online scanner</span>
                            </div>
                          ) : (
                            heroEvent.offlineCounters &&
                            heroEvent.offlineCounters.length > 0 && (
                              <div className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.05] px-2.5 py-1.5 text-[11px] font-medium text-[#DCD9EA]">
                                <Store className="h-3.5 w-3.5 shrink-0 text-[#7546FF]" />
                                <span>
                                  Counters:{' '}
                                  {heroEvent.offlineCounters
                                    .map((c) => c.name)
                                    .join(' & ')}
                                </span>
                              </div>
                            )
                          )}

                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            <Button size="sm" asChild>
                              <Link to={`/events/${heroEvent.slug}`}>
                                View Details
                                <ArrowRight className="h-3.5 w-3.5" />
                              </Link>
                            </Button>
                            {heroEvent.enquiryEnabled && heroEvent.status !== 'completed' && (
                              <Button size="sm" variant="outline" asChild>
                                <Link to={`/events/${heroEvent.slug}#enquiry-form`}>
                                  <MessageSquareText className="h-3.5 w-3.5 text-[#FF4FA3]" />
                                  Enquire Now
                                </Link>
                              </Button>
                            )}
                            {heroEvent.status !== 'completed' && heroEvent.contactNumbers?.[0] && (
                              <Button size="sm" variant="outline" asChild>
                                <a href={`tel:${heroEvent.contactNumbers[0]}`}>
                                  <Phone className="h-3.5 w-3.5 text-[#FF4FA3]" />
                                  {heroEvent.contactNumbers[0]}
                                </a>
                              </Button>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    {/* Confirmed Events Switcher */}
                    {featuredWorks.length > 1 && (
                      <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#A5A3B5]">
                          Switch Confirmed Event
                        </p>
                        <div className="grid gap-2 sm:grid-cols-2">
                          {featuredWorks.map((item, idx) => {
                            const isActive = idx === heroEventIdx
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => setHeroEventIdx(idx)}
                                className={cn(
                                  'flex items-center gap-2.5 rounded-xl border p-2 text-left transition-all',
                                  isActive
                                    ? 'border-[#7546FF]/70 bg-[#7546FF]/15 text-white shadow-[0_0_24px_-12px_rgba(117,70,255,0.8)]'
                                    : 'border-white/10 bg-[#080812]/60 text-[#A5A3B5] hover:border-white/25 hover:text-white',
                                )}
                              >
                                <img
                                  src={item.posterImage}
                                  alt={item.name}
                                  className="h-11 w-9 shrink-0 rounded-lg border border-white/10 object-cover object-top"
                                />
                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-xs font-semibold text-white">
                                    {item.name}
                                  </p>
                                  <p className="truncate text-[10px] text-[#A5A3B5]">
                                    {item.displayDate.replace(/^[^,]+,\s*/, '')} •{' '}
                                    {item.status === 'completed'
                                      ? 'Completed'
                                      : item.onlineScannerOnly
                                        ? 'Online Scanner'
                                        : item.city}
                                  </p>
                                </div>
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* 3. EVENT SEARCH INTERFACE */}
          <div className="mt-8 sm:mt-12">
            <EventSearchBar />
          </div>
        </div>
      </section>

      {/* 4. OUR WORKS — FEATURED ALWAR SHOWCASE */}
      {featuredWorks.length > 0 && (
        <section id="our-works" className="container scroll-mt-24 py-10 sm:py-20">
          <SectionHeader
            eyebrow="Our Works • Confirmed Alwar Events"
            title="Featured Events & Collaborations"
            description="Official events powered, managed, and showcased on Festic across Alwar, Rajasthan."
            actionLabel="View All Events"
            actionTo="/events"
            className="mb-6 sm:mb-8"
          />

          <div className="space-y-6 sm:space-y-8">
            {featuredWorks.map((work, workIdx) => {
              const isReversed = workIdx % 2 === 1
              return (
                <div
                  key={work.id}
                  className="relative overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-br from-[#131328] via-[#101020] to-[#1A102B] p-4 sm:rounded-3xl sm:p-8 lg:p-10"
                >
                  <div
                    className={cn(
                      'pointer-events-none absolute top-0 h-72 w-72 rounded-full blur-[110px]',
                      isReversed
                        ? 'left-0 bg-[#7546FF]/15'
                        : 'right-0 bg-[#FF4FA3]/15',
                    )}
                  />
                  <div className="relative grid items-start gap-8 lg:grid-cols-[0.82fr_1.18fr]">
                    <div className={cn('grid gap-3', isReversed && 'lg:order-2')}>
                      <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#080812]">
                        <img
                          src={work.posterImage}
                          alt={work.name}
                          loading="lazy"
                          className="max-h-[540px] w-full object-contain"
                        />
                      </div>
                      {work.galleryImages && work.galleryImages.length > 1 && (
                        <Link
                          to={`/events/${work.slug}`}
                          className="group/posters flex items-center gap-3 rounded-2xl border border-white/10 bg-[#080812]/70 p-2.5 transition-colors hover:border-[#7546FF]/50"
                        >
                          <div className="flex shrink-0 -space-x-2">
                            {work.galleryImages.slice(1).map((imgUrl, gIdx) => (
                              <img
                                key={imgUrl}
                                src={imgUrl}
                                alt={`${work.name} official poster ${gIdx + 2}`}
                                className="h-14 w-11 rounded-lg border-2 border-[#080812] object-cover object-top shadow-md transition-transform group-hover/posters:translate-x-0.5"
                              />
                            ))}
                          </div>
                          <div className="min-w-0 flex-1 text-xs">
                            <p className="font-semibold text-white group-hover/posters:text-[#D9C7FF]">
                              {work.galleryImages.length} Official Posters Included
                            </p>
                            <p className="mt-0.5 leading-snug text-[#A5A3B5]">
                              {work.status === 'completed'
                                ? 'Event completed successfully — view posters & recap.'
                                : work.offlineCounters?.length
                                  ? 'View all posters, pass info, counters & enquiry form.'
                                  : 'View all posters, guest-list rules & details.'}
                            </p>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0 text-[#A5A3B5] transition-transform group-hover/posters:translate-x-0.5 group-hover/posters:text-white" />
                        </Link>
                      )}
                    </div>

                    <div className={cn('space-y-5 sm:space-y-6', isReversed && 'lg:order-1')}>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="confirmed">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {work.status === 'completed' ? 'Completed Successfully' : 'Confirmed Event'}
                        </Badge>
                        <Badge variant="pink">{work.category}</Badge>
                        {work.onlineScannerOnly && work.status !== 'completed' && (
                          <Badge variant="default">
                            <QrCode className="h-3.5 w-3.5" />
                            Online Scanner Only
                          </Badge>
                        )}
                      </div>

                      <div className="space-y-4">
                        <h3 className="font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
                          {work.name}
                        </h3>
                        <EventAboutContent event={work} compact />
                      </div>

                      {/* Key Event Specs */}
                      <div className="grid gap-2.5 sm:grid-cols-2">
                        <div className="rounded-xl border border-white/10 bg-[#080812]/65 p-3.5">
                          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#A5A3B5]">
                            <Calendar className="h-3.5 w-3.5 text-[#FF4FA3]" />
                            <span>Date &amp; Party Time</span>
                          </div>
                          <p className="mt-1 text-sm font-semibold text-white">
                            {work.displayDate} • {work.time}
                          </p>
                        </div>
                        <div className="rounded-xl border border-white/10 bg-[#080812]/65 p-3.5">
                          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#A5A3B5]">
                            <MapPin className="h-3.5 w-3.5 text-[#7546FF]" />
                            <span>Venue</span>
                          </div>
                          <p className="mt-1 text-sm font-semibold text-white">
                            {work.venue}
                          </p>
                        </div>
                      </div>

                      {/* Organiser / Management Credits */}
                      <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#C8C5D6]">
                        <span>
                          Organised By:{' '}
                          <strong className="text-white">{work.organiser.name}</strong>
                        </span>
                        {work.organiser.managedBy && (
                          <span>
                            Managed By:{' '}
                            <strong className="text-white">
                              {work.organiser.managedBy}
                            </strong>
                          </span>
                        )}
                        {work.organiser.prManagedBy && (
                          <span>
                            PR Managed By:{' '}
                            <strong className="text-white">
                              {work.organiser.prManagedBy}
                            </strong>
                          </span>
                        )}
                        {work.organiser.ticketingPartner && (
                          <span>
                            Ticketing Partner:{' '}
                            <strong className="text-white">
                              {work.organiser.ticketingPartner}
                            </strong>
                          </span>
                        )}
                      </div>

                      {/* Completed / Entry Policy Banner */}
                      {work.status === 'completed' ? (
                        <div className="flex items-start gap-3 rounded-2xl border border-emerald-400/35 bg-emerald-500/12 p-4">
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                          <div className="space-y-0.5">
                            <p className="text-xs font-bold uppercase tracking-wider text-emerald-200">
                              Event Completed Successfully
                            </p>
                            <p className="text-xs leading-relaxed text-emerald-100/85">
                              Thank you to everyone who joined us on {work.displayDate} at {work.venue}. Enquiries and reservations are now closed.
                            </p>
                          </div>
                        </div>
                      ) : (
                        work.entryPolicy && (
                          <div className="flex items-start gap-3 rounded-2xl border border-[#7546FF]/40 bg-[#7546FF]/12 p-4">
                            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#FF4FA3]" />
                            <div className="space-y-0.5">
                              <p className="text-xs font-bold uppercase tracking-wider text-[#EFE8FF]">
                                Entry Valid Only With Online Scanner
                              </p>
                              <p className="text-xs leading-relaxed text-[#D7D2E6]">
                                {work.entryPolicy}
                              </p>
                            </div>
                          </div>
                        )
                      )}

                      {/* Highlights */}
                      <div className="grid gap-2.5 sm:grid-cols-2">
                        {work.eventHighlights.slice(0, 6).map((item) => (
                          <div
                            key={item}
                            className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#080812]/60 p-3 text-xs leading-relaxed text-[#DFDCEB]"
                          >
                            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4FA3]" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>

                      {/* Offline Ticket Counters (if applicable) */}
                      {work.offlineCounters && work.offlineCounters.length > 0 && (
                        <div className="grid gap-3 sm:grid-cols-2">
                          {work.offlineCounters.map((counter) => (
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
                          <Link to={`/events/${work.slug}`}>
                            {work.galleryImages && work.galleryImages.length > 1
                              ? 'View Posters & Details'
                              : 'View Event Details'}
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </Button>
                        {work.enquiryEnabled && work.status !== 'completed' && (
                          <Button
                            size="lg"
                            variant="outline"
                            className="w-full sm:w-auto"
                            asChild
                          >
                            <Link to={`/events/${work.slug}#enquiry-form`}>
                              <MessageSquareText className="h-4 w-4 text-[#FF4FA3]" />
                              Send Enquiry
                            </Link>
                          </Button>
                        )}
                        {work.status !== 'completed' && work.contactNumbers?.[0] && (
                          <Button
                            size="lg"
                            variant="outline"
                            className="w-full sm:w-auto"
                            asChild
                          >
                            <a href={`tel:${work.contactNumbers[0]}`}>
                              <Phone className="h-4 w-4 text-[#FF4FA3]" />
                              {work.onlineScannerOnly
                                ? `Reservations: ${work.contactNumbers.join(' / ')}`
                                : work.contactNumbers.join(' / ')}
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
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
          description="Built for fast local event discovery and direct pass enquiries."
          align="center"
          className="mb-8 sm:mb-12"
        />

        <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
          {[
            {
              step: '01',
              icon: Compass,
              title: 'Discover Alwar Events',
              body: 'Browse verified venues, timings, official posters, and entry rules across Alwar.',
            },
            {
              step: '02',
              icon: Ticket,
              title: 'Check Entry & Pass Info',
              body: 'Review guest-list rules, online scanner requirements, pass tiers, and counter locations.',
            },
            {
              step: '03',
              icon: QrCode,
              title: 'Enquire or Book Direct',
              body: 'Submit an enquiry online, call the organiser helpline, or visit official ticket counters.',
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

      {/* 10. FINAL CTA */}
      <section className="container pt-6 pb-4 sm:pt-10 sm:pb-8">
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
              Celebrate This Season in Alwar
            </h2>
            <p className="text-sm leading-relaxed text-[#A5A3B5] sm:text-base">
              Explore our featured Christmas &amp; New Year celebrations across
              Alwar, or partner with Festic to showcase your upcoming event.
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

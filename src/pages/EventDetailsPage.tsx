import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  BadgeCheck,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Heart,
  Info,
  MapPin,
  Maximize2,
  MessageSquareText,
  Phone,
  QrCode,
  Share2,
  ShieldCheck,
  Shirt,
  Sparkles,
  Store,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { EnquiryForm } from '@/components/events/EnquiryForm'
import { EVENTS } from '@/data/events'
import { useFestic } from '@/hooks/useFestic'
import { cn } from '@/utils/cn'
import { formatINR } from '@/utils/format'

export function EventDetailsPage() {
  const { slug } = useParams<{ slug: string }>()
  const { isEventSaved, toggleSaveEvent } = useFestic()

  const event = useMemo(() => EVENTS.find((e) => e.slug === slug), [slug])
  const [selectedTierId, setSelectedTierId] = useState<string>('')
  const [activePosterIdx, setActivePosterIdx] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)

  useEffect(() => {
    setSelectedTierId('')
    setActivePosterIdx(0)
    setLightboxOpen(false)
  }, [slug])

  if (!event) {
    return (
      <div className="container py-24 text-center">
        <h1 className="font-display text-3xl font-extrabold text-white">
          Event Not Found
        </h1>
        <p className="mt-2 text-sm text-[#A5A3B5]">
          The event you’re looking for is not currently listed.
        </p>
        <Button className="mt-6" asChild>
          <Link to="/events">Back to Event Discovery</Link>
        </Button>
      </div>
    )
  }

  const posterList =
    event.galleryImages && event.galleryImages.length > 0
      ? event.galleryImages
      : [event.posterImage]
  const activePoster = posterList[activePosterIdx] ?? event.posterImage

  const activeTier =
    event.ticketCategories.find((t) => t.id === selectedTierId) ??
    event.ticketCategories[0]

  const saved = isEventSaved(event.id)

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopiedLink(true)
      setTimeout(() => setCopiedLink(false), 2000)
    } catch {
      setCopiedLink(false)
    }
  }

  return (
    <div className="pb-28 lg:pb-20">
      {/* Top Breadcrumb & Poster Backdrop */}
      <section className="relative overflow-hidden border-b border-white/10 pt-5 pb-8 sm:pt-8 sm:pb-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 scale-110 bg-cover bg-center opacity-20 blur-3xl transition-all duration-500"
          style={{ backgroundImage: `url(${activePoster})` }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080812]/80 via-[#080812]/90 to-[#080812]"
        />

        <div className="container relative">
          <Link
            to="/events"
            className="mb-4 inline-flex min-h-[36px] items-center gap-2 text-xs font-semibold text-[#A5A3B5] hover:text-white sm:mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all events
          </Link>

          <div className="grid gap-6 lg:grid-cols-[360px_1fr] lg:gap-8">
            {/* Poster + Switcher */}
            <div className="mx-auto w-full max-w-[300px] space-y-3 sm:max-w-[360px]">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Open poster fullscreen"
                className="group relative block w-full overflow-hidden rounded-3xl border border-white/15 bg-[#0B0B16] shadow-2xl transition-colors hover:border-[#7546FF]/60"
              >
                <img
                  src={activePoster}
                  alt={event.name}
                  className="max-h-[480px] w-full object-contain"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#080812]/80 px-2.5 py-1 text-[11px] font-medium text-white opacity-90 backdrop-blur-md transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3 w-3 text-[#FF4FA3]" />
                  Zoom
                </span>
              </button>
              {posterList.length > 1 && (
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {posterList.map((imgUrl, idx) => (
                      <button
                        key={imgUrl}
                        type="button"
                        onClick={() => setActivePosterIdx(idx)}
                        aria-label={`Show poster ${idx + 1} of ${posterList.length}`}
                        aria-pressed={idx === activePosterIdx}
                        className={cn(
                          'overflow-hidden rounded-xl border-2 transition-all',
                          idx === activePosterIdx
                            ? 'border-[#FF4FA3] shadow-neon-pink'
                            : 'border-white/15 opacity-70 hover:opacity-100',
                        )}
                      >
                        <img
                          src={imgUrl}
                          alt={`${event.name} poster ${idx + 1}`}
                          className="h-16 w-12 object-cover object-top"
                        />
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-[#A5A3B5]">
                    Official Posters ({activePosterIdx + 1}/{posterList.length}) • Tap poster to zoom
                  </p>
                </div>
              )}
            </div>

            {/* Event Core Meta */}
            <div className="flex flex-col justify-start space-y-5 lg:pt-2">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="confirmed">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Confirmed Event
                  </Badge>
                  <Badge variant="default">{event.category}</Badge>
                  {event.onlineScannerOnly && (
                    <Badge variant="pink">
                      <QrCode className="h-3.5 w-3.5" />
                      Online Scanner Only
                    </Badge>
                  )}
                  {event.dressCode && (
                    <Badge variant="outline">{event.dressCode}</Badge>
                  )}
                </div>

                <h1 className="font-display text-2xl font-extrabold leading-snug text-white sm:text-4xl lg:text-5xl">
                  {event.name}
                </h1>
                <p className="max-w-2xl text-sm leading-relaxed text-[#C7C4D6] sm:text-base">
                  {event.tagline}
                </p>

                {/* Meta Grid */}
                <div className="grid grid-cols-2 gap-2.5 pt-1 sm:gap-3 sm:pt-2 lg:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-[#101020]/85 p-3 sm:p-3.5">
                    <div className="flex items-center gap-1.5 text-xs text-[#A5A3B5] sm:gap-2">
                      <Calendar className="h-4 w-4 shrink-0 text-[#7546FF]" />
                      <span>Date</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-white sm:text-base">
                      {event.displayDate}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#101020]/85 p-3 sm:p-3.5">
                    <div className="flex items-center gap-1.5 text-xs text-[#A5A3B5] sm:gap-2">
                      <Clock className="h-4 w-4 shrink-0 text-[#FF4FA3]" />
                      <span>Time</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-white sm:text-base">{event.time}</p>
                  </div>
                  <div className="col-span-2 rounded-2xl border border-white/10 bg-[#101020]/85 p-3 sm:p-3.5 lg:col-span-1">
                    <div className="flex items-center gap-1.5 text-xs text-[#A5A3B5] sm:gap-2">
                      <MapPin className="h-4 w-4 shrink-0 text-[#7546FF]" />
                      <span>Venue</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-white sm:text-base">{event.venue}</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2.5 pt-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                {event.date === '2026-12-25' && (
                  <Button
                    size="lg"
                    className="col-span-2 w-full sm:w-auto"
                    asChild
                  >
                    <a href="#enquiry-form">
                      <MessageSquareText className="h-4 w-4" />
                      Send Enquiry
                    </a>
                  </Button>
                )}
                {event.contactNumbers?.[0] && (
                  <Button
                    size="lg"
                    variant={event.date === '2026-12-25' ? 'outline' : 'default'}
                    className="col-span-2 w-full sm:w-auto"
                    asChild
                  >
                    <a href={`tel:${event.contactNumbers[0]}`}>
                      <Phone className="h-4 w-4" />
                      {event.onlineScannerOnly ? 'Call for Reservations' : 'Call for Passes'} (
                      {event.contactNumbers[0]})
                    </a>
                  </Button>
                )}
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto"
                  onClick={() => toggleSaveEvent(event.id)}
                >
                  <Heart
                    className={cn(
                      'h-4 w-4',
                      saved && 'fill-[#FF4FA3] text-[#FF4FA3]',
                    )}
                  />
                  {saved ? 'Saved' : 'Save Event'}
                </Button>
                <Button size="lg" variant="ghost" className="w-full sm:w-auto" onClick={handleCopyLink}>
                  {copiedLink ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Share2 className="h-4 w-4" />
                      Share
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Booking Sidebar */}
      <section className="container pt-6 sm:pt-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:gap-10">
          <div className="min-w-0">
            {event.date === '2026-12-25' && <EnquiryForm />}
            <Tabs defaultValue="overview">
              <TabsList className="w-full justify-start overflow-x-auto no-scrollbar">
                <TabsTrigger value="overview" className="px-3 text-xs sm:px-4 sm:text-sm">
                  Overview &amp; Highlights
                </TabsTrigger>
                <TabsTrigger value="tiers" className="px-3 text-xs sm:px-4 sm:text-sm">
                  {event.offlineCounters?.length ? 'Passes & Counters' : 'Passes & Entry'}
                </TabsTrigger>
                <TabsTrigger value="venue" className="px-3 text-xs sm:px-4 sm:text-sm">
                  Venue &amp; Organiser
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-5 sm:space-y-6">
                <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0D0D1B] shadow-2xl">
                  {/* Ambient Header Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#7546FF]/20 blur-3xl"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-[#FF4FA3]/15 blur-3xl"
                  />

                  {/* Header */}
                  <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6 sm:py-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#7546FF]/40 bg-gradient-to-br from-[#7546FF]/25 to-[#FF4FA3]/20">
                        <Info className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
                          About This Event
                        </h2>
                        <p className="text-xs text-[#A5A3B5]">
                          Snapshot of the vibe, access &amp; essentials
                        </p>
                      </div>
                    </div>
                    <Badge variant="outline" className="border-white/15 bg-white/[0.04] text-[#E4DFEE]">
                      {event.category}
                    </Badge>
                  </div>

                  <div className="relative space-y-5 p-5 sm:p-6">
                    {/* Punchy Editorial Lead (no wall of text) */}
                    <div className="relative rounded-2xl border border-white/[0.08] bg-white/[0.025] py-3.5 pl-5 pr-4 sm:py-4">
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-3 left-2 w-[3px] rounded-full bg-gradient-to-b from-[#7546FF] via-[#B44CFF] to-[#FF4FA3]"
                      />
                      <p className="font-display text-[15px] font-medium leading-relaxed text-[#F1EFFA] sm:text-base">
                        {event.aboutIntro || event.tagline}
                      </p>
                    </div>

                    {/* Creative Bento Grid */}
                    {event.aboutFeatures && event.aboutFeatures.length > 0 && (
                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
                        {event.aboutFeatures.map((item, idx) => {
                          const accents = [
                            'from-[#7546FF]/15 border-[#7546FF]/25 text-[#C7B3FF]',
                            'from-[#FF4FA3]/15 border-[#FF4FA3]/25 text-[#FF9ECE]',
                            'from-[#38BDF8]/12 border-[#38BDF8]/25 text-[#93DBFC]',
                            'from-emerald-500/12 border-emerald-500/25 text-emerald-300',
                            'from-amber-500/12 border-amber-500/25 text-amber-200',
                            'from-[#A855F7]/15 border-[#A855F7]/25 text-[#DFB8FF]',
                          ]
                          const accent = accents[idx % accents.length]
                          return (
                            <div
                              key={item.label}
                              className={cn(
                                'group flex flex-col justify-between rounded-2xl border bg-gradient-to-br to-[#090913]/90 p-3.5 transition-transform duration-200 hover:-translate-y-0.5 sm:p-4',
                                accent.split(' ').slice(0, 2).join(' '),
                              )}
                            >
                              <span
                                className={cn(
                                  'text-[10px] font-semibold uppercase tracking-[0.14em]',
                                  accent.split(' ')[2],
                                )}
                              >
                                {item.label}
                              </span>
                              <p className="mt-1.5 font-display text-sm font-bold leading-snug text-white sm:text-[15px]">
                                {item.value}
                              </p>
                              {item.note && (
                                <p className="mt-1 text-[11px] leading-snug text-[#A5A3B5]">
                                  {item.note}
                                </p>
                              )}
                            </div>
                          )
                        })}
                      </div>
                    )}

                    {/* Dress Code Spotlight */}
                    {event.dressCode && (
                      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#FF4FA3]/30 bg-gradient-to-r from-[#FF4FA3]/12 via-[#181026] to-[#7546FF]/12 p-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FF4FA3]/35 bg-[#0B0B18]/80">
                            <Shirt className="h-5 w-5 text-[#FF8DC6]" />
                          </div>
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FF9ECE]">
                              Dress Code
                            </p>
                            <p className="mt-0.5 font-display text-sm font-bold text-white sm:text-base">
                              {event.dressCode.replace(/^dress\s*code:\s*/i, '')}
                            </p>
                          </div>
                        </div>
                        {/red/i.test(event.dressCode) &&
                          /black/i.test(event.dressCode) &&
                          /white/i.test(event.dressCode) && (
                            <div
                              className="flex items-center -space-x-1.5"
                              aria-label="Color palette: Red, Black, White"
                            >
                              <span
                                title="Red"
                                className="h-7 w-7 rounded-full border-2 border-[#0D0D1B] bg-[#E11D48] shadow-md ring-1 ring-white/20"
                              />
                              <span
                                title="Black"
                                className="h-7 w-7 rounded-full border-2 border-[#0D0D1B] bg-[#111116] shadow-md ring-1 ring-white/30"
                              />
                              <span
                                title="White"
                                className="h-7 w-7 rounded-full border-2 border-[#0D0D1B] bg-[#F8FAFC] shadow-md ring-1 ring-white/30"
                              />
                            </div>
                          )}
                      </div>
                    )}

                    {/* Compact Date/Time & Venue Strip */}
                    <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
                      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#080812]/70 px-4 py-3">
                        <Clock className="h-4 w-4 shrink-0 text-[#C7B3FF]" />
                        <div className="min-w-0">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A5A3B5]">
                            When
                          </p>
                          <p className="truncate text-xs font-semibold text-white sm:text-sm">
                            {event.displayDate} • {event.time}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#080812]/70 px-4 py-3">
                        <MapPin className="h-4 w-4 shrink-0 text-[#FF8DC6]" />
                        <div className="min-w-0">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A5A3B5]">
                            Where
                          </p>
                          <p className="truncate text-xs font-semibold text-white sm:text-sm">
                            {event.venue}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Organiser Credits Line */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-white/10 pt-4 text-xs text-[#B8B5C8]">
                      <span>
                        Organised by{' '}
                        <strong className="font-semibold text-white">
                          {event.organiser.name}
                        </strong>
                      </span>
                      {event.organiser.managedBy && (
                        <span>
                          Managed by{' '}
                          <strong className="font-semibold text-white">
                            {event.organiser.managedBy}
                          </strong>
                        </span>
                      )}
                      {event.organiser.prManagedBy && (
                        <span>
                          PR:{' '}
                          <strong className="font-semibold text-white">
                            {event.organiser.prManagedBy}
                          </strong>
                        </span>
                      )}
                      {event.organiser.ticketingPartner && (
                        <span>
                          Ticketing:{' '}
                          <strong className="font-semibold text-[#D5C3FF]">
                            {event.organiser.ticketingPartner}
                          </strong>
                        </span>
                      )}
                    </div>

                    {/* Subtle Tags */}
                    {event.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {event.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-0.5 text-[11px] text-[#9E9BB2]"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {event.entryPolicy && (
                  <div className="flex items-start gap-3 rounded-2xl border border-[#7546FF]/40 bg-gradient-to-r from-[#7546FF]/15 via-[#101020] to-[#FF4FA3]/10 p-4 sm:p-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#080812]/80">
                      <ShieldCheck className="h-5 w-5 text-[#FF4FA3]" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-display text-sm font-bold text-white sm:text-base">
                        Entry Requirement: Online Scanner Only
                      </p>
                      <p className="text-xs leading-relaxed text-[#D5D2E3] sm:text-sm">
                        {event.entryPolicy}
                      </p>
                    </div>
                  </div>
                )}

                <div className="space-y-4 rounded-3xl border border-white/10 bg-[#101020]/80 p-5 sm:p-6">
                  <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                    Event Highlights
                  </h3>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {event.eventHighlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#080812]/65 p-3.5 text-sm leading-relaxed text-[#DFDCEB]"
                      >
                        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4FA3]" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TabsContent>

              <TabsContent value="tiers" className="space-y-4">
                {event.ticketCategories.map((tier) => {
                  const isSelected = tier.id === activeTier.id
                  return (
                    <div
                      key={tier.id}
                      onClick={() => setSelectedTierId(tier.id)}
                      className={cn(
                        'cursor-pointer rounded-2xl border p-5 transition-all',
                        isSelected
                          ? 'border-[#7546FF] bg-[#7546FF]/10 shadow-neon-purple'
                          : 'border-white/10 bg-[#101020]/80 hover:border-white/25',
                      )}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <h3 className="font-display text-lg font-bold text-white">
                            {tier.name}
                          </h3>
                          <p className="mt-1 text-sm text-[#A5A3B5]">
                            {tier.description}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-display text-base font-bold text-[#FF9ECE]">
                            {tier.price !== null
                              ? formatINR(tier.price)
                              : tier.priceLabel || 'Pass Enquiry'}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {tier.perks.map((perk) => (
                          <span
                            key={perk}
                            className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#080812]/80 px-3 py-1 text-xs text-[#DCD9EA]"
                          >
                            <Check className="h-3 w-3 text-[#FF4FA3]" />
                            {perk}
                          </span>
                        ))}
                      </div>
                    </div>
                  )
                })}

                {event.entryPolicy && (
                  <div className="space-y-3 rounded-2xl border border-[#7546FF]/40 bg-[#101020]/85 p-6">
                    <div className="flex items-center gap-2.5">
                      <QrCode className="h-5 w-5 text-[#FF4FA3]" />
                      <h3 className="font-display text-xl font-bold text-white">
                        Online Scanner Verification
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[#D5D2E3]">
                      {event.entryPolicy}
                    </p>
                  </div>
                )}

                {event.offlineCounters && (
                  <div className="space-y-3 rounded-2xl border border-white/10 bg-[#101020]/80 p-6">
                    <h3 className="font-display text-xl font-bold text-white">
                      Official Offline Ticket Counters
                    </h3>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {event.offlineCounters.map((counter) => (
                        <div
                          key={counter.name}
                          className="rounded-xl border border-white/10 bg-[#080812]/70 p-4"
                        >
                          <div className="flex items-center gap-2 text-sm font-semibold text-white">
                            <Store className="h-4 w-4 text-[#FF4FA3]" />
                            <span>{counter.name}</span>
                          </div>
                          <p className="mt-1 text-xs text-[#A5A3B5]">
                            {counter.location}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="venue" className="space-y-6">
                <div className="space-y-3 rounded-2xl border border-white/10 bg-[#101020]/80 p-6">
                  <h3 className="font-display text-xl font-bold text-white">
                    Venue Details
                  </h3>
                  <p className="text-base font-semibold text-[#D6C5FF]">
                    {event.venue}
                  </p>
                  <p className="text-sm text-[#A5A3B5]">{event.venueAddress}</p>
                  {event.contactNumbers && (
                    <div className="flex flex-wrap items-center gap-3 pt-1 text-sm text-white">
                      <Phone className="h-4 w-4 text-[#FF4FA3]" />
                      <span>Event Helpline:</span>
                      {event.contactNumbers.map((num) => (
                        <a
                          key={num}
                          href={`tel:${num}`}
                          className="font-semibold text-[#D6C5FF] hover:underline"
                        >
                          {num}
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#101020]/80 p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <h3 className="font-display text-xl font-bold text-white">
                          {event.organiser.name}
                        </h3>
                        {event.organiser.verified && (
                          <BadgeCheck className="h-5 w-5 text-[#7546FF]" />
                        )}
                      </div>
                      <p className="text-sm text-[#A5A3B5]">
                        {event.organiser.tagline}
                      </p>
                      {event.organiser.managedBy && (
                        <p className="text-xs text-[#DCD9EA]">
                          Managed By:{' '}
                          <strong className="text-white">
                            {event.organiser.managedBy}
                          </strong>
                        </p>
                      )}
                      {event.organiser.prManagedBy && (
                        <p className="text-xs text-[#DCD9EA]">
                          PR Managed By:{' '}
                          <strong className="text-white">
                            {event.organiser.prManagedBy}
                          </strong>
                        </p>
                      )}
                      {event.organiser.ticketingPartner && (
                        <p className="text-xs text-[#DCD9EA]">
                          Ticketing Partner:{' '}
                          <strong className="text-white">
                            {event.organiser.ticketingPartner}
                          </strong>
                        </p>
                      )}
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link to="/sell-tickets">List Your Event</Link>
                    </Button>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Sticky Pass & Enquiry Box */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="space-y-5 rounded-3xl border border-white/15 bg-[#101020] p-6 shadow-2xl">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#A5A3B5]">
                  Pass Option
                </p>
                <p className="font-display text-lg font-bold text-white">
                  {activeTier.name}
                </p>
                <p className="mt-0.5 text-xs text-[#FF9ECE]">
                  {activeTier.price !== null
                    ? formatINR(activeTier.price)
                    : activeTier.priceLabel}
                </p>
              </div>

              <div className="space-y-2">
                {event.ticketCategories.map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedTierId(tier.id)}
                    className={cn(
                      'flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition-all',
                      tier.id === activeTier.id
                        ? 'border-[#7546FF] bg-[#7546FF]/15 text-white'
                        : 'border-white/10 bg-[#080812]/70 text-[#A5A3B5] hover:text-white',
                    )}
                  >
                    <span className="font-medium">{tier.name}</span>
                  </button>
                ))}
              </div>

              {event.contactNumbers?.[0] && (
                <Button size="lg" className="w-full" asChild>
                  <a href={`tel:${event.contactNumbers[0]}`}>
                    <Phone className="h-4 w-4" />
                    Call Organiser Desk
                  </a>
                </Button>
              )}

              {event.contactNumbers && (
                <div className="space-y-2 rounded-xl border border-white/10 bg-[#080812]/75 p-3.5 text-xs text-[#C9C6D8]">
                  <p className="font-semibold text-white">
                    {event.onlineScannerOnly
                      ? 'Reservations & Entry Policy'
                      : 'Direct Booking Enquiries'}
                  </p>
                  <p className="leading-relaxed">
                    Call {event.contactNumbers.join(' / ')}
                    {event.offlineCounters && event.offlineCounters.length > 0
                      ? ` or visit ${event.offlineCounters
                          .map((c) => `${c.name} (${c.location.split(',')[0]})`)
                          .join(' & ')}.`
                      : '.'}
                  </p>
                  {event.entryPolicy && (
                    <div className="flex items-start gap-2 rounded-lg border border-[#FF4FA3]/25 bg-[#FF4FA3]/10 px-2.5 py-2 text-[11px] leading-relaxed text-[#FFE3F0]">
                      <QrCode className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF4FA3]" />
                      <span>Entry is valid only with an online scanner.</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>

      {/* Sticky Mobile Action Bar */}
      <div className="fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom,0px))] z-30 border-t border-white/10 bg-[#0B0B18]/95 px-4 py-2.5 backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-[11px] font-medium text-[#A5A3B5]">
              {activeTier.name}
            </p>
            <p className="truncate font-display text-sm font-bold text-[#FF9ECE]">
              {activeTier.price !== null
                ? formatINR(activeTier.price)
                : activeTier.priceLabel || 'Pass Enquiry'}
            </p>
          </div>
          {event.date === '2026-12-25' ? (
            <Button size="sm" className="h-10 shrink-0 px-4" asChild>
              <a href="#enquiry-form">
                <MessageSquareText className="h-4 w-4" />
                Enquire Now
              </a>
            </Button>
          ) : event.contactNumbers?.[0] ? (
            <Button size="sm" className="h-10 shrink-0 px-4" asChild>
              <a href={`tel:${event.contactNumbers[0]}`}>
                <Phone className="h-4 w-4" />
                Call to Book
              </a>
            </Button>
          ) : (
            <Button
              size="sm"
              className="h-10 shrink-0 px-4"
              onClick={() => toggleSaveEvent(event.id)}
            >
              <Heart className={cn('h-4 w-4', saved && 'fill-current')} />
              {saved ? 'Saved' : 'Save Event'}
            </Button>
          )}
        </div>
      </div>

      {/* Poster Lightbox Dialog */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-3xl border-white/15 bg-[#080812]/95 p-3 sm:p-5">
          <DialogTitle className="pr-8 text-sm sm:text-base">
            {event.name}{' '}
            {posterList.length > 1 && (
              <span className="font-normal text-[#A5A3B5]">
                ({activePosterIdx + 1}/{posterList.length})
              </span>
            )}
          </DialogTitle>
          <div className="relative flex items-center justify-center overflow-hidden rounded-2xl bg-black/50">
            <img
              src={activePoster}
              alt={`${event.name} poster ${activePosterIdx + 1}`}
              className="max-h-[75dvh] w-auto object-contain"
            />
            {posterList.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous poster"
                  onClick={() =>
                    setActivePosterIdx(
                      (prev) => (prev - 1 + posterList.length) % posterList.length,
                    )
                  }
                  className="absolute left-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#080812]/85 text-white backdrop-blur-md transition-colors hover:border-[#FF4FA3]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next poster"
                  onClick={() =>
                    setActivePosterIdx((prev) => (prev + 1) % posterList.length)
                  }
                  className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#080812]/85 text-white backdrop-blur-md transition-colors hover:border-[#FF4FA3]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

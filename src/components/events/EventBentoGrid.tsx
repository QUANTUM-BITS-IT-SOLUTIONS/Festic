import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Heart,
  Layers,
  MapPin,
  MessageSquareText,
  QrCode,
  Sparkles,
} from 'lucide-react'
import { motion } from 'framer-motion'
import {
  DressCodeSwatches,
  formatDressCodeValue,
  hasRedBlackWhitePalette,
} from '@/components/events/EventAboutContent'
import { EventCard } from '@/components/events/EventCard'
import { SpotlightCard, TiltCard } from '@/components/common/PremiumMotion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useFestic } from '@/hooks/useFestic'
import type { FesticEvent } from '@/types'
import { cn } from '@/utils/cn'
import { formatINR } from '@/utils/format'

interface EventWideCardProps {
  event: FesticEvent
  index?: number
  className?: string
}

/**
 * Full-bleed asymmetric horizontal showcase card used to fill wider bento slots
 * with zero empty black space and zero cropped poster artwork.
 */
export function EventWideCard({ event, index = 0, className }: EventWideCardProps) {
  const { isEventSaved, toggleSaveEvent } = useFestic()
  const saved = isEventSaved(event.id)
  const isCompleted = event.status === 'completed'
  const showEnquiry = Boolean(event.enquiryEnabled && !isCompleted)

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.2), ease: [0.22, 1, 0.36, 1] }}
      className={cn('h-full', className)}
    >
      <div className={cn('glass-card glass-panel-hover h-full rounded-3xl', !isCompleted && 'border-beam')}>
        <SpotlightCard
          className="h-full rounded-3xl"
          contentClassName="grid h-full grid-cols-1 md:grid-cols-[0.9fr_1.1fr]"
        >
          {/* Left: Full-bleed poster with ambient blurred fill (no black letterbox bars) */}
          <Link
            to={`/events/${event.slug}`}
            className="group relative flex min-h-[280px] items-center justify-center overflow-hidden bg-[#0D0B1D] md:min-h-[380px]"
          >
            <img
              src={event.posterImage}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-55 blur-2xl saturate-150 transition-transform duration-700 group-hover:scale-[1.32]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B18]/75 via-[#0B0B18]/15 to-[#0B0B18]/25"
            />
            <img
              src={event.posterImage}
              alt={event.name}
              loading="lazy"
              className="relative z-10 h-full max-h-[440px] w-full object-contain p-3 drop-shadow-[0_20px_40px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:scale-[1.03]"
            />

            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                toggleSaveEvent(event.id)
              }}
              aria-label={saved ? 'Remove from saved events' : 'Save event'}
              className={cn(
                'glass-pill absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full transition-all',
                saved
                  ? 'border-[#FF4FA3]/60 bg-[#FF4FA3]/30 text-[#FF4FA3]'
                  : 'text-white/90 hover:border-white/40 hover:text-white',
              )}
            >
              <Heart className={cn('h-4 w-4', saved && 'fill-current')} />
            </button>

            {event.galleryImages && event.galleryImages.length > 1 && (
              <span className="glass-pill absolute bottom-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold text-white">
                <Layers className="h-3 w-3 text-[#FF4FA3]" />
                {event.galleryImages.length} Official Posters
              </span>
            )}
          </Link>

          {/* Right: Rich editorial details filling the frame */}
          <div className="flex flex-col justify-between gap-5 p-5 sm:p-7">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="confirmed">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {isCompleted ? 'Completed Successfully' : 'Confirmed Event'}
                </Badge>
                <Badge variant="pink">{event.category}</Badge>
                {event.onlineScannerOnly && !isCompleted && (
                  <Badge variant="default">
                    <QrCode className="h-3.5 w-3.5" />
                    Online Scanner
                  </Badge>
                )}
              </div>

              <div>
                <Link
                  to={`/events/${event.slug}`}
                  className="font-display text-2xl font-extrabold leading-snug text-white transition-colors hover:text-[#DFD2FF] sm:text-[1.7rem]"
                >
                  {event.name}
                </Link>
                <p className="mt-2 text-sm leading-relaxed text-[#CFCBE0]">
                  {event.aboutIntro || event.tagline}
                </p>
              </div>

              {/* Compact meta strip */}
              <div className="grid gap-2.5 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 backdrop-blur-md">
                  <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FF9ECE]">
                    <Calendar className="h-3 w-3" />
                    Date &amp; Time
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-white sm:text-[13px]">
                    {event.displayDate} • {event.time}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 backdrop-blur-md">
                  <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C7B3FF]">
                    <MapPin className="h-3 w-3" />
                    Venue
                  </p>
                  <p className="mt-0.5 truncate text-xs font-semibold text-white sm:text-[13px]">
                    {event.venue}
                  </p>
                </div>
              </div>

              {/* Highlights preview chips */}
              {event.aboutFeatures && event.aboutFeatures.length > 0 && (
                <div className="grid grid-cols-2 gap-2">
                  {event.aboutFeatures.slice(0, 4).map((feat) => (
                    <div
                      key={feat.label}
                      className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs"
                    >
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#FF4FA3]" />
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-white">{feat.value}</p>
                        <p className="truncate text-[10px] text-[#A5A3B5]">{feat.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {event.dressCode && (
                <div className="inline-flex max-w-full items-center gap-2 rounded-xl border border-[#FF4FA3]/25 bg-[#FF4FA3]/[0.08] px-3 py-1.5 text-xs font-medium text-[#F5D6E7]">
                  {hasRedBlackWhitePalette(event.dressCode) && (
                    <DressCodeSwatches size="sm" borderClassName="border-[#161026]" />
                  )}
                  <span className="truncate">
                    Dress Code: {formatDressCodeValue(event.dressCode)}
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A5A3B5]">
                  {isCompleted ? 'Status' : 'Access'}
                </p>
                <p
                  className={cn(
                    'font-display text-sm font-bold',
                    isCompleted ? 'text-emerald-300' : 'text-white',
                  )}
                >
                  {isCompleted
                    ? 'Completed Successfully'
                    : event.ticketPrice !== null
                      ? formatINR(event.ticketPrice)
                      : event.priceSummaryLabel}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {showEnquiry && (
                  <Button size="sm" variant="outline" asChild>
                    <Link to={`/events/${event.slug}#enquiry-form`}>
                      <MessageSquareText className="h-3.5 w-3.5 text-[#FF4FA3]" />
                      Enquire Now
                    </Link>
                  </Button>
                )}
                <Button size="sm" asChild>
                  <Link to={`/events/${event.slug}`}>
                    View Details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </motion.article>
  )
}

interface EventBentoGridProps {
  events: FesticEvent[]
}

/**
 * Adaptive asymmetric grid that eliminates empty black holes for 1, 2, or 3+ events.
 */
export function EventBentoGrid({ events }: EventBentoGridProps) {
  if (events.length === 1) {
    return (
      <TiltCard maxTilt={2.5} className="rounded-3xl">
        <EventWideCard event={events[0]} index={0} />
      </TiltCard>
    )
  }

  if (events.length === 2) {
    const [primary, secondary] = events
    return (
      <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:items-stretch">
        <EventWideCard event={primary} index={0} />
        <EventCard event={secondary} index={1} />
      </div>
    )
  }

  // 3+ events: asymmetric editorial bento rows (no trailing black hole)
  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {events.map((event, idx) => {
        const mod = idx % 3
        const remainder = events.length % 3
        const isLastSingle = remainder === 1 && idx === events.length - 1
        const isLastPair = remainder === 2 && idx >= events.length - 2

        if (isLastSingle) {
          return (
            <div key={event.id} className="lg:col-span-12">
              <EventWideCard event={event} index={idx} />
            </div>
          )
        }

        if (isLastPair) {
          const isFirstOfPair = idx === events.length - 2
          return isFirstOfPair ? (
            <div key={event.id} className="lg:col-span-8">
              <EventWideCard event={event} index={idx} />
            </div>
          ) : (
            <div key={event.id} className="lg:col-span-4">
              <EventCard event={event} index={idx} />
            </div>
          )
        }

        // Full 3-item asymmetric rhythm: 5 / 4 / 3? Too cramped for 3, use 5/3.5? No, use 2+1 split or 4/4/4 -> better: alternating 6+3+3? No, use alternating wide+normal rows of 2?
        // Cleanest legible asymmetric rhythm for 3 items: 1 wide (col-span-7) + 1 portrait (col-span-5) on first row, or 4/4/4 on multiples of 3.
        const colSpan =
          mod === 0 ? 'lg:col-span-4' : mod === 1 ? 'lg:col-span-4' : 'lg:col-span-4'
        return (
          <div key={event.id} className={colSpan}>
            <EventCard event={event} index={idx} />
          </div>
        )
      })}
    </div>
  )
}

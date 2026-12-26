import { Link } from 'react-router-dom'
import { Calendar, CheckCircle2, Heart, Layers, MapPin, QrCode } from 'lucide-react'
import { motion } from 'framer-motion'
import {
  DressCodeSwatches,
  formatDressCodeValue,
  hasRedBlackWhitePalette,
} from '@/components/events/EventAboutContent'
import { Badge } from '@/components/ui/badge'
import { TiltCard } from '@/components/common/PremiumMotion'
import { useFestic } from '@/hooks/useFestic'
import type { FesticEvent } from '@/types'
import { cn } from '@/utils/cn'
import { formatINR, formatShortDate } from '@/utils/format'

interface EventCardProps {
  event: FesticEvent
  index?: number
}

export function EventCard({ event, index = 0 }: EventCardProps) {
  const { isEventSaved, toggleSaveEvent } = useFestic()
  const saved = isEventSaved(event.id)
  const isCompleted = event.status === 'completed'
  const shortDate = formatShortDate(event.date)

  return (
    <motion.article
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.48, delay: Math.min(index * 0.08, 0.28), ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <TiltCard maxTilt={5} className="h-full rounded-2xl">
      <div className="glass-card glass-panel-hover group relative flex h-full flex-col overflow-hidden rounded-2xl">
      {/* Specular diagonal hover glint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr from-transparent via-white/[0.045] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0B0B18]">
        <Link to={`/events/${event.slug}`} className="block h-full w-full">
          <img
            src={event.posterImage}
            alt={event.name}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Bottom gradient fade */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080812]/90 via-transparent to-transparent" />

        {/* Top badges */}
        <div className="absolute left-3 right-3 top-3 flex items-start justify-between gap-2">
          <Badge variant="confirmed" className="backdrop-blur-md">
            <CheckCircle2 className="h-3 w-3" />
            {isCompleted ? 'Completed' : 'Confirmed Event'}
          </Badge>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              toggleSaveEvent(event.id)
            }}
            aria-label={saved ? 'Remove from saved events' : 'Save event'}
            className={cn(
              'flex h-11 w-11 shrink-0 items-center justify-center rounded-full border backdrop-blur-md transition-all sm:h-9 sm:w-9',
              saved
                ? 'border-[#FF4FA3]/60 bg-[#FF4FA3]/25 text-[#FF4FA3]'
                : 'border-white/15 bg-[#080812]/65 text-white/80 hover:border-white/35 hover:text-white',
            )}
          >
            <Heart className={cn('h-4 w-4', saved && 'fill-current')} />
          </button>
        </div>

        {/* Date pill & Category at bottom of image */}
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant="default" className="backdrop-blur-md">
              {event.category}
            </Badge>
            {event.galleryImages && event.galleryImages.length > 1 && (
              <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#080812]/80 px-2 py-0.5 text-[10px] font-medium text-[#E6E3F2] backdrop-blur-md">
                <Layers className="h-3 w-3 text-[#FF4FA3]" />
                {event.galleryImages.length} Posters
              </span>
            )}
          </div>
          <div className="flex flex-col items-center rounded-xl border border-white/15 bg-[#080812]/85 px-2.5 py-1.5 text-center backdrop-blur-md">
            <span className="text-[10px] font-bold tracking-wider text-[#FF4FA3]">
              {shortDate.month}
            </span>
            <span className="font-display text-base font-extrabold leading-none text-white">
              {shortDate.day}
            </span>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-normal text-[#A5A3B5]">
          <Calendar className="h-3.5 w-3.5 shrink-0 text-[#7546FF]" />
          <span>{event.displayDate}</span>
          <span>•</span>
          <span>{event.time}</span>
        </div>

        <Link
          to={`/events/${event.slug}`}
          className="font-display text-lg font-bold leading-snug tracking-normal text-white transition-colors group-hover:text-[#D9C7FF] line-clamp-2"
        >
          {event.name}
        </Link>

        <div className="mt-2.5 flex items-center gap-1.5 text-xs leading-normal text-[#A5A3B5]">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FF4FA3]" />
          <span className="truncate">{event.venue}</span>
        </div>

        {event.onlineScannerOnly && !isCompleted && (
          <div className="mt-2.5 inline-flex w-fit items-center gap-1.5 rounded-lg border border-[#7546FF]/35 bg-[#7546FF]/12 px-2.5 py-1 text-[11px] font-medium text-[#DFD2FF]">
            <QrCode className="h-3 w-3 shrink-0 text-[#FF4FA3]" />
            <span>Online Scanner Entry Only</span>
          </div>
        )}

        {isCompleted && (
          <div className="mt-2.5 inline-flex w-fit items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-500/12 px-2.5 py-1 text-[11px] font-medium text-emerald-200">
            <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-300" />
            <span>Completed Successfully</span>
          </div>
        )}

        {event.dressCode && (
          <div className="mb-3 mt-2 inline-flex max-w-full w-fit items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-[#DDD9EB]">
            {hasRedBlackWhitePalette(event.dressCode) && (
              <DressCodeSwatches size="sm" borderClassName="border-[#101020]" />
            )}
            <span className="truncate">{formatDressCodeValue(event.dressCode)}</span>
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-3.5">
          <div className="min-w-0 space-y-0.5">
            <p className="text-[11px] uppercase tracking-wider text-[#A5A3B5]">
              {isCompleted ? 'Status' : 'Tickets'}
            </p>
            <p
              className={cn(
                'truncate font-display text-sm font-bold leading-tight',
                isCompleted ? 'text-emerald-300' : 'text-white',
              )}
            >
              {isCompleted
                ? 'Completed'
                : event.ticketPrice !== null
                  ? formatINR(event.ticketPrice)
                  : event.priceSummaryLabel}
            </p>
          </div>

          <Link
            to={`/events/${event.slug}`}
            className="btn-sheen inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-xl bg-white/[0.08] px-4 text-xs font-semibold text-white transition-all hover:bg-gradient-to-r hover:from-[#7546FF] hover:to-[#FF4FA3] sm:h-9"
          >
            View Details
          </Link>
        </div>
      </div>
      </div>
      </TiltCard>
    </motion.article>
  )
}

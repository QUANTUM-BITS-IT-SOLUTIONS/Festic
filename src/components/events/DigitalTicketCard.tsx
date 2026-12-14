import { Calendar, Clock, MapPin, ShieldAlert, Ticket, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { QrCodeSvg } from '@/components/common/QrCodeSvg'
import { Badge } from '@/components/ui/badge'
import type { DemoBooking } from '@/types'
import { formatINR } from '@/utils/format'

interface DigitalTicketCardProps {
  booking: DemoBooking
  onRemove?: (id: string) => void
  compact?: boolean
}

export function DigitalTicketCard({
  booking,
  onRemove,
  compact = false,
}: DigitalTicketCardProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#14142B] via-[#101020] to-[#181028] shadow-[0_24px_60px_-15px_rgba(117,70,255,0.3)]">
      {/* Top Demo Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#7546FF]/15 px-5 py-2.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#E1D4FF]">
          <ShieldAlert className="h-3.5 w-3.5 text-[#FF4FA3]" />
          <span>DEMO PASS — Visual Preview Only</span>
        </div>
        <span className="font-mono text-xs font-semibold text-white/80">
          {booking.bookingCode}
        </span>
      </div>

      <div className="grid gap-5 p-4 sm:gap-6 sm:p-6 md:grid-cols-[1fr_auto] md:items-center">
        {/* Left Details */}
        <div className="space-y-4">
          <div className="flex items-start gap-3.5 sm:gap-4">
            <img
              src={booking.eventPoster}
              alt={booking.eventName}
              className="h-24 w-[72px] shrink-0 rounded-xl border border-white/15 object-cover"
            />
            <div className="min-w-0">
              <div className="mb-1.5 flex flex-wrap items-center gap-2">
                <Badge variant="neon">{booking.tierName}</Badge>
                <Badge variant="outline">Qty: {booking.quantity}</Badge>
              </div>
              <Link
                to={`/events/${booking.eventSlug}`}
                className="font-display text-xl font-bold leading-snug text-white hover:text-[#D5C3FF] transition-colors line-clamp-2"
              >
                {booking.eventName}
              </Link>
              <p className="mt-1 text-xs text-[#A5A3B5]">
                Attendee:{' '}
                <span className="font-medium text-white">{booking.attendeeName}</span>
              </p>
            </div>
          </div>

          <div className="grid gap-2.5 rounded-2xl border border-white/10 bg-[#080812]/65 p-3.5 text-xs text-[#A5A3B5] sm:grid-cols-3">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 shrink-0 text-[#7546FF]" />
              <span className="text-white">{booking.eventDate}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 shrink-0 text-[#FF4FA3]" />
              <span className="text-white">{booking.eventTime}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-[#7546FF]" />
              <span className="truncate text-white">{booking.venue}</span>
            </div>
          </div>

          {!compact && (
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#A5A3B5]">
              <div className="flex items-center gap-2">
                <Ticket className="h-4 w-4 text-[#FF4FA3]" />
                <span>
                  {booking.totalAmount !== null
                    ? `Preview Total: ${formatINR(booking.totalAmount)}`
                    : 'Counter / Organiser Pass Enquiry Preview'}
                </span>
              </div>
              {onRemove && (
                <button
                  type="button"
                  onClick={() => onRemove(booking.id)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-rose-500/25 bg-rose-500/10 px-3 py-1.5 text-xs text-rose-300 transition-colors hover:bg-rose-500/20"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove Pass
                </button>
              )}
            </div>
          )}
        </div>

        {/* Perforation Divider + QR */}
        <div className="relative flex flex-col items-center justify-center border-t border-dashed border-white/20 pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
          <QrCodeSvg value={booking.qrPayload} size={compact ? 116 : 136} />
          <p className="mt-2.5 font-mono text-[11px] uppercase tracking-widest text-[#A5A3B5]">
            Preview QR
          </p>
        </div>
      </div>
    </div>
  )
}

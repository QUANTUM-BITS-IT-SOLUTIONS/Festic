import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, QrCode, ShieldAlert, Ticket } from 'lucide-react'
import { QrCodeSvg } from '@/components/common/QrCodeSvg'
import { DigitalTicketCard } from '@/components/events/DigitalTicketCard'
import { EventCard } from '@/components/events/EventCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { EVENTS } from '@/data/events'
import { useFestic } from '@/hooks/useFestic'
import type { DemoBooking } from '@/types'

export function MyTicketsPage() {
  const { demoBookings, removeDemoBooking, savedEventIds } = useFestic()
  const [inspectTicket, setInspectTicket] = useState<DemoBooking | null>(null)

  const savedEvents = useMemo(
    () => EVENTS.filter((e) => savedEventIds.includes(e.id)),
    [savedEventIds],
  )

  return (
    <div className="container space-y-8 py-6 sm:space-y-14 sm:py-14">
      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
        <div className="space-y-2 sm:space-y-2.5">
          <Badge variant="pink">Ticket Wallet</Badge>
          <h1 className="font-display text-3xl font-extrabold text-white sm:text-5xl">
            My Tickets
          </h1>
          <p className="max-w-2xl text-sm text-[#A5A3B5] sm:text-base">
            Pass previews generated in this browser are stored locally for QR
            visualization.
          </p>
        </div>
        <Button className="w-full sm:w-auto" asChild>
          <Link to="/events">
            <Ticket className="h-4 w-4" />
            Explore Events
          </Link>
        </Button>
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-amber-400/25 bg-amber-500/10 p-4 text-xs sm:text-sm text-amber-100">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
        <span>
          <strong>Preview Notice:</strong> Online payment is not enabled. Passes
          shown here are browser-saved previews; contact official event
          counters for confirmed entry passes.
        </span>
      </div>

      {demoBookings.length > 0 ? (
        <div className="space-y-6">
          {demoBookings.map((booking) => (
            <div key={booking.id} className="space-y-2">
              <DigitalTicketCard
                booking={booking}
                onRemove={removeDemoBooking}
              />
              <div className="flex justify-end">
                <Button
                  size="sm"
                  variant="ghost"
                  className="w-full sm:w-auto"
                  onClick={() => setInspectTicket(booking)}
                >
                  <QrCode className="h-4 w-4 text-[#FF4FA3]" />
                  Enlarge QR Code
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-white/10 bg-[#101020]/80 px-6 py-16 text-center">
          <Ticket className="mx-auto mb-3 h-10 w-10 text-[#7546FF]" />
          <h2 className="font-display text-2xl font-bold text-white">
            No Saved Pass Previews Yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#A5A3B5]">
            Open any event page and create a pass preview to see it here with
            its QR code.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link to="/events">Browse Events</Link>
            </Button>
          </div>
        </div>
      )}

      <section className="space-y-6 border-t border-white/10 pt-10">
        <div className="flex items-center gap-2.5">
          <Heart className="h-5 w-5 text-[#FF4FA3]" />
          <h2 className="font-display text-2xl font-bold text-white">
            Saved Events ({savedEvents.length})
          </h2>
        </div>

        {savedEvents.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {savedEvents.map((event, idx) => (
              <EventCard key={event.id} event={event} index={idx} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-[#A5A3B5]">
            Tap the heart icon on any event card to bookmark it here.
          </p>
        )}
      </section>

      <Dialog
        open={Boolean(inspectTicket)}
        onOpenChange={(open) => !open && setInspectTicket(null)}
      >
        <DialogContent className="text-center">
          <DialogHeader className="text-center">
            <DialogTitle className="text-center">
              {inspectTicket?.eventName}
            </DialogTitle>
            <DialogDescription className="text-center">
              Pass Preview • {inspectTicket?.bookingCode}
            </DialogDescription>
          </DialogHeader>
          {inspectTicket && (
            <div className="flex flex-col items-center gap-4 py-3">
              <QrCodeSvg value={inspectTicket.qrPayload} size={200} />
              <div className="space-y-1 text-xs text-[#A5A3B5]">
                <p className="font-semibold text-white">
                  {inspectTicket.tierName} × {inspectTicket.quantity}
                </p>
                <p>{inspectTicket.venue}</p>
                <p className="text-amber-300">
                  Preview QR Only — Not for Real Venue Entry
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

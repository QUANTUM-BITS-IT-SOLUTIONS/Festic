import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import {
  ArrowLeft,
  Calendar,
  Check,
  MapPin,
  Minus,
  Plus,
  QrCode,
  ShieldAlert,
  Sparkles,
  Ticket,
} from 'lucide-react'
import { DigitalTicketCard } from '@/components/events/DigitalTicketCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { EVENTS } from '@/data/events'
import { useFestic } from '@/hooks/useFestic'
import type { DemoBooking } from '@/types'
import { cn } from '@/utils/cn'
import { formatINR } from '@/utils/format'

const attendeeSchema = z.object({
  fullName: z.string().min(2, 'Please enter at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z
    .string()
    .min(10, 'Enter a valid 10-digit mobile number')
    .max(15, 'Mobile number is too long'),
})

type AttendeeFormValues = z.infer<typeof attendeeSchema>

export function BookingPage() {
  const { eventId } = useParams<{ eventId: string }>()
  const [searchParams] = useSearchParams()
  const { demoUser, addDemoBooking } = useFestic()

  const event = useMemo(() => EVENTS.find((e) => e.id === eventId), [eventId])
  const initialTierId =
    searchParams.get('tier') ?? event?.ticketCategories[0]?.id ?? ''

  const [selectedTierId, setSelectedTierId] = useState(initialTierId)
  const [quantity, setQuantity] = useState(1)
  const [createdDemoPass, setCreatedDemoPass] = useState<DemoBooking | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AttendeeFormValues>({
    resolver: zodResolver(attendeeSchema),
    defaultValues: {
      fullName: demoUser?.name ?? '',
      email: demoUser?.email ?? '',
      phone: demoUser?.phone ?? '',
    },
  })

  if (!event) {
    return (
      <div className="container py-24 text-center">
        <h1 className="font-display text-3xl font-extrabold text-white">
          Event Not Found
        </h1>
        <p className="mt-2 text-sm text-[#A5A3B5]">
          We couldn’t find that event.
        </p>
        <Button className="mt-6" asChild>
          <Link to="/events">Browse Events</Link>
        </Button>
      </div>
    )
  }

  const activeTier =
    event.ticketCategories.find((t) => t.id === selectedTierId) ??
    event.ticketCategories[0]

  const totalPreview =
    activeTier.price !== null ? activeTier.price * quantity : null

  const onSubmit = (values: AttendeeFormValues) => {
    const code = `FST-PASS-${Math.random().toString(36).substring(2, 7).toUpperCase()}`
    const booking: DemoBooking = {
      id: `demo-bk-${Date.now().toString(36)}`,
      bookingCode: code,
      eventId: event.id,
      eventSlug: event.slug,
      eventName: event.name,
      eventPoster: event.posterImage,
      eventDate: event.displayDate,
      eventTime: event.time,
      venue: event.venue,
      city: event.city,
      tierId: activeTier.id,
      tierName: activeTier.name,
      quantity,
      unitPrice: activeTier.price,
      totalAmount: totalPreview,
      attendeeName: values.fullName.trim(),
      attendeeEmail: values.email.trim(),
      attendeePhone: values.phone.trim(),
      bookedAt: new Date().toISOString(),
      qrPayload: `FESTIC-PREVIEW|${code}|${event.id}|${activeTier.id}|QTY:${quantity}`,
      isDemoPass: true,
    }
    addDemoBooking(booking)
    setCreatedDemoPass(booking)
  }

  if (createdDemoPass) {
    return (
      <div className="container max-w-4xl py-12 sm:py-16">
        <div className="mb-8 rounded-3xl border border-amber-400/30 bg-amber-500/10 p-5 text-sm text-amber-100">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
            <div>
              <p className="font-display text-base font-bold text-white">
                Demo Pass Preview Generated (No Online Payment)
              </p>
              <p className="mt-1 text-xs leading-relaxed text-amber-100/85">
                This pass preview is stored locally in your browser. For real
                physical passes and entry confirmation, please contact{' '}
                {event.contactNumbers?.join(' / ') || 'the event desk'} or visit
                the official ticket counters.
              </p>
            </div>
          </div>
        </div>

        <DigitalTicketCard booking={createdDemoPass} />

        <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
          <Button size="lg" className="w-full sm:w-auto" asChild>
            <Link to="/my-tickets">
              <QrCode className="h-4 w-4" />
              View in My Tickets
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="w-full sm:w-auto"
            onClick={() => setCreatedDemoPass(null)}
          >
            Generate Another Preview
          </Button>
          <Button size="lg" variant="ghost" className="w-full sm:w-auto" asChild>
            <Link to={`/events/${event.slug}`}>Back to Event</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-6 pb-28 sm:py-14 lg:pb-14">
      <Link
        to={`/events/${event.slug}`}
        className="mb-4 inline-flex min-h-[36px] items-center gap-2 text-xs font-semibold text-[#A5A3B5] hover:text-white sm:mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to {event.name}
      </Link>

      <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-400/30 bg-amber-500/10 p-3.5 text-xs sm:mb-8 sm:p-4 sm:text-sm text-amber-100">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
        <div>
          <strong className="text-white">Frontend Pass Preview:</strong> This
          step generates a local demo QR pass preview in your browser. No online
          payment is charged.
          {event.contactNumbers && (
            <>
              {' '}
              For official passes, call{' '}
              <strong className="text-white">
                {event.contactNumbers.join(' / ')}
              </strong>
              .
            </>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-8">
        <form id="booking-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6 sm:space-y-8">
          <div className="space-y-4 rounded-2xl border border-white/10 bg-[#101020]/90 p-4 sm:space-y-5 sm:rounded-3xl sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#FF4FA3]">
                  Step 1
                </p>
                <h1 className="font-display text-2xl font-bold text-white">
                  Select Pass Option
                </h1>
              </div>
              <Badge variant="confirmed">
                {event.status === 'completed' ? 'Completed' : 'Confirmed Event'}
              </Badge>
            </div>

            <div className="space-y-3">
              {event.ticketCategories.map((tier) => {
                const selected = tier.id === activeTier.id
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => {
                      setSelectedTierId(tier.id)
                      setQuantity((q) => Math.min(q, tier.maxPerOrder))
                    }}
                    className={cn(
                      'w-full rounded-2xl border p-4 text-left transition-all',
                      selected
                        ? 'border-[#7546FF] bg-[#7546FF]/15 shadow-neon-purple'
                        : 'border-white/10 bg-[#080812]/70 hover:border-white/25',
                    )}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-display text-base font-bold text-white">
                            {tier.name}
                          </span>
                          {selected && (
                            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#7546FF] text-white">
                              <Check className="h-3 w-3" />
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs text-[#A5A3B5]">
                          {tier.description}
                        </p>
                      </div>
                      <p className="shrink-0 font-display text-sm font-bold text-[#FF9ECE]">
                        {tier.price !== null
                          ? formatINR(tier.price)
                          : tier.priceLabel || 'Pass Enquiry'}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#080812]/70 px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-white">Pass Quantity</p>
                <p className="text-xs text-[#A5A3B5]">
                  Up to {activeTier.maxPerOrder} passes per preview
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#101020] text-white hover:border-[#7546FF] sm:h-9 sm:w-9"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-6 text-center font-display text-lg font-bold text-white">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.min(activeTier.maxPerOrder, q + 1))
                  }
                  aria-label="Increase quantity"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#101020] text-white hover:border-[#7546FF] sm:h-9 sm:w-9"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-2xl border border-white/10 bg-[#101020]/90 p-4 sm:space-y-5 sm:rounded-3xl sm:p-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#FF4FA3]">
                Step 2
              </p>
              <h2 className="font-display text-2xl font-bold text-white">
                Attendee Details
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="fullName">Full Name on Pass</Label>
                <Input
                  id="fullName"
                  placeholder="Enter your full name"
                  {...register('fullName')}
                />
                {errors.fullName && (
                  <p className="text-xs text-rose-400">{errors.fullName.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  {...register('email')}
                />
                {errors.email && (
                  <p className="text-xs text-rose-400">{errors.email.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Mobile Number</Label>
                <Input
                  id="phone"
                  placeholder="Enter 10-digit mobile number"
                  {...register('phone')}
                />
                {errors.phone && (
                  <p className="text-xs text-rose-400">{errors.phone.message}</p>
                )}
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={isSubmitting}
            >
              <Ticket className="h-4 w-4" />
              Generate Pass Preview
            </Button>
          </div>
        </form>

        <aside className="order-first lg:order-last lg:sticky lg:top-28 lg:self-start">
          <div className="space-y-4 rounded-2xl border border-white/15 bg-[#101020] p-4 shadow-2xl sm:space-y-5 sm:rounded-3xl sm:p-6">
            <div className="flex items-start gap-3.5 sm:gap-4">
              <img
                src={event.posterImage}
                alt={event.name}
                className="h-24 w-[72px] shrink-0 rounded-xl border border-white/10 object-cover"
              />
              <div className="min-w-0">
                <Badge variant="pink" className="mb-1.5">
                  {event.category}
                </Badge>
                <h3 className="font-display text-lg font-bold text-white line-clamp-2">
                  {event.name}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-[#A5A3B5]">
                  <Calendar className="h-3.5 w-3.5 text-[#7546FF]" />
                  {event.displayDate}
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#A5A3B5]">
                  <MapPin className="h-3.5 w-3.5 text-[#FF4FA3]" />
                  {event.venue}
                </p>
              </div>
            </div>

            <Separator />

            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between text-[#C9C6D8]">
                <span>
                  {activeTier.name} × {quantity}
                </span>
                <span>
                  {totalPreview !== null
                    ? formatINR(totalPreview)
                    : 'At Counter / Enquiry'}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-[#7546FF]/30 bg-[#7546FF]/10 p-3.5 text-xs text-[#E1D4FF]">
              <div className="flex items-center gap-2 font-semibold">
                <Sparkles className="h-4 w-4 text-[#FF4FA3]" />
                <span>Offline Counters Available</span>
              </div>
              <p className="mt-1 text-[#C8C3DC]">
                Shutter Cafe (Jail Circle) &amp; Kagzi Dry Fruits (Nangli
                Circle), Alwar.
              </p>
            </div>
          </div>
        </aside>
      </div>

      {/* Sticky Mobile Summary Submit Bar */}
      <div className="fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom,0px))] z-30 border-t border-white/10 bg-[#0B0B18]/95 px-4 py-2.5 backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-[11px] font-medium text-[#A5A3B5]">
              {activeTier.name} × {quantity}
            </p>
            <p className="truncate font-display text-sm font-bold text-[#FF9ECE]">
              {totalPreview !== null
                ? formatINR(totalPreview)
                : 'At Counter / Enquiry'}
            </p>
          </div>
          <Button
            type="submit"
            form="booking-form"
            size="sm"
            className="h-10 shrink-0 px-4"
            disabled={isSubmitting}
          >
            <Ticket className="h-4 w-4" />
            Generate Pass
          </Button>
        </div>
      </div>
    </div>
  )
}

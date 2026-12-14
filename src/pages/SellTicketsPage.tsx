import { useState } from 'react'
import { Link } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  QrCode,
  ShieldAlert,
  Sparkles,
  Ticket,
  Users,
  Zap,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const organiserSchema = z.object({
  organiserName: z.string().min(2, 'Enter organiser or venue name'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().min(10, 'Enter a valid mobile number'),
  city: z.string().min(2, 'Enter your city'),
  eventTitle: z.string().min(3, 'Enter your event name'),
  expectedCapacity: z.string().min(1, 'Enter estimated audience size'),
})

type OrganiserFormValues = z.infer<typeof organiserSchema>

export function SellTicketsPage() {
  const [submittedPreview, setSubmittedPreview] =
    useState<OrganiserFormValues | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<OrganiserFormValues>({
    resolver: zodResolver(organiserSchema),
    defaultValues: {
      organiserName: '',
      email: '',
      phone: '',
      city: 'Alwar, Rajasthan',
      eventTitle: '',
      expectedCapacity: '',
    },
  })

  const onSubmit = (values: OrganiserFormValues) => {
    try {
      const existing = JSON.parse(
        localStorage.getItem('festic_demo_organiser_inquiries') || '[]',
      ) as OrganiserFormValues[]
      localStorage.setItem(
        'festic_demo_organiser_inquiries',
        JSON.stringify([values, ...existing]),
      )
    } catch {
      // ignore storage errors
    }
    setSubmittedPreview(values)
  }

  return (
    <div className="pb-12 sm:pb-20">
      <section className="relative overflow-hidden border-b border-white/10 py-8 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#7546FF]/25 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#FF4FA3]/20 blur-[130px]"
        />

        <div className="container relative">
          <div className="mx-auto max-w-3xl space-y-5 text-center">
            <Badge variant="pink">Festic for Organisers</Badge>
            <h1 className="font-display text-3xl font-extrabold leading-snug text-white sm:text-5xl lg:text-6xl">
              List &amp; Promote Your Event in{' '}
              <span className="text-neon-gradient">Alwar &amp; Beyond</span>
            </h1>
            <p className="text-sm leading-relaxed text-[#A5A3B5] sm:text-lg">
              Built for event collectives, hotels, clubs, and campus fests.
              Showcase your posters, venue details, and offline or digital pass
              counters in one sleek experience.
            </p>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:justify-center">
              <Button size="lg" className="w-full sm:w-auto" asChild>
                <a href="#organiser-demo-form">
                  Submit Event Brief
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
                <Link to="/events/the-filmy-club-new-years-eve">
                  See Live Event Example
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-10 sm:py-16">
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {[
            {
              icon: Ticket,
              title: 'Flexible Pass Tiers',
              body: 'Highlight entry options alongside offline ticket counters cleanly.',
            },
            {
              icon: QrCode,
              title: 'Digital Pass Ready',
              body: 'Crisp dark-mode digital passes designed for smooth gate entry.',
            },
            {
              icon: BarChart3,
              title: 'Structured Details',
              body: 'Display highlights, dress codes, and event helplines clearly.',
            },
            {
              icon: Users,
              title: 'Local Discovery',
              body: 'Put your Alwar events directly in front of local audiences.',
            },
          ].map((feat) => {
            const Icon = feat.icon
            return (
              <div
                key={feat.title}
                className="rounded-2xl border border-white/10 bg-[#101020]/85 p-6 glass-panel-hover"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#7546FF]/30 to-[#FF4FA3]/25 text-[#FF4FA3]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="font-display text-lg font-bold text-white">
                  {feat.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#A5A3B5]">
                  {feat.body}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      <section id="organiser-demo-form" className="container pt-2 sm:pt-4">
        <div className="grid gap-8 rounded-2xl border border-white/12 bg-[#101020]/90 p-4 sm:gap-10 sm:rounded-3xl sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-5">
            <Badge variant="default">Organiser Onboarding</Badge>
            <h2 className="font-display text-3xl font-extrabold text-white">
              Pitch Your Upcoming Event
            </h2>
            <p className="text-sm leading-relaxed text-[#A5A3B5]">
              Submit your event draft below. Because this is a frontend-only
              website, submissions are stored locally in your browser.
            </p>

            <div className="space-y-3 pt-2">
              {[
                'Poster gallery & verified organiser badge',
                'Venue & offline counter listing support',
                'Direct call helpline links on event pages',
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-2.5 text-sm text-[#DFDCEB]"
                >
                  <Zap className="h-4 w-4 shrink-0 text-[#FF4FA3]" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-2.5 rounded-2xl border border-amber-400/25 bg-amber-500/10 p-4 text-xs text-amber-100">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <span>
                Frontend-only form: submissions are saved to your browser’s
                localStorage.
              </span>
            </div>
          </div>

          {submittedPreview ? (
            <div className="flex flex-col justify-center space-y-4 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
              <h3 className="font-display text-2xl font-bold text-white">
                Event Brief Saved Locally
              </h3>
              <p className="text-sm text-[#DFDCEB]">
                Thanks, <strong>{submittedPreview.organiserName}</strong>! Your
                brief for <strong>{submittedPreview.eventTitle}</strong> (
                {submittedPreview.city}) was saved in browser{' '}
                <code>localStorage</code>.
              </p>
              <div className="pt-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setSubmittedPreview(null)
                    reset()
                  }}
                >
                  Submit Another Brief
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="organiserName">Organiser / Venue Name</Label>
                <Input
                  id="organiserName"
                  placeholder="Enter organiser or club name"
                  {...register('organiserName')}
                />
                {errors.organiserName && (
                  <p className="text-xs text-rose-400">
                    {errors.organiserName.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  placeholder="Alwar, Rajasthan"
                  {...register('city')}
                />
                {errors.city && (
                  <p className="text-xs text-rose-400">{errors.city.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Contact Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter contact email"
                  {...register('email')}
                />
                {errors.email && (
                  <p className="text-xs text-rose-400">{errors.email.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">WhatsApp / Phone</Label>
                <Input
                  id="phone"
                  placeholder="Enter contact number"
                  {...register('phone')}
                />
                {errors.phone && (
                  <p className="text-xs text-rose-400">{errors.phone.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="eventTitle">Event Title</Label>
                <Input
                  id="eventTitle"
                  placeholder="Enter event title"
                  {...register('eventTitle')}
                />
                {errors.eventTitle && (
                  <p className="text-xs text-rose-400">
                    {errors.eventTitle.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="expectedCapacity">Expected Footfall</Label>
                <Input
                  id="expectedCapacity"
                  placeholder="Enter estimated guests"
                  {...register('expectedCapacity')}
                />
                {errors.expectedCapacity && (
                  <p className="text-xs text-rose-400">
                    {errors.expectedCapacity.message}
                  </p>
                )}
              </div>

              <Button type="submit" size="lg" className="mt-2 sm:col-span-2">
                <Sparkles className="h-4 w-4" />
                Save Event Brief
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}

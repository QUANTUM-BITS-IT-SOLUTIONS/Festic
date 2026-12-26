import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, Loader2, MessageSquareText, Minus, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { SpotlightCard } from '@/components/common/PremiumMotion'
import { cn } from '@/utils/cn'

const ENQUIRY_ENDPOINT = 'https://ticket-form-seven.vercel.app/api/enquiries'

type EntryType = 'COUPLE' | 'STAG' | ''

interface FieldErrors {
  name?: string
  number?: string
  quantity?: string
}

interface ApiErrorResponse {
  error?: string
}

export function EnquiryForm() {
  const [name, setName] = useState('')
  const [number, setNumber] = useState('')
  const [type, setType] = useState<EntryType>('')
  const [quantity, setQuantity] = useState('1')

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validate = (): {
    valid: boolean
    trimmedName: string
    digitsOnly: string
    parsedQuantity: number
  } => {
    const errors: FieldErrors = {}
    const trimmedName = name.trim()
    const digitsOnly = number.replace(/\D/g, '')

    if (trimmedName.length < 1) {
      errors.name = 'Please enter your full name.'
    } else if (trimmedName.length > 120) {
      errors.name = 'Name must be 120 characters or fewer.'
    }

    if (digitsOnly.length === 0) {
      errors.number = 'Please enter your WhatsApp or phone number.'
    } else if (digitsOnly.length < 8 || digitsOnly.length > 15) {
      errors.number =
        'Enter a valid 10-digit Indian number or 8–15 digits with country code.'
    }

    const trimmedQty = quantity.trim()
    const parsedQuantity = trimmedQty === '' ? 1 : Number(trimmedQty)
    if (
      !Number.isInteger(parsedQuantity) ||
      parsedQuantity < 1 ||
      parsedQuantity > 100
    ) {
      errors.quantity = 'Quantity must be a whole number between 1 and 100.'
    }

    setFieldErrors(errors)
    return {
      valid: Object.keys(errors).length === 0,
      trimmedName,
      digitsOnly,
      parsedQuantity,
    }
  }

  const handleQuantityStep = (delta: number) => {
    const current = Number(quantity)
    const base = Number.isInteger(current) && current >= 1 ? current : 1
    const next = Math.min(100, Math.max(1, base + delta))
    setQuantity(String(next))
    if (fieldErrors.quantity) {
      setFieldErrors((prev) => ({ ...prev, quantity: undefined }))
    }
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitError(null)
    setSubmitted(false)

    const { valid, trimmedName, digitsOnly, parsedQuantity } = validate()
    if (!valid) return

    const payload: {
      name: string
      number: string
      type?: 'COUPLE' | 'STAG'
      quantity: number
    } = {
      name: trimmedName,
      number: digitsOnly,
      quantity: parsedQuantity,
    }

    if (type === 'COUPLE' || type === 'STAG') {
      payload.type = type
    }

    setIsSubmitting(true)
    try {
      const res = await fetch(ENQUIRY_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (res.status === 201) {
        setSubmitted(true)
        setName('')
        setNumber('')
        setType('')
        setQuantity('1')
        setFieldErrors({})
        return
      }

      let errorMessage = 'Could not submit your enquiry. Please try again.'
      try {
        const data = (await res.json()) as ApiErrorResponse
        if (data && typeof data.error === 'string' && data.error.trim()) {
          errorMessage = data.error.trim()
        }
      } catch {
        if (res.status >= 500) {
          errorMessage = 'Server error while submitting your enquiry. Please try again shortly.'
        }
      }
      setSubmitError(errorMessage)
    } catch {
      setSubmitError(
        'Network error — unable to reach the enquiry service. Please check your connection and try again.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <motion.div
      id="enquiry-form"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="border-beam glass-card mb-6 scroll-mt-24 rounded-3xl border-[#9B78FF]/30 sm:mb-8"
    >
      <SpotlightCard
        spotlightColor="rgba(255, 79, 163, 0.2)"
        className="rounded-3xl p-5 sm:p-6"
      >
      {/* Subtle refractive corner orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#FF4FA3]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-[#7546FF]/18 blur-3xl"
      />

      <div className="relative mb-5 flex items-start gap-3">
        <div className="glass-pill flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-[#FF4FA3]/35 bg-[#FF4FA3]/12">
          <MessageSquareText className="h-5 w-5 text-[#FF4FA3]" />
        </div>
        <div className="space-y-1">
          <h2 className="font-display text-lg font-bold text-white sm:text-xl">
            Event Enquiry
          </h2>
          <p className="text-xs leading-relaxed text-[#A5A3B5] sm:text-sm">
            Leave your details and our team will get back to you on WhatsApp or call.
          </p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {submitted && (
          <motion.div
            key="enquiry-success"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            role="status"
            className="relative mb-5 flex items-start gap-2.5 rounded-2xl border border-emerald-400/35 bg-emerald-500/12 p-3.5 text-sm text-emerald-200 backdrop-blur-md"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
            <div>
              <p className="font-semibold text-emerald-100">Enquiry received!</p>
              <p className="mt-0.5 text-xs text-emerald-200/90 sm:text-sm">
                Thank you! Our team has received your enquiry and will contact you shortly.
              </p>
            </div>
          </motion.div>
        )}

        {submitError && (
          <motion.div
            key="enquiry-error"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            role="alert"
            className="relative mb-5 flex items-start gap-2.5 rounded-2xl border border-rose-500/35 bg-rose-500/12 p-3.5 text-sm text-rose-200 backdrop-blur-md"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
            <span>{submitError}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit} noValidate className="relative space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Name */}
          <div className="space-y-1.5">
            <Label htmlFor="enquiry-name">
              Full Name <span className="text-[#FF4FA3]">*</span>
            </Label>
            <Input
              id="enquiry-name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={120}
              required
              disabled={isSubmitting}
              placeholder="Enter your name"
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                if (fieldErrors.name) {
                  setFieldErrors((prev) => ({ ...prev, name: undefined }))
                }
                if (submitted) setSubmitted(false)
              }}
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? 'enquiry-name-error' : undefined}
              className={cn(fieldErrors.name && 'border-rose-500/70 focus-visible:border-rose-500')}
            />
            {fieldErrors.name && (
              <p id="enquiry-name-error" className="text-xs text-rose-300">
                {fieldErrors.name}
              </p>
            )}
          </div>

          {/* WhatsApp / Phone Number */}
          <div className="space-y-1.5">
            <Label htmlFor="enquiry-number">
              WhatsApp / Phone <span className="text-[#FF4FA3]">*</span>
            </Label>
            <Input
              id="enquiry-number"
              name="number"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              disabled={isSubmitting}
              placeholder="e.g. 9876543210 or +91 9876543210"
              value={number}
              onChange={(e) => {
                setNumber(e.target.value)
                if (fieldErrors.number) {
                  setFieldErrors((prev) => ({ ...prev, number: undefined }))
                }
                if (submitted) setSubmitted(false)
              }}
              aria-invalid={Boolean(fieldErrors.number)}
              aria-describedby={fieldErrors.number ? 'enquiry-number-error' : undefined}
              className={cn(fieldErrors.number && 'border-rose-500/70 focus-visible:border-rose-500')}
            />
            {fieldErrors.number && (
              <p id="enquiry-number-error" className="text-xs text-rose-300">
                {fieldErrors.number}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-[1fr_160px]">
          {/* Entry Type (optional) */}
          <fieldset className="space-y-1.5" disabled={isSubmitting}>
            <legend className="text-xs font-semibold uppercase tracking-wider text-[#A5A3B5]">
              Entry Type <span className="font-normal normal-case tracking-normal text-[#A5A3B5]/70">(Optional)</span>
            </legend>
            <div className="grid grid-cols-2 gap-2.5">
              {(['COUPLE', 'STAG'] as const).map((option) => {
                const selected = type === option
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setType((prev) => (prev === option ? '' : option))
                      if (submitted) setSubmitted(false)
                    }}
                    className={cn(
                      'flex h-11 min-h-[44px] items-center justify-center rounded-xl border text-xs font-semibold tracking-wider transition-all sm:text-sm',
                      selected
                        ? 'border-[#FF4FA3] bg-gradient-to-r from-[#7546FF]/25 to-[#FF4FA3]/25 text-white shadow-[0_0_20px_-6px_rgba(255,79,163,0.5)]'
                        : 'border-white/12 bg-[#0B0B18]/90 text-[#A5A3B5] hover:border-white/25 hover:text-white',
                    )}
                  >
                    {option === 'COUPLE' ? 'Couple' : 'Stag'}
                  </button>
                )
              })}
            </div>
          </fieldset>

          {/* Quantity (optional, default 1, integer 1-100) */}
          <div className="space-y-1.5">
            <Label htmlFor="enquiry-quantity">
              Quantity <span className="font-normal normal-case tracking-normal text-[#A5A3B5]/70">(1–100)</span>
            </Label>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={isSubmitting || Number(quantity) <= 1}
                aria-label="Decrease quantity"
                onClick={() => handleQuantityStep(-1)}
                className="inline-flex h-11 min-h-[44px] w-11 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-[#0B0B18]/90 text-white transition-colors hover:border-[#7546FF]/60 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Minus className="h-4 w-4" />
              </button>
              <Input
                id="enquiry-quantity"
                name="quantity"
                type="number"
                inputMode="numeric"
                min={1}
                max={100}
                step={1}
                disabled={isSubmitting}
                value={quantity}
                onChange={(e) => {
                  setQuantity(e.target.value)
                  if (fieldErrors.quantity) {
                    setFieldErrors((prev) => ({ ...prev, quantity: undefined }))
                  }
                  if (submitted) setSubmitted(false)
                }}
                aria-invalid={Boolean(fieldErrors.quantity)}
                aria-describedby={fieldErrors.quantity ? 'enquiry-quantity-error' : undefined}
                className={cn(
                  'px-2 text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none',
                  fieldErrors.quantity && 'border-rose-500/70 focus-visible:border-rose-500',
                )}
              />
              <button
                type="button"
                disabled={isSubmitting || Number(quantity) >= 100}
                aria-label="Increase quantity"
                onClick={() => handleQuantityStep(1)}
                className="inline-flex h-11 min-h-[44px] w-11 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-[#0B0B18]/90 text-white transition-colors hover:border-[#7546FF]/60 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            {fieldErrors.quantity && (
              <p id="enquiry-quantity-error" className="text-xs text-rose-300">
                {fieldErrors.quantity}
              </p>
            )}
          </div>
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="w-full sm:w-auto sm:min-w-[200px]"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            'Submit Enquiry'
          )}
        </Button>
      </form>
      </SpotlightCard>
    </motion.div>
  )
}

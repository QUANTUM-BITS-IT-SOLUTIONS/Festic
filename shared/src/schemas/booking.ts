import { z } from 'zod';
import { emailSchema, phoneSchema } from './common.js';

export const bookingItemSchema = z.object({
  ticketTypeId: z.string().cuid('Select a ticket category'),
  quantity: z.coerce.number().int().min(1).max(20),
});
export type BookingItemInput = z.infer<typeof bookingItemSchema>;

/** Optional attendee captured per ticket (name printed on the ticket). */
export const attendeeSchema = z.object({
  ticketTypeId: z.string().cuid(),
  fullName: z.string().trim().min(2).max(120),
  email: emailSchema.optional(),
  phone: phoneSchema.optional(),
});
export type AttendeeInput = z.infer<typeof attendeeSchema>;

export const quoteSchema = z.object({
  eventId: z.string().cuid(),
  items: z.array(bookingItemSchema).min(1, 'Select at least one ticket').max(10),
  couponCode: z.string().trim().max(40).optional(),
});
export type QuoteInput = z.infer<typeof quoteSchema>;

export const createBookingSchema = z.object({
  eventId: z.string().cuid(),
  items: z.array(bookingItemSchema).min(1).max(10),
  couponCode: z.string().trim().max(40).optional(),
  attendees: z.array(attendeeSchema).max(20).optional(),
  customerNote: z.string().trim().max(500).optional(),
  /** Idempotency key so retried checkout attempts never double-book. */
  idempotencyKey: z.string().trim().min(8).max(120),
});
export type CreateBookingInput = z.infer<typeof createBookingSchema>;

export const cancelBookingSchema = z.object({
  reason: z.string().trim().max(500).optional(),
});
export type CancelBookingInput = z.infer<typeof cancelBookingSchema>;

export const requestRefundSchema = z.object({
  bookingId: z.string().cuid(),
  reason: z.string().trim().min(5, 'Tell us why you are requesting a refund').max(500),
});
export type RequestRefundInput = z.infer<typeof requestRefundSchema>;

export const refundActionSchema = z.object({
  action: z.enum(['APPROVE', 'REJECT', 'PROCESS']),
  /** Overrides the computed refund amount (paise) when an admin adjusts the value. */
  amountPaise: z.coerce.number().int().min(0).optional(),
  note: z.string().trim().max(600).optional(),
});
export type RefundActionInput = z.infer<typeof refundActionSchema>;

export const bookingListQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  status: z
    .enum(['PENDING', 'CONFIRMED', 'FAILED', 'CANCELLED', 'REFUNDED', 'PARTIALLY_REFUNDED', 'ALL'])
    .default('ALL'),
  scope: z.enum(['upcoming', 'past', 'all']).default('all'),
  q: z.string().trim().max(120).optional(),
});
export type BookingListQuery = z.infer<typeof bookingListQuerySchema>;

export const scanTicketSchema = z.object({
  /** Raw payload decoded from the QR code. */
  payload: z.string().trim().min(10).max(2048),
  /** Optional event the staff member is validating for. */
  eventId: z.string().cuid().optional(),
});
export type ScanTicketInput = z.infer<typeof scanTicketSchema>;

export const couponInputSchema = z
  .object({
    code: z.string().trim().min(3).max(40).regex(/^[A-Z0-9_-]+$/i, 'Use letters, numbers, - and _ only'),
    description: z.string().trim().max(300).optional(),
    type: z.enum(['PERCENT', 'FLAT']),
    /** PERCENT: 1-90. FLAT: value in paise. */
    value: z.coerce.number().int().min(1),
    maxDiscountPaise: z.coerce.number().int().min(0).optional(),
    minOrderPaise: z.coerce.number().int().min(0).default(0),
    usageLimit: z.coerce.number().int().min(1).optional(),
    perUserLimit: z.coerce.number().int().min(1).max(100).default(1),
    startsAt: z.coerce.date().optional(),
    expiresAt: z.coerce.date().optional(),
    eventId: z.string().cuid().optional(),
    isActive: z.boolean().default(true),
  })
  .refine((value) => value.type !== 'PERCENT' || value.value <= 90, {
    message: 'Percentage discount cannot exceed 90%',
    path: ['value'],
  });
export type CouponInput = z.infer<typeof couponInputSchema>;

import { z } from 'zod';
import { imageUrlSchema, paginationSchema } from './common.js';

export const ticketTypeInputSchema = z
  .object({
    id: z.string().cuid().optional(),
    name: z.string().trim().min(2, 'Ticket name is required').max(80),
    description: z.string().trim().max(400).optional(),
    /** Price in paise. 0 = free entry. */
    pricePaise: z.coerce.number().int().min(0).max(10_000_000),
    quantity: z.coerce.number().int().min(1).max(100_000),
    minPerOrder: z.coerce.number().int().min(1).max(20).default(1),
    maxPerOrder: z.coerce.number().int().min(1).max(20).default(10),
    salesStartAt: z.coerce.date().optional(),
    salesEndAt: z.coerce.date().optional(),
    isActive: z.boolean().default(true),
    /** Perks shown on the event page, e.g. "Complimentary drink". */
    perks: z.array(z.string().trim().min(1).max(80)).max(8).default([]),
  })
  .refine((value) => value.minPerOrder <= value.maxPerOrder, {
    message: 'Minimum tickets per order cannot exceed the maximum',
    path: ['minPerOrder'],
  })
  .refine((value) => !value.salesStartAt || !value.salesEndAt || value.salesStartAt < value.salesEndAt, {
    message: 'Sales start must be before sales end',
    path: ['salesEndAt'],
  });
export type TicketTypeInput = z.infer<typeof ticketTypeInputSchema>;

export const venueInputSchema = z.object({
  name: z.string().trim().min(2, 'Venue name is required').max(160),
  address: z.string().trim().min(5, 'Full address is required').max(400),
  cityId: z.string().cuid('Select a city'),
  landmark: z.string().trim().max(160).optional(),
  postalCode: z.string().trim().max(10).optional(),
  latitude: z.coerce.number().min(-90).max(90).optional(),
  longitude: z.coerce.number().min(-180).max(180).optional(),
  googleMapsUrl: z.string().trim().max(2048).optional(),
});
export type VenueInput = z.infer<typeof venueInputSchema>;

const eventBaseSchema = z.object({
  title: z.string().trim().min(6, 'Event title is required').max(160),
  tagline: z.string().trim().max(160).optional(),
  description: z.string().trim().min(40, 'Add at least 40 characters describing the event').max(8000),
  categoryId: z.string().cuid('Select a category'),
  venue: venueInputSchema,
  startAt: z.coerce.date(),
  endAt: z.coerce.date(),
  doorsOpenAt: z.coerce.date().optional(),
  dressCode: z.string().trim().max(160).optional(),
  ageLimit: z.coerce.number().int().min(0).max(99).default(0),
  highlights: z.array(z.string().trim().min(2).max(120)).max(12).default([]),
  coverImageUrl: imageUrlSchema,
  bannerImageUrl: imageUrlSchema.optional(),
  gallery: z.array(imageUrlSchema).max(12).default([]),
  /** Cancellation policy used by the refund engine. */
  refundable: z.boolean().default(true),
  refundCutoffHours: z.coerce.number().int().min(0).max(720).default(24),
  refundPercent: z.coerce.number().int().min(0).max(100).default(100),
  refundPolicyText: z.string().trim().max(1200).optional(),
  tags: z.array(z.string().trim().min(1).max(40)).max(12).default([]),
  ticketTypes: z.array(ticketTypeInputSchema).min(1, 'Add at least one ticket category').max(12),
});

export const createEventSchema = eventBaseSchema
  .refine((value) => value.endAt > value.startAt, {
    message: 'Event end must be after the start time',
    path: ['endAt'],
  })
  .refine(
    (value) => {
      const names = value.ticketTypes.map((ticket) => ticket.name.toLowerCase());
      return new Set(names).size === names.length;
    },
    { message: 'Ticket category names must be unique', path: ['ticketTypes'] },
  );
export type CreateEventInput = z.infer<typeof createEventSchema>;

export const updateEventSchema = eventBaseSchema
  .partial()
  .extend({ ticketTypes: z.array(ticketTypeInputSchema).min(1).max(12).optional() })
  .refine((value) => !value.startAt || !value.endAt || value.endAt > value.startAt, {
    message: 'Event end must be after the start time',
    path: ['endAt'],
  });
export type UpdateEventInput = z.infer<typeof updateEventSchema>;

export const eventApprovalSchema = z.object({
  action: z.enum(['APPROVE', 'REJECT', 'UNPUBLISH']),
  reason: z.string().trim().max(600).optional(),
});
export type EventApprovalInput = z.infer<typeof eventApprovalSchema>;

export const eventListQuerySchema = paginationSchema.extend({
  q: z.string().trim().max(120).optional(),
  category: z.string().trim().max(80).optional(),
  city: z.string().trim().max(80).optional(),
  /** all | now-showing | upcoming | exclusive | free */
  filter: z.enum(['all', 'now-showing', 'upcoming', 'exclusive', 'free']).default('all'),
  dateFrom: z.coerce.date().optional(),
  dateTo: z.coerce.date().optional(),
  minPrice: z.coerce.number().int().min(0).optional(),
  maxPrice: z.coerce.number().int().min(0).optional(),
  sort: z.enum(['relevance', 'date-asc', 'date-desc', 'price-asc', 'price-desc', 'popular']).default('date-asc'),
});
export type EventListQuery = z.infer<typeof eventListQuerySchema>;

export const categoryInputSchema = z.object({
  name: z.string().trim().min(2).max(60),
  slug: z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(80).optional(),
  description: z.string().trim().max(400).optional(),
  icon: z.string().trim().max(60).optional(),
  accentColor: z.string().trim().regex(/^#[0-9a-fA-F]{6}$/).optional(),
  imageUrl: imageUrlSchema.optional(),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
  isActive: z.boolean().default(true),
});
export type CategoryInput = z.infer<typeof categoryInputSchema>;

export const cityInputSchema = z.object({
  name: z.string().trim().min(2).max(80),
  state: z.string().trim().min(2).max(80),
  slug: z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(80).optional(),
  isActive: z.boolean().default(true),
  isDefault: z.boolean().default(false),
});
export type CityInput = z.infer<typeof cityInputSchema>;

import { z } from 'zod';
import { emailSchema, phoneSchema } from './common.js';

export const organiserApplicationSchema = z.object({
  businessName: z.string().trim().min(2, 'Organisation name is required').max(160),
  legalName: z.string().trim().min(2, 'Registered legal name is required').max(160),
  description: z.string().trim().min(40, 'Describe your organisation in at least 40 characters').max(2000),
  website: z.string().trim().max(2048).optional(),
  logoUrl: z.string().trim().max(2048).optional(),
  contactEmail: emailSchema,
  contactPhone: phoneSchema,
  gstin: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/, 'Enter a valid 15 character GSTIN')
    .optional(),
  pan: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z]{5}[0-9]{4}[A-Z]$/, 'Enter a valid 10 character PAN')
    .optional(),
  address: z.string().trim().min(10, 'Registered address is required').max(400),
  city: z.string().trim().min(2).max(80),
  state: z.string().trim().min(2).max(80),
  postalCode: z.string().trim().min(4).max(10),
  bankAccount: z.object({
    accountHolderName: z.string().trim().min(2).max(160),
    accountNumber: z.string().trim().min(6).max(34),
    ifsc: z.string().trim().toUpperCase().regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, 'Enter a valid IFSC code'),
    bankName: z.string().trim().min(2).max(120),
  }),
  documents: z
    .array(z.object({ label: z.string().trim().min(2).max(80), url: z.string().trim().max(2048) }))
    .max(8)
    .default([]),
});
export type OrganiserApplicationInput = z.infer<typeof organiserApplicationSchema>;

/** Fields an organiser may update on their own profile after approval. */
export const organiserProfileSchema = organiserApplicationSchema
  .partial()
  .extend({ bankAccount: organiserApplicationSchema.shape.bankAccount.optional() });
export type OrganiserProfileInput = z.infer<typeof organiserProfileSchema>;

export const organiserActionSchema = z.object({
  action: z.enum(['APPROVE', 'REJECT', 'SUSPEND', 'REINSTATE']),
  reason: z.string().trim().max(600).optional(),
});
export type OrganiserActionInput = z.infer<typeof organiserActionSchema>;

export const payoutRequestSchema = z.object({
  amountPaise: z.coerce.number().int().min(10_000, 'Minimum payout is ₹100').max(100_000_000),
  note: z.string().trim().max(400).optional(),
});
export type PayoutRequestInput = z.infer<typeof payoutRequestSchema>;

export const payoutActionSchema = z.object({
  action: z.enum(['APPROVE', 'REJECT', 'MARK_PAID', 'FAIL']),
  reference: z.string().trim().max(120).optional(),
  note: z.string().trim().max(600).optional(),
});
export type PayoutActionInput = z.infer<typeof payoutActionSchema>;

export const staffAssignmentSchema = z.object({
  email: emailSchema,
  fullName: z.string().trim().min(2).max(120),
  eventId: z.string().cuid(),
});
export type StaffAssignmentInput = z.infer<typeof staffAssignmentSchema>;

export const platformSettingsSchema = z.object({
  key: z.string().trim().regex(/^[a-z0-9_.]+$/).max(80),
  value: z.union([z.string(), z.number(), z.boolean()]),
  description: z.string().trim().max(400).optional(),
});
export type PlatformSettingsInput = z.infer<typeof platformSettingsSchema>;

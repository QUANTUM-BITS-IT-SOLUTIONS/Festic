import { z } from 'zod';

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(3, 'Email is required')
  .max(254)
  .email('Enter a valid email address');

/** Indian mobile number, optional country code. Stored as +91XXXXXXXXXX normalised. */
export const phoneSchema = z
  .string()
  .trim()
  .transform((value) => value.replace(/[\s-]/g, ''))
  .refine((value) => /^(\+91)?[6-9]\d{9}$/.test(value), {
    message: 'Enter a valid 10 digit Indian mobile number',
  })
  .transform((value) => (value.startsWith('+91') ? value : `+91${value}`));

export const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .max(128, 'Password is too long')
  .refine((value) => /[a-z]/.test(value), 'Include at least one lowercase letter')
  .refine((value) => /[A-Z]/.test(value), 'Include at least one uppercase letter')
  .refine((value) => /\d/.test(value), 'Include at least one number');

export const idSchema = z.string().cuid('Invalid identifier');

export const slugSchema = z
  .string()
  .trim()
  .min(3)
  .max(160)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase letters, numbers and hyphens only');

export const urlSchema = z.string().trim().url('Enter a valid URL').max(2048);

/** Accepts ISO strings, returns a Date. */
export const dateSchema = z.coerce.date();

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(12),
});

export type Pagination = z.infer<typeof paginationSchema>;

export const searchSchema = z.object({
  q: z.string().trim().min(1).max(120).optional(),
});

export const sortOrderSchema = z.enum(['asc', 'desc']).default('desc');

export const imageUrlSchema = z
  .string()
  .trim()
  .min(1)
  .max(2048)
  .refine(
    (value) => /^(https?:\/\/|\/uploads\/|data:image\/)/.test(value),
    'Must be an http(s) URL or an uploaded asset path',
  );

export const idsSchema = z.array(idSchema).min(1).max(200);

export const emptyToUndefined = <T extends z.ZodTypeAny>(schema: T) =>
  z.preprocess((value) => (value === '' || value === null ? undefined : value), schema);

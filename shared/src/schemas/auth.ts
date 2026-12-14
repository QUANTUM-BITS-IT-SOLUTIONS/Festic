import { z } from 'zod';
import { assignableRoleSchema } from '../enums.js';
import { emailSchema, passwordSchema, phoneSchema } from './common.js';

export const registerSchema = z.object({
  fullName: z.string().trim().min(2, 'Enter your full name').max(120),
  email: emailSchema,
  phone: phoneSchema,
  password: passwordSchema,
  /** Customers self-register. Organisers may apply directly, subject to admin approval. */
  role: z.enum(['CUSTOMER', 'ORGANISER']).default('CUSTOMER'),
  acceptTerms: z.literal(true, {
    errorMap: () => ({ message: 'You must accept the Terms of Service' }),
  }),
});
export type RegisterInput = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Password is required').max(128),
  rememberMe: z.boolean().default(false),
});
export type LoginInput = z.infer<typeof loginSchema>;

export const forgotPasswordSchema = z.object({ email: emailSchema });
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z.object({
  token: z.string().min(20).max(512),
  password: passwordSchema,
});
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1).max(128),
  newPassword: passwordSchema,
});
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;

export const updateProfileSchema = z.object({
  fullName: z.string().trim().min(2).max(120).optional(),
  phone: phoneSchema.optional(),
  avatarUrl: z.string().trim().max(2048).optional(),
  dateOfBirth: z.coerce.date().optional(),
  city: z.string().trim().max(120).optional(),
  bio: z.string().trim().max(500).optional(),
  /** Notification preferences */
  emailNotifications: z.boolean().optional(),
  marketingEmails: z.boolean().optional(),
  eventReminders: z.boolean().optional(),
});
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;

export const adminCreateUserSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: emailSchema,
  phone: phoneSchema,
  password: passwordSchema,
  role: assignableRoleSchema,
});
export type AdminCreateUserInput = z.infer<typeof adminCreateUserSchema>;

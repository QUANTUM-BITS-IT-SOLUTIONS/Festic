import { z } from 'zod';

/**
 * Role-based access control vocabulary.
 * `GUEST` is the unauthenticated state and is never persisted on a User row.
 */
export const UserRole = {
  GUEST: 'GUEST',
  CUSTOMER: 'CUSTOMER',
  ORGANISER: 'ORGANISER',
  STAFF: 'STAFF',
  ADMIN: 'ADMIN',
} as const;
export type UserRole = (typeof UserRole)[keyof typeof UserRole];

/** Roles that can be assigned to a persisted account. */
export const ASSIGNABLE_ROLES = ['CUSTOMER', 'ORGANISER', 'STAFF', 'ADMIN'] as const;

export const userRoleSchema = z.enum(['GUEST', 'CUSTOMER', 'ORGANISER', 'STAFF', 'ADMIN']);
export const assignableRoleSchema = z.enum(['CUSTOMER', 'ORGANISER', 'STAFF', 'ADMIN']);

export const UserStatus = {
  ACTIVE: 'ACTIVE',
  SUSPENDED: 'SUSPENDED',
  DELETED: 'DELETED',
} as const;
export type UserStatus = (typeof UserStatus)[keyof typeof UserStatus];
export const userStatusSchema = z.enum(['ACTIVE', 'SUSPENDED', 'DELETED']);

export const OrganiserStatus = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  SUSPENDED: 'SUSPENDED',
} as const;
export type OrganiserStatus = (typeof OrganiserStatus)[keyof typeof OrganiserStatus];
export const organiserStatusSchema = z.enum(['PENDING', 'APPROVED', 'REJECTED', 'SUSPENDED']);

/**
 * Event lifecycle. An event only becomes publicly visible in `PUBLISHED`.
 * Approval workflow: DRAFT -> PENDING_APPROVAL -> APPROVED -> PUBLISHED
 */
export const EventStatus = {
  DRAFT: 'DRAFT',
  PENDING_APPROVAL: 'PENDING_APPROVAL',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  PUBLISHED: 'PUBLISHED',
  SOLD_OUT: 'SOLD_OUT',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
} as const;
export type EventStatus = (typeof EventStatus)[keyof typeof EventStatus];
export const eventStatusSchema = z.enum([
  'DRAFT',
  'PENDING_APPROVAL',
  'APPROVED',
  'REJECTED',
  'PUBLISHED',
  'SOLD_OUT',
  'COMPLETED',
  'CANCELLED',
]);

/** States in which an event is publicly browsable. */
export const PUBLIC_EVENT_STATUSES: EventStatus[] = ['PUBLISHED', 'SOLD_OUT', 'COMPLETED'];

export const BookingStatus = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  FAILED: 'FAILED',
  CANCELLED: 'CANCELLED',
  REFUNDED: 'REFUNDED',
  PARTIALLY_REFUNDED: 'PARTIALLY_REFUNDED',
} as const;
export type BookingStatus = (typeof BookingStatus)[keyof typeof BookingStatus];
export const bookingStatusSchema = z.enum([
  'PENDING',
  'CONFIRMED',
  'FAILED',
  'CANCELLED',
  'REFUNDED',
  'PARTIALLY_REFUNDED',
]);

export const PaymentStatus = {
  CREATED: 'CREATED',
  PENDING: 'PENDING',
  AUTHORIZED: 'AUTHORIZED',
  CAPTURED: 'CAPTURED',
  FAILED: 'FAILED',
  REFUNDED: 'REFUNDED',
  PARTIALLY_REFUNDED: 'PARTIALLY_REFUNDED',
} as const;
export type PaymentStatus = (typeof PaymentStatus)[keyof typeof PaymentStatus];
export const paymentStatusSchema = z.enum([
  'CREATED',
  'PENDING',
  'AUTHORIZED',
  'CAPTURED',
  'FAILED',
  'REFUNDED',
  'PARTIALLY_REFUNDED',
]);

export const PaymentProvider = {
  RAZORPAY: 'RAZORPAY',
  MANUAL: 'MANUAL',
} as const;
export type PaymentProvider = (typeof PaymentProvider)[keyof typeof PaymentProvider];
export const paymentProviderSchema = z.enum(['RAZORPAY', 'MANUAL']);

export const TicketStatus = {
  VALID: 'VALID',
  USED: 'USED',
  CANCELLED: 'CANCELLED',
  REFUNDED: 'REFUNDED',
} as const;
export type TicketStatus = (typeof TicketStatus)[keyof typeof TicketStatus];
export const ticketStatusSchema = z.enum(['VALID', 'USED', 'CANCELLED', 'REFUNDED']);

export const RefundStatus = {
  REQUESTED: 'REQUESTED',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  PROCESSING: 'PROCESSING',
  PROCESSED: 'PROCESSED',
  FAILED: 'FAILED',
} as const;
export type RefundStatus = (typeof RefundStatus)[keyof typeof RefundStatus];
export const refundStatusSchema = z.enum([
  'REQUESTED',
  'APPROVED',
  'REJECTED',
  'PROCESSING',
  'PROCESSED',
  'FAILED',
]);

export const PayoutStatus = {
  REQUESTED: 'REQUESTED',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  PROCESSING: 'PROCESSING',
  PAID: 'PAID',
  FAILED: 'FAILED',
} as const;
export type PayoutStatus = (typeof PayoutStatus)[keyof typeof PayoutStatus];
export const payoutStatusSchema = z.enum([
  'REQUESTED',
  'APPROVED',
  'REJECTED',
  'PROCESSING',
  'PAID',
  'FAILED',
]);

export const CouponType = {
  PERCENT: 'PERCENT',
  FLAT: 'FLAT',
} as const;
export type CouponType = (typeof CouponType)[keyof typeof CouponType];
export const couponTypeSchema = z.enum(['PERCENT', 'FLAT']);

export const ScanResult = {
  VALID: 'VALID',
  ALREADY_USED: 'ALREADY_USED',
  INVALID: 'INVALID',
  WRONG_EVENT: 'WRONG_EVENT',
  CANCELLED: 'CANCELLED',
  REVOKED: 'REVOKED',
} as const;
export type ScanResult = (typeof ScanResult)[keyof typeof ScanResult];
export const scanResultSchema = z.enum([
  'VALID',
  'ALREADY_USED',
  'INVALID',
  'WRONG_EVENT',
  'CANCELLED',
  'REVOKED',
]);

export const NotificationType = {
  REGISTRATION_CONFIRMATION: 'REGISTRATION_CONFIRMATION',
  BOOKING_CONFIRMATION: 'BOOKING_CONFIRMATION',
  PAYMENT_FAILURE: 'PAYMENT_FAILURE',
  TICKET_DELIVERY: 'TICKET_DELIVERY',
  EVENT_REMINDER: 'EVENT_REMINDER',
  EVENT_CANCELLED: 'EVENT_CANCELLED',
  REFUND_STATUS: 'REFUND_STATUS',
  ORGANISER_APPROVED: 'ORGANISER_APPROVED',
  EVENT_APPROVED: 'EVENT_APPROVED',
  EVENT_REJECTED: 'EVENT_REJECTED',
  EVENT_SUBMITTED: 'EVENT_SUBMITTED',
  PAYOUT_STATUS: 'PAYOUT_STATUS',
} as const;
export type NotificationType = (typeof NotificationType)[keyof typeof NotificationType];

export const NotificationChannel = {
  EMAIL: 'EMAIL',
  IN_APP: 'IN_APP',
} as const;
export type NotificationChannel = (typeof NotificationChannel)[keyof typeof NotificationChannel];

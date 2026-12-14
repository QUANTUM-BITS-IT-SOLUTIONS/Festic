/** Cross-cutting constants that must stay in sync between the API and the web app. */

export const COOKIES = {
  access: 'festic_at',
  refresh: 'festic_rt',
  csrf: 'festic_csrf',
} as const;

export const HEADERS = {
  csrf: 'x-csrf-token',
  requestId: 'x-request-id',
} as const;

export const CACHE_TTL = {
  categoriesSeconds: 300,
  citiesSeconds: 300,
  eventListSeconds: 30,
  eventDetailSeconds: 60,
} as const;

/** Booking holds expire so failed checkouts release inventory automatically. */
export const BOOKING_HOLD_MINUTES = 15;

/** Reservation sweep runs on this interval. */
export const RESERVATION_SWEEP_INTERVAL_MS = 60_000;

export const QR = {
  /** Prefix makes QR payloads self identifying and easy to reject when tampered with. */
  prefix: 'FESTIC1',
} as const;

export const SCAN_RESULT_LABELS: Record<string, string> = {
  VALID: 'Valid ticket. Entry allowed.',
  ALREADY_USED: 'Already used. This ticket has been scanned before.',
  INVALID: 'Invalid ticket. This QR code could not be verified.',
  WRONG_EVENT: 'Wrong event. This ticket belongs to a different event.',
  CANCELLED: 'Cancelled ticket. This booking was cancelled.',
  REVOKED: 'Revoked ticket. This ticket has been refunded or voided.',
};

export const AUDIT_ACTIONS = {
  authRegister: 'auth.register',
  authLogin: 'auth.login',
  authLoginFailed: 'auth.login.failed',
  authLogout: 'auth.logout',
  authPasswordChanged: 'auth.password.changed',
  authPasswordReset: 'auth.password.reset',
  userUpdated: 'user.updated',
  userStatusChanged: 'user.status.changed',
  userRoleChanged: 'user.role.changed',
  organiserApplied: 'organiser.applied',
  organiserApproved: 'organiser.approved',
  organiserRejected: 'organiser.rejected',
  organiserSuspended: 'organiser.suspended',
  eventCreated: 'event.created',
  eventUpdated: 'event.updated',
  eventSubmitted: 'event.submitted',
  eventApproved: 'event.approved',
  eventRejected: 'event.rejected',
  eventPublished: 'event.published',
  eventUnpublished: 'event.unpublished',
  eventCancelled: 'event.cancelled',
  bookingCreated: 'booking.created',
  bookingConfirmed: 'booking.confirmed',
  bookingFailed: 'booking.failed',
  bookingCancelled: 'booking.cancelled',
  paymentCaptured: 'payment.captured',
  refundRequested: 'refund.requested',
  refundApproved: 'refund.approved',
  refundRejected: 'refund.rejected',
  refundProcessed: 'refund.processed',
  payoutRequested: 'payout.requested',
  payoutApproved: 'payout.approved',
  payoutRejected: 'payout.rejected',
  payoutPaid: 'payout.paid',
  ticketScanned: 'ticket.scanned',
  categoryCreated: 'category.created',
  categoryUpdated: 'category.updated',
  cityCreated: 'city.created',
  cityUpdated: 'city.updated',
  couponCreated: 'coupon.created',
  couponUpdated: 'coupon.updated',
  couponDeleted: 'coupon.deleted',
  settingsUpdated: 'settings.updated',
  staffAssigned: 'staff.assigned',
  assetUploaded: 'asset.uploaded',
} as const;

export type AuditAction = (typeof AUDIT_ACTIONS)[keyof typeof AUDIT_ACTIONS];

/** Default platform settings, upserted by the seed and editable from the admin dashboard. */
export const DEFAULT_PLATFORM_SETTINGS = {
  platformName: 'Festic',
  supportEmail: 'support@festic.in',
  supportPhone: '+91 90000 00000',
  defaultCity: 'alwar',
  platformFeePercent: 4,
  platformFeeFlatPaise: 1500,
  gstPercent: 18,
  gstin: '',
  organiserCommissionPercent: 10,
  requireEventApproval: true,
  requireOrganiserApproval: true,
  maintenanceMode: false,
} as const;

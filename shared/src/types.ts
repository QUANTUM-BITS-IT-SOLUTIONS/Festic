import type {
  BookingStatus,
  CouponType,
  EventStatus,
  NotificationType,
  OrganiserStatus,
  PaymentStatus,
  PayoutStatus,
  RefundStatus,
  ScanResult,
  TicketStatus,
  UserRole,
  UserStatus,
} from './enums.js';
import type { PriceBreakdown } from './pricing.js';

/** ---------------------------------------------------------------- transport */

export interface ApiSuccess<T> {
  success: true;
  data: T;
  meta?: Record<string, unknown>;
}

export interface ApiErrorBody {
  success: false;
  error: {
    code: string;
    message: string;
    details?: { path: string; message: string }[];
  };
}

export type ApiResponse<T> = ApiSuccess<T> | ApiErrorBody;

export interface Paginated<T> {
  items: T[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasMore: boolean;
}

/** -------------------------------------------------------------------- users */

export interface ProfileDTO {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  avatarUrl: string | null;
  city: string | null;
  bio: string | null;
  dateOfBirth: string | null;
  emailNotifications: boolean;
  marketingEmails: boolean;
  eventReminders: boolean;
}

export interface UserDTO {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  role: UserRole;
  status: UserStatus;
  avatarUrl: string | null;
  emailVerifiedAt: string | null;
  lastLoginAt: string | null;
  createdAt: string;
  profile?: ProfileDTO | null;
  organiser?: OrganiserDTO | null;
}

export interface AuthSessionDTO {
  user: UserDTO;
  /** Double submit CSRF token the client must echo on mutating requests. */
  csrfToken: string;
  expiresAt: string;
}

/** --------------------------------------------------------------- organisers */

export interface OrganiserDTO {
  id: string;
  userId: string;
  businessName: string;
  legalName: string;
  description: string;
  status: OrganiserStatus;
  logoUrl: string | null;
  website: string | null;
  contactEmail: string;
  contactPhone: string;
  gstin: string | null;
  pan: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  postalCode: string | null;
  rejectionReason: string | null;
  approvedAt: string | null;
  commissionPercent: number;
  createdAt: string;
  owner?: Pick<UserDTO, 'id' | 'fullName' | 'email'> | null;
  stats?: OrganiserStatsDTO;
}

export interface OrganiserStatsDTO {
  totalEvents: number;
  publishedEvents: number;
  pendingEvents: number;
  ticketsSold: number;
  grossRevenuePaise: number;
  netRevenuePaise: number;
  pendingPayoutPaise: number;
  upcomingEvents: number;
}

/** ----------------------------------------------------------------- taxonomy */

export interface CategoryDTO {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
  accentColor: string | null;
  imageUrl: string | null;
  sortOrder: number;
  isActive: boolean;
  eventCount?: number;
}

export interface CityDTO {
  id: string;
  name: string;
  slug: string;
  state: string;
  isActive: boolean;
  isDefault: boolean;
  eventCount?: number;
}

export interface VenueDTO {
  id: string;
  name: string;
  address: string;
  landmark: string | null;
  postalCode: string | null;
  latitude: number | null;
  longitude: number | null;
  googleMapsUrl: string | null;
  city: CityDTO | null;
}

/** ------------------------------------------------------------------- events */

export interface TicketTypeDTO {
  id: string;
  eventId: string;
  name: string;
  description: string | null;
  pricePaise: number;
  quantity: number;
  sold: number;
  reserved: number;
  available: number;
  minPerOrder: number;
  maxPerOrder: number;
  salesStartAt: string | null;
  salesEndAt: string | null;
  isActive: boolean;
  perks: string[];
  status: 'ON_SALE' | 'SOLD_OUT' | 'NOT_STARTED' | 'ENDED' | 'INACTIVE';
}

export interface EventImageDTO {
  id: string;
  url: string;
  alt: string | null;
  sortOrder: number;
  isCover: boolean;
}

export interface EventSummaryDTO {
  id: string;
  slug: string;
  title: string;
  tagline: string | null;
  status: EventStatus;
  coverImageUrl: string;
  startAt: string;
  endAt: string;
  city: Pick<CityDTO, 'id' | 'name' | 'slug'> | null;
  venue: Pick<VenueDTO, 'id' | 'name' | 'address'> | null;
  category: Pick<CategoryDTO, 'id' | 'name' | 'slug' | 'accentColor'> | null;
  minPricePaise: number;
  maxPricePaise: number;
  isFree: boolean;
  isFeatured: boolean;
  ticketsSold: number;
  capacity: number;
  availableTickets: number;
  bookingStatus: 'ON_SALE' | 'SOLD_OUT' | 'SALES_CLOSED' | 'ENDED';
  organiser: Pick<OrganiserDTO, 'id' | 'businessName' | 'logoUrl'> | null;
  tags: string[];
  createdAt: string;
}

export interface EventDetailDTO extends EventSummaryDTO {
  description: string;
  doorsOpenAt: string | null;
  dressCode: string | null;
  ageLimit: number;
  highlights: string[];
  refundable: boolean;
  refundCutoffHours: number;
  refundPercent: number;
  refundPolicyText: string | null;
  bannerImageUrl: string | null;
  gallery: EventImageDTO[];
  ticketTypes: TicketTypeDTO[];
  organiser: OrganiserDTO | null;
  isBookable: boolean;
  updatedAt: string;
}

/** ----------------------------------------------------------------- bookings */

export interface BookingItemDTO {
  id: string;
  ticketTypeId: string;
  ticketName: string;
  unitPricePaise: number;
  quantity: number;
  lineTotalPaise: number;
}

export interface AttendeeDTO {
  id: string;
  fullName: string;
  email: string | null;
  phone: string | null;
  ticketTypeId: string;
  ticketId: string | null;
  checkedInAt: string | null;
}

export interface TicketDTO {
  id: string;
  bookingId: string;
  eventId: string;
  ticketTypeId: string;
  ticketCode: string;
  qrPayload: string | null;
  qrImageUrl: string | null;
  status: TicketStatus;
  holderName: string | null;
  seatLabel: string | null;
  scannedAt: string | null;
  scannedBy: string | null;
  createdAt: string;
  event?: Pick<EventSummaryDTO, 'id' | 'slug' | 'title' | 'startAt' | 'coverImageUrl'>;
}

export interface PaymentDTO {
  id: string;
  bookingId: string;
  provider: string;
  providerOrderId: string | null;
  providerPaymentId: string | null;
  amountPaise: number;
  status: PaymentStatus;
  method: string | null;
  failureReason: string | null;
  capturedAt: string | null;
  createdAt: string;
}

export interface RefundDTO {
  id: string;
  bookingId: string;
  paymentId: string | null;
  amountPaise: number;
  status: RefundStatus;
  reason: string | null;
  adminNote: string | null;
  providerRefundId: string | null;
  processedAt: string | null;
  createdAt: string;
  booking?: Pick<BookingDTO, 'id' | 'bookingCode'> | null;
  requestedBy?: Pick<UserDTO, 'id' | 'fullName' | 'email'> | null;
}

export interface BookingDTO {
  id: string;
  bookingCode: string;
  status: BookingStatus;
  eventId: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string | null;
  currency: string;
  subtotalPaise: number;
  discountPaise: number;
  platformFeePaise: number;
  taxPaise: number;
  totalPaise: number;
  refundedPaise: number;
  couponCode: string | null;
  customerNote: string | null;
  cancellationReason: string | null;
  confirmedAt: string | null;
  cancelledAt: string | null;
  expiresAt: string | null;
  createdAt: string;
  items: BookingItemDTO[];
  tickets: TicketDTO[];
  payment: PaymentDTO | null;
  refunds?: RefundDTO[];
  priceBreakdown?: PriceBreakdown;
  event?: EventSummaryDTO;
  customer?: Pick<UserDTO, 'id' | 'fullName' | 'email'>;
}

export interface QuoteDTO {
  eventId: string;
  items: { ticketTypeId: string; ticketName: string; unitPricePaise: number; quantity: number; lineTotalPaise: number }[];
  price: PriceBreakdown;
  coupon: { code: string; description: string | null } | null;
  expiresAt: string;
}

/** ------------------------------------------------------------------ payouts */

export interface PayoutDTO {
  id: string;
  organiserId: string;
  amountPaise: number;
  status: PayoutStatus;
  reference: string | null;
  note: string | null;
  adminNote: string | null;
  requestedAt: string;
  processedAt: string | null;
  organiser?: Pick<OrganiserDTO, 'id' | 'businessName'>;
}

/** ------------------------------------------------------------- notifications */

export interface NotificationDTO {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  isRead: boolean;
  actionUrl: string | null;
  createdAt: string;
}

export interface CouponDTO {
  id: string;
  code: string;
  description: string | null;
  type: CouponType;
  value: number;
  maxDiscountPaise: number | null;
  minOrderPaise: number;
  usageLimit: number | null;
  usedCount: number;
  perUserLimit: number;
  startsAt: string | null;
  expiresAt: string | null;
  eventId: string | null;
  isActive: boolean;
  createdAt: string;
}

export interface AuditLogDTO {
  id: string;
  actorId: string | null;
  actorEmail: string | null;
  action: string;
  entity: string;
  entityId: string | null;
  metadata: Record<string, unknown> | null;
  ip: string | null;
  userAgent: string | null;
  createdAt: string;
}

/** --------------------------------------------------------------- scan result */

export interface ScanResultDTO {
  result: ScanResult;
  message: string;
  ticket: {
    id: string;
    ticketCode: string;
    status: TicketStatus;
    holderName: string | null;
    ticketTypeName: string;
    scannedAt: string | null;
    scannedByName: string | null;
  } | null;
  event: { id: string; title: string; startAt: string } | null;
  booking: { id: string; bookingCode: string } | null;
}

/** --------------------------------------------------------------- platform */

export interface AdminOverviewDTO {
  users: { total: number; customers: number; organisers: number; staff: number; newThisMonth: number };
  events: { total: number; published: number; pendingApproval: number; cancelled: number };
  bookings: { total: number; confirmed: number; cancelled: number; today: number };
  revenue: { grossPaise: number; platformFeePaise: number; refundedPaise: number; thisMonthPaise: number };
  payouts: { pendingCount: number; pendingPaise: number; paidPaise: number };
  approvals: { pendingOrganisers: number; pendingEvents: number; pendingRefunds: number };
}

export interface SalesPointDTO {
  date: string;
  tickets: number;
  revenuePaise: number;
}

export interface OrganiserAnalyticsDTO {
  salesOverTime: SalesPointDTO[];
  salesByCategory: { name: string; tickets: number; revenuePaise: number }[];
  salesByTicketType: { name: string; tickets: number; revenuePaise: number }[];
  checkInRate: { total: number; checkedIn: number; percent: number };
  topEvents: { id: string; title: string; tickets: number; revenuePaise: number }[];
}

export interface PlatformSettingsDTO {
  platformName: string;
  supportEmail: string;
  supportPhone: string;
  defaultCity: string;
  platformFeePercent: number;
  platformFeeFlatPaise: number;
  gstPercent: number;
  gstin: string | null;
  organiserCommissionPercent: number;
  requireEventApproval: boolean;
  requireOrganiserApproval: boolean;
  maintenanceMode: boolean;
  updatedAt: string;
}

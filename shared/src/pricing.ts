import { z } from 'zod';

/** All monetary values in the Festic platform are integers in paise (1 INR = 100 paise). */
export type Paise = number;

export interface PricingConfig {
  /** Platform commission percentage applied on the discounted ticket subtotal. */
  platformFeePercent: number;
  /** Fixed platform fee in paise added per booking. */
  platformFeeFlatPaise: Paise;
  /** GST percentage applied on (discounted subtotal + platform fee). */
  gstPercent: number;
}

export interface PriceLine {
  label: string;
  amount: Paise;
  /** true when the line reduces the payable total (discounts). */
  negative?: boolean;
}

export interface PriceBreakdown {
  currency: 'INR';
  subtotal: Paise;
  discount: Paise;
  taxableAmount: Paise;
  platformFee: Paise;
  taxes: Paise;
  total: Paise;
  /** Convenience: lines ready to be rendered in the UI in order. */
  lines: PriceLine[];
}

export interface PricingInput {
  /** Sum of unit price * quantity for all selected ticket categories. */
  subtotal: Paise;
  /** Absolute discount amount already resolved (coupons etc). */
  discount?: Paise;
  /** Number of tickets, used by fee rules that scale with quantity. */
  quantity?: number;
}

export const DEFAULT_PRICING_CONFIG: PricingConfig = {
  platformFeePercent: 4,
  platformFeeFlatPaise: 1500,
  gstPercent: 18,
};

export const roundPaise = (value: number): Paise => Math.round(value);

/**
 * Single source of truth for the customer-facing price breakdown.
 * Deterministic and integer-only so the frontend can mirror the backend exactly.
 */
export function computePriceBreakdown(
  input: PricingInput,
  config: PricingConfig = DEFAULT_PRICING_CONFIG,
): PriceBreakdown {
  const subtotal = Math.max(0, roundPaise(input.subtotal));
  const discount = Math.min(subtotal, Math.max(0, roundPaise(input.discount ?? 0)));

  const discounted = subtotal - discount;
  const platformFee = roundPaise(
    (discounted * config.platformFeePercent) / 100 + (discounted > 0 ? config.platformFeeFlatPaise : 0),
  );
  const taxableAmount = discounted + platformFee;
  const taxes = roundPaise((taxableAmount * config.gstPercent) / 100);
  const total = taxableAmount + taxes;

  const lines: PriceLine[] = [
    { label: 'Ticket subtotal', amount: subtotal },
  ];
  if (discount > 0) {
    lines.push({ label: 'Discount', amount: discount, negative: true });
  }
  if (platformFee > 0) {
    lines.push({ label: 'Platform fee', amount: platformFee });
  }
  if (taxes > 0) {
    lines.push({ label: `GST (${config.gstPercent}%)`, amount: taxes });
  }

  return {
    currency: 'INR',
    subtotal,
    discount,
    taxableAmount,
    platformFee,
    taxes,
    total,
    lines,
  };
}

/** Razorpay expects the smallest currency unit; INR is already in paise. */
export const toProviderAmount = (paise: Paise): number => Math.max(0, roundPaise(paise));

export const formatINR = (paise: Paise, options?: { withDecimals?: boolean }): string => {
  const withDecimals = options?.withDecimals ?? false;
  const value = paise / 100;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: withDecimals ? 2 : 0,
    maximumFractionDigits: withDecimals ? 2 : 0,
  }).format(value);
};

export const paiseToRupees = (paise: Paise): number => paise / 100;
export const rupeesToPaise = (rupees: number): Paise => roundPaise(rupees * 100);

export const nonNegativeInt = z.number().int().min(0);

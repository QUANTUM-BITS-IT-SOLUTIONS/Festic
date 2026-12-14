import { addMinutes as addMinutesFns, format, isAfter, isBefore, startOfDay, subDays } from 'date-fns';
import { BOOKING_HOLD_MINUTES } from '../config/constants.js';

export const now = (): Date => new Date();

export const addMinutes = (date: Date, minutes: number): Date => addMinutesFns(date, minutes);

/** When an unpaid booking hold expires and its reserved inventory is released. */
export const bookingHoldExpiry = (from: Date = now()): Date => addMinutes(from, BOOKING_HOLD_MINUTES);

export const isPast = (date: Date | null | undefined): boolean => (date ? isBefore(date, now()) : false);

export const isFuture = (date: Date | null | undefined): boolean => (date ? isAfter(date, now()) : false);

export const daysAgo = (days: number): Date => subDays(now(), days);

export const startOfToday = (): Date => startOfDay(now());

/** yyyy-MM-dd key used for grouping sales analytics by day. */
export const dayKey = (date: Date): string => format(date, 'yyyy-MM-dd');

export const formatDateTime = (date: Date): string => format(date, 'dd MMM yyyy, hh:mm a');

export const formatDate = (date: Date): string => format(date, 'dd MMM yyyy');

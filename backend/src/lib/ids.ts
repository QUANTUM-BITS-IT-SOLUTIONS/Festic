import { QR } from '../config/constants.js';
import { hmacSign, hmacVerify, randomCode } from './crypto.js';

export const generateBookingCode = (): string => `FST-${randomCode(8)}`;

export const generateTicketCode = (): string => randomCode(12);

export const generateCouponCode = (): string => `FESTIC${randomCode(6)}`;

const DIACRITICS = /[\u0300-\u036f]/g;

export const slugify = (input: string): string =>
  input
    .normalize('NFKD')
    .replace(DIACRITICS, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 140);

/**
 * QR payload format: FESTIC1:<ticketCode>:<eventId>:<signature>
 * It contains no personal data - only opaque identifiers the API re-validates
 * against the database and the signed event association.
 */
export const buildQrPayload = (ticketCode: string, eventId: string): string =>
  [QR.prefix, ticketCode, eventId, hmacSign(`${ticketCode}.${eventId}`)].join(':');

export interface ParsedQrPayload {
  ticketCode: string;
  eventId: string;
  signature: string;
}

export const parseQrPayload = (payload: string): ParsedQrPayload | null => {
  const trimmed = payload.trim();
  const parts = trimmed.split(':');
  if (parts.length !== 4) return null;
  const [prefix, ticketCode, eventId, signature] = parts as [string, string, string, string];
  if (prefix !== QR.prefix || !ticketCode || !eventId || !signature) return null;
  return { ticketCode, eventId, signature };
};

export const verifyQrSignature = ({ ticketCode, eventId, signature }: ParsedQrPayload): boolean =>
  hmacVerify(`${ticketCode}.${eventId}`, signature);

/** Truncated, display friendly identifier, e.g. FST-4XK2…9QW1 */
export const shortCode = (code: string): string =>
  code.length <= 10 ? code : `${code.slice(0, 9)}…${code.slice(-4)}`;

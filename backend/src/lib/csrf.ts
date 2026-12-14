import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { env } from '../config/env.js';

/**
 * Signed double-submit CSRF tokens.
 *
 * The token is `nonce.signature`. It travels to the browser in a readable
 * cookie and must be echoed back in the `x-csrf-token` header. The signature
 * prevents a subdomain from forging a token value, and the cookie/header match
 * ensures the request originated from our own page context.
 */

const sign = (nonce: string): string => createHmac('sha256', env.CSRF_SECRET).update(nonce).digest('base64url');

export const createCsrfToken = (): string => {
  const nonce = randomBytes(18).toString('base64url');
  return `${nonce}.${sign(nonce)}`;
};

export const verifyCsrfToken = (token: string | undefined | null): boolean => {
  if (!token) return false;
  const [nonce, signature] = token.split('.');
  if (!nonce || !signature) return false;

  const expected = Buffer.from(sign(nonce));
  const provided = Buffer.from(signature);
  if (expected.length !== provided.length) return false;
  return timingSafeEqual(expected, provided);
};

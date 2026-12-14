import type { NextFunction, Request, Response } from 'express';
import { COOKIES, HEADERS } from '../config/constants.js';
import { verifyCsrfToken } from '../lib/csrf.js';
import { constantTimeEquals } from '../lib/crypto.js';
import { AppError, ErrorCode } from '../lib/errors.js';

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

/** Endpoints that authenticate by request signature instead of a cookie session. */
const EXEMPT_PREFIXES = ['/api/v1/payments/webhook'];

/**
 * Signed double-submit CSRF protection.
 *
 * The token from the readable `festic_csrf` cookie must be echoed back in the
 * `x-csrf-token` header. Before a session exists (sign-in, register) there is no
 * cookie to match and SameSite=Lax already blocks cross-site POSTs, so those
 * requests pass through.
 */
export const csrfProtection = (req: Request, _res: Response, next: NextFunction): void => {
  if (SAFE_METHODS.has(req.method)) {
    next();
    return;
  }

  if (EXEMPT_PREFIXES.some((prefix) => req.path.startsWith(prefix))) {
    next();
    return;
  }

  const cookies = (req.cookies ?? {}) as Record<string, string>;
  const cookieToken = cookies[COOKIES.csrf];

  if (!cookieToken) {
    next();
    return;
  }

  const headerToken =
    req.get(HEADERS.csrf) ??
    (req.body && typeof req.body === 'object' ? (req.body as Record<string, unknown>)._csrf : undefined);

  const matches =
    typeof headerToken === 'string' &&
    headerToken.length > 0 &&
    constantTimeEquals(cookieToken, headerToken);

  if (!verifyCsrfToken(cookieToken) || !matches) {
    next(
      new AppError(
        403,
        ErrorCode.CSRF_FAILED,
        'This request could not be verified. Refresh the page and try again.',
      ),
    );
    return;
  }

  next();
};

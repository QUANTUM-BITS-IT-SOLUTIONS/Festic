import type { NextFunction, Request, Response } from 'express';
import rateLimit, { type Options } from 'express-rate-limit';
import { env } from '../config/env.js';
import { COOKIES } from '../config/constants.js';
import { ErrorCode } from '../lib/errors.js';

const keyGenerator = (prefix: string) => (req: Request): string => {
  const identity = req.auth?.userId ?? req.ip ?? 'unknown';
  return `${prefix}:${identity}`;
};

const baseOptions = (prefix: string, overrides: Partial<Options>): Partial<Options> => ({
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  keyGenerator: keyGenerator(prefix),
  skip: () => env.isTest,
  handler: (_req, res) => {
    res.status(429).json({
      success: false,
      error: {
        code: ErrorCode.RATE_LIMITED,
        message: 'Too many requests. Please slow down and try again shortly.',
      },
    });
  },
  ...overrides,
});

export const apiLimiter = rateLimit(
  baseOptions('api', { windowMs: env.RATE_LIMIT_WINDOW_MS, limit: env.RATE_LIMIT_MAX }),
);

/** Tighter budget for credential endpoints to blunt brute force attempts. */
export const authLimiter = rateLimit(
  baseOptions('auth', {
    windowMs: 15 * 60 * 1000,
    limit: env.AUTH_RATE_LIMIT_MAX,
    keyGenerator: (req: Request) => `auth:${req.ip ?? 'unknown'}:${String((req.body as { email?: string })?.email ?? '').toLowerCase()}`,
  }),
);

/** Applies to state changing endpoints (bookings, event writes). */
export const writeLimiter = rateLimit(
  baseOptions('write', { windowMs: 60 * 1000, limit: 60 }),
);

/** Door staff scanning bursts - generous but bounded. */
export const scanLimiter = rateLimit(
  baseOptions('scan', { windowMs: 60 * 1000, limit: 240 }),
);

export const uploadLimiter = rateLimit(
  baseOptions('upload', { windowMs: 60 * 1000, limit: 30 }),
);

export const publicLimiter = rateLimit(
  baseOptions('public', { windowMs: 60 * 1000, limit: 600 }),
);

export const csrfCookieName = COOKIES.csrf;

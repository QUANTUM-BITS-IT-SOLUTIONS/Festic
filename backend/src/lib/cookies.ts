import type { CookieOptions, Response } from 'express';
import { COOKIES } from '../config/constants.js';
import { env } from '../config/env.js';
import { parseDurationMs } from './duration.js';

export const ACCESS_TOKEN_TTL_MS = parseDurationMs(env.JWT_ACCESS_TTL, 15 * 60_000);
export const REFRESH_TOKEN_TTL_MS = parseDurationMs(env.JWT_REFRESH_TTL, 30 * 86_400_000);

const baseCookieOptions = (): CookieOptions => ({
  httpOnly: true,
  secure: env.COOKIE_SECURE,
  // Lax blocks cross-site POSTs (login CSRF) while still allowing normal navigation.
  sameSite: 'lax',
  domain: env.cookieDomain,
  path: '/',
});

export const authCookieOptions = (maxAgeMs: number): CookieOptions => ({
  ...baseCookieOptions(),
  maxAge: maxAgeMs,
});

/** The CSRF token must be readable by the SPA bundle, so it is deliberately not httpOnly. */
export const csrfCookieOptions = (maxAgeMs: number): CookieOptions => ({
  ...baseCookieOptions(),
  httpOnly: false,
  maxAge: maxAgeMs,
});

export interface AuthCookieTokens {
  accessToken: string;
  refreshToken: string;
  csrfToken: string;
}

export const setAuthCookies = (res: Response, tokens: AuthCookieTokens): void => {
  res.cookie(COOKIES.access, tokens.accessToken, authCookieOptions(ACCESS_TOKEN_TTL_MS));
  res.cookie(COOKIES.refresh, tokens.refreshToken, authCookieOptions(REFRESH_TOKEN_TTL_MS));
  res.cookie(COOKIES.csrf, tokens.csrfToken, csrfCookieOptions(REFRESH_TOKEN_TTL_MS));
};

export const clearAuthCookies = (res: Response): void => {
  res.clearCookie(COOKIES.access, baseCookieOptions());
  res.clearCookie(COOKIES.refresh, baseCookieOptions());
  res.clearCookie(COOKIES.csrf, { ...baseCookieOptions(), httpOnly: false });
};

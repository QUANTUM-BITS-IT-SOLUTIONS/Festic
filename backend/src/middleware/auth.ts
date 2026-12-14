import type { NextFunction, Request, RequestHandler, Response } from 'express';
import jwt from 'jsonwebtoken';
import type { UserRole } from '@festic/shared';
import { COOKIES } from '../config/constants.js';
import { env } from '../config/env.js';
import { asyncHandler, forbidden, unauthorized } from '../lib/errors.js';
import { prisma } from '../lib/prisma.js';
import type { AccessTokenPayload, AuthContext } from '../types/auth.js';

const extractAccessToken = (req: Request): string | null => {
  const header = req.get('authorization');
  if (header?.startsWith('Bearer ')) {
    const value = header.slice('Bearer '.length).trim();
    if (value) return value;
  }

  const cookies = req.cookies as Record<string, string> | undefined;
  return cookies?.[COOKIES.access] ?? null;
};

/**
 * Verifies the access token *and* the underlying session row. Checking the
 * session on every request is what makes logout, suspension and role changes
 * take effect immediately instead of after the token expires.
 */
const resolveAuth = async (token: string): Promise<AuthContext | null> => {
  let payload: AccessTokenPayload;
  try {
    payload = jwt.verify(token, env.JWT_ACCESS_SECRET) as AccessTokenPayload;
  } catch {
    return null;
  }

  if (payload.typ !== 'access' || !payload.sub || !payload.sid) return null;

  const session = await prisma.session.findUnique({
    where: { id: payload.sid },
    select: {
      id: true,
      revokedAt: true,
      expiresAt: true,
      userId: true,
      user: {
        select: {
          id: true,
          email: true,
          fullName: true,
          role: true,
          status: true,
          deletedAt: true,
          organiser: { select: { id: true, status: true } },
        },
      },
    },
  });

  if (!session || session.revokedAt || session.expiresAt <= new Date()) return null;
  if (session.userId !== payload.sub) return null;
  if (session.user.status !== 'ACTIVE' || session.user.deletedAt) return null;

  return {
    userId: session.user.id,
    sessionId: session.id,
    email: session.user.email,
    fullName: session.user.fullName,
    role: session.user.role,
    organiserId: session.user.organiser?.id ?? null,
    organiserStatus: session.user.organiser?.status ?? null,
  };
};

/** Requires a valid session; rejects with 401 otherwise. */
export const authenticate: RequestHandler = asyncHandler(async (req: Request) => {
  const token = extractAccessToken(req);
  if (!token) throw unauthorized();

  const auth = await resolveAuth(token);
  if (!auth) throw unauthorized('Your session has expired. Please sign in again.');

  req.auth = auth;
});

/** Attaches the caller when present but never blocks the request. */
export const optionalAuth: RequestHandler = asyncHandler(async (req: Request) => {
  const token = extractAccessToken(req);
  if (!token) return;

  const auth = await resolveAuth(token);
  if (auth) req.auth = auth;
});

/** Role gate. Always runs after `authenticate`. */
export const authorize =
  (...roles: UserRole[]): RequestHandler =>
  (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.auth) {
      next(unauthorized());
      return;
    }
    if (roles.length > 0 && !roles.includes(req.auth.role)) {
      next(forbidden());
      return;
    }
    next();
  };

/** Organiser routes additionally require an approved organiser profile. Admins pass through. */
export const requireApprovedOrganiser: RequestHandler = (req: Request, _res: Response, next: NextFunction): void => {
  if (!req.auth) {
    next(unauthorized());
    return;
  }
  if (req.auth.role === 'ADMIN') {
    next();
    return;
  }
  if (req.auth.role !== 'ORGANISER') {
    next(forbidden('An organiser account is required for this action.'));
    return;
  }
  if (req.auth.organiserStatus !== 'APPROVED') {
    next(forbidden('Your organiser account is still awaiting approval.'));
    return;
  }
  next();
};

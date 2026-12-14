import type { Request, Response } from 'express';
import type {
  AuthSessionDTO,
  ChangePasswordInput,
  ForgotPasswordInput,
  LoginInput,
  RegisterInput,
  ResetPasswordInput,
  UpdateProfileInput,
} from '@festic/shared';
import { COOKIES } from '../../config/constants.js';
import {
  clearAuthCookies,
  csrfCookieOptions,
  REFRESH_TOKEN_TTL_MS,
  setAuthCookies,
} from '../../lib/cookies.js';
import { createCsrfToken } from '../../lib/csrf.js';
import { asyncHandler, unauthorized } from '../../lib/errors.js';
import { sendCreated, sendMessage, sendSuccess } from '../../lib/http.js';
import { getValidated } from '../../middleware/validate.js';
import type { AuthContext } from '../../types/auth.js';
import * as authService from '../../services/auth.service.js';
import type { AuthSession, RequestMeta } from '../../services/auth.service.js';

const requestMeta = (req: Request): RequestMeta => ({
  ip: req.ip ?? null,
  userAgent: req.get('user-agent') ?? null,
});

const requireAuth = (req: Request): AuthContext => {
  if (!req.auth) throw unauthorized();
  return req.auth;
};

const readCookie = (req: Request, name: string): string | undefined =>
  (req.cookies as Record<string, string> | undefined)?.[name];

const respondWithSession = (res: Response, session: AuthSession, status: number): void => {
  setAuthCookies(res, session);

  const body: AuthSessionDTO = {
    user: session.user,
    csrfToken: session.csrfToken,
    expiresAt: session.expiresAt.toISOString(),
  };

  if (status === 201) sendCreated(res, body);
  else sendSuccess(res, body);
};

export const register = asyncHandler(async (req: Request, res: Response) => {
  const input = getValidated<RegisterInput>(req, 'body');
  const session = await authService.registerUser(input, requestMeta(req));
  respondWithSession(res, session, 201);
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const input = getValidated<LoginInput>(req, 'body');
  const session = await authService.loginUser(input, requestMeta(req));
  respondWithSession(res, session, 200);
});

export const refresh = asyncHandler(async (req: Request, res: Response) => {
  const session = await authService.refreshSession(readCookie(req, COOKIES.refresh), requestMeta(req));
  respondWithSession(res, session, 200);
});

export const logout = asyncHandler(async (req: Request, res: Response) => {
  await authService.revokeSession(readCookie(req, COOKIES.refresh), requestMeta(req));
  clearAuthCookies(res);
  sendMessage(res, 'You have been signed out.');
});

export const logoutAll = asyncHandler(async (req: Request, res: Response) => {
  const auth = requireAuth(req);
  await authService.revokeAllSessions(auth.userId);
  clearAuthCookies(res);
  sendMessage(res, 'You have been signed out of every device.');
});

/** Returns the current session; also re-issues the CSRF token after a hard reload. */
export const me = asyncHandler(async (req: Request, res: Response) => {
  const auth = requireAuth(req);
  const { user, expiresAt } = await authService.getSessionPayload(auth.userId, auth.sessionId);

  let csrfToken = readCookie(req, COOKIES.csrf);
  if (!csrfToken) {
    csrfToken = createCsrfToken();
    res.cookie(COOKIES.csrf, csrfToken, csrfCookieOptions(REFRESH_TOKEN_TTL_MS));
  }

  const body: AuthSessionDTO = { user, csrfToken, expiresAt: expiresAt.toISOString() };
  sendSuccess(res, body);
});

export const updateMe = asyncHandler(async (req: Request, res: Response) => {
  const auth = requireAuth(req);
  const input = getValidated<UpdateProfileInput>(req, 'body');
  const user = await authService.updateOwnProfile(auth.userId, input);
  sendSuccess(res, user);
});

export const changePasswordHandler = asyncHandler(async (req: Request, res: Response) => {
  const auth = requireAuth(req);
  const input = getValidated<ChangePasswordInput>(req, 'body');
  await authService.changePassword(auth.userId, auth.sessionId, input, requestMeta(req));
  sendMessage(res, 'Your password has been updated. Other devices have been signed out.');
});

export const forgotPassword = asyncHandler(async (req: Request, res: Response) => {
  const input = getValidated<ForgotPasswordInput>(req, 'body');
  await authService.requestPasswordReset(input.email, requestMeta(req));
  sendMessage(res, 'If an account exists for that email, a password reset link is on its way.');
});

export const resetPasswordHandler = asyncHandler(async (req: Request, res: Response) => {
  const input = getValidated<ResetPasswordInput>(req, 'body');
  await authService.resetPassword(input, requestMeta(req));
  sendMessage(res, 'Your password has been reset. You can now sign in.');
});

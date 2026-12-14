import jwt, { type SignOptions } from 'jsonwebtoken';
import type {
  ChangePasswordInput,
  LoginInput,
  RegisterInput,
  ResetPasswordInput,
  UpdateProfileInput,
  UserDTO,
} from '@festic/shared';
import { BRAND, LAUNCH_CITY, UserRole } from '@festic/shared';
import { AUDIT_ACTIONS } from '../config/constants.js';
import { env } from '../config/env.js';
import { REFRESH_TOKEN_TTL_MS } from '../lib/cookies.js';
import { createCsrfToken } from '../lib/csrf.js';
import { hashPassword, randomToken, sha256Hex, verifyPassword } from '../lib/crypto.js';
import { badRequest, conflict, forbidden, unauthorized } from '../lib/errors.js';
import { toUserDTO, type UserWithRelations } from '../lib/mappers.js';
import { prisma } from '../lib/prisma.js';
import { passwordResetEmail, welcomeEmail } from '../emails/templates.js';
import type { AccessTokenPayload } from '../types/auth.js';
import { recordAudit } from './audit.service.js';
import { sendEmail } from './email.service.js';
import { notify } from './notification.service.js';

const PASSWORD_RESET_TTL_MINUTES = 30;

export interface RequestMeta {
  ip?: string | null;
  userAgent?: string | null;
}

export interface AuthSession {
  user: UserDTO;
  accessToken: string;
  refreshToken: string;
  csrfToken: string;
  sessionId: string;
  expiresAt: Date;
}

const signAccessToken = (payload: AccessTokenPayload): string =>
  jwt.sign(payload, env.JWT_ACCESS_SECRET, { expiresIn: env.JWT_ACCESS_TTL } as SignOptions);

const assertAccountUsable = (user: { status: string; deletedAt: Date | null }): void => {
  if (user.deletedAt || user.status === 'DELETED') throw forbidden('This account is no longer active.');
  if (user.status === 'SUSPENDED') {
    throw forbidden('This account has been suspended. Please contact support for help.');
  }
};

const createSession = async (user: UserWithRelations, meta: RequestMeta): Promise<AuthSession> => {
  const refreshToken = randomToken(48);
  const expiresAt = new Date(Date.now() + REFRESH_TOKEN_TTL_MS);

  const session = await prisma.session.create({
    data: {
      userId: user.id,
      tokenHash: sha256Hex(refreshToken),
      expiresAt,
      ip: meta.ip ?? null,
      userAgent: meta.userAgent ?? null,
    },
  });

  const accessToken = signAccessToken({ sub: user.id, sid: session.id, role: user.role, typ: 'access' });

  return {
    user: toUserDTO(user),
    accessToken,
    refreshToken,
    csrfToken: createCsrfToken(),
    sessionId: session.id,
    expiresAt,
  };
};

export const registerUser = async (input: RegisterInput, meta: RequestMeta): Promise<AuthSession> => {
  const email = input.email.toLowerCase();

  const [emailTaken, phoneTaken] = await Promise.all([
    prisma.user.findUnique({ where: { email }, select: { id: true } }),
    input.phone
      ? prisma.user.findUnique({ where: { phone: input.phone }, select: { id: true } })
      : Promise.resolve(null),
  ]);

  if (emailTaken) throw conflict('An account with this email already exists.');
  if (phoneTaken) throw conflict('An account with this phone number already exists.');

  const user = await prisma.user.create({
    data: {
      email,
      phone: input.phone,
      passwordHash: await hashPassword(input.password),
      fullName: input.fullName,
      role: input.role === 'ORGANISER' ? UserRole.ORGANISER : UserRole.CUSTOMER,
      profile: { create: {} },
    },
    include: { profile: true, organiser: true },
  });

  await recordAudit({
    action: AUDIT_ACTIONS.authRegister,
    entity: 'User',
    entityId: user.id,
    actorId: user.id,
    actorEmail: user.email,
    ip: meta.ip,
    userAgent: meta.userAgent,
    metadata: { role: user.role },
  });

  const session = await createSession(user, meta);

  await notify({
    userId: user.id,
    type: 'REGISTRATION_CONFIRMATION',
    title: `Welcome to ${BRAND.name}`,
    body: `Your Festic account is ready. Start exploring events in ${LAUNCH_CITY.name}.`,
    actionUrl: '/events',
    email: { to: user.email, content: welcomeEmail({ fullName: user.fullName, city: LAUNCH_CITY.name }) },
  });

  return session;
};

export const loginUser = async (input: LoginInput, meta: RequestMeta): Promise<AuthSession> => {
  const email = input.email.toLowerCase();

  const user = await prisma.user.findUnique({
    where: { email },
    include: { profile: true, organiser: true },
  });

  const passwordMatches = user ? await verifyPassword(input.password, user.passwordHash) : false;

  if (!user || !passwordMatches) {
    await recordAudit({
      action: AUDIT_ACTIONS.authLoginFailed,
      entity: 'User',
      entityId: user?.id ?? null,
      actorId: user?.id ?? null,
      actorEmail: email,
      ip: meta.ip,
      userAgent: meta.userAgent,
      metadata: { reason: 'invalid_credentials' },
    });
    throw unauthorized('Incorrect email or password.');
  }

  assertAccountUsable(user);

  await prisma.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });

  const session = await createSession(user, meta);

  await recordAudit({
    action: AUDIT_ACTIONS.authLogin,
    entity: 'User',
    entityId: user.id,
    actorId: user.id,
    actorEmail: user.email,
    ip: meta.ip,
    userAgent: meta.userAgent,
    metadata: { role: user.role },
  });

  return session;
};

/** Rotates the refresh token on every use so a leaked token has a single lifetime. */
export const refreshSession = async (rawRefreshToken: string | undefined, meta: RequestMeta): Promise<AuthSession> => {
  if (!rawRefreshToken) throw unauthorized('Your session has expired. Please sign in again.');

  const session = await prisma.session.findUnique({
    where: { tokenHash: sha256Hex(rawRefreshToken) },
    include: { user: { include: { profile: true, organiser: true } } },
  });

  if (!session || session.revokedAt || session.expiresAt <= new Date()) {
    throw unauthorized('Your session has expired. Please sign in again.');
  }

  assertAccountUsable(session.user);

  const refreshToken = randomToken(48);
  const expiresAt = new Date(Date.now() + REFRESH_TOKEN_TTL_MS);

  await prisma.session.update({
    where: { id: session.id },
    data: {
      tokenHash: sha256Hex(refreshToken),
      expiresAt,
      ip: meta.ip ?? session.ip,
      userAgent: meta.userAgent ?? session.userAgent,
    },
  });

  const accessToken = signAccessToken({
    sub: session.userId,
    sid: session.id,
    role: session.user.role,
    typ: 'access',
  });

  return {
    user: toUserDTO(session.user),
    accessToken,
    refreshToken,
    csrfToken: createCsrfToken(),
    sessionId: session.id,
    expiresAt,
  };
};

export const revokeSession = async (rawRefreshToken: string | undefined, meta: RequestMeta): Promise<void> => {
  if (!rawRefreshToken) return;

  const session = await prisma.session.findUnique({
    where: { tokenHash: sha256Hex(rawRefreshToken) },
    select: { id: true, userId: true },
  });

  if (!session) return;

  await prisma.session.updateMany({
    where: { id: session.id, revokedAt: null },
    data: { revokedAt: new Date() },
  });

  await recordAudit({
    action: AUDIT_ACTIONS.authLogout,
    entity: 'Session',
    entityId: session.id,
    actorId: session.userId,
    ip: meta.ip,
    userAgent: meta.userAgent,
  });
};

export const revokeAllSessions = async (userId: string, exceptSessionId?: string): Promise<void> => {
  await prisma.session.updateMany({
    where: { userId, revokedAt: null, ...(exceptSessionId ? { NOT: { id: exceptSessionId } } : {}) },
    data: { revokedAt: new Date() },
  });
};

export const getSessionPayload = async (
  userId: string,
  sessionId: string,
): Promise<{ user: UserDTO; expiresAt: Date }> => {
  const session = await prisma.session.findUnique({
    where: { id: sessionId },
    include: { user: { include: { profile: true, organiser: true } } },
  });

  if (!session || session.revokedAt || session.userId !== userId || session.expiresAt <= new Date()) {
    throw unauthorized('Your session has expired. Please sign in again.');
  }

  assertAccountUsable(session.user);

  return { user: toUserDTO(session.user), expiresAt: session.expiresAt };
};

export const changePassword = async (
  userId: string,
  sessionId: string,
  input: ChangePasswordInput,
  meta: RequestMeta,
): Promise<void> => {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw unauthorized();

  if (!(await verifyPassword(input.currentPassword, user.passwordHash))) {
    throw badRequest('Your current password is incorrect.');
  }

  if (input.currentPassword === input.newPassword) {
    throw badRequest('Your new password must be different from your current password.');
  }

  await prisma.user.update({
    where: { id: userId },
    data: { passwordHash: await hashPassword(input.newPassword) },
  });

  // Every other device is signed out; the current session stays valid.
  await revokeAllSessions(userId, sessionId);

  await recordAudit({
    action: AUDIT_ACTIONS.authPasswordChanged,
    entity: 'User',
    entityId: userId,
    actorId: userId,
    actorEmail: user.email,
    ip: meta.ip,
    userAgent: meta.userAgent,
  });
};

export const updateOwnProfile = async (userId: string, input: UpdateProfileInput): Promise<UserDTO> => {
  if (input.phone) {
    const owner = await prisma.user.findUnique({ where: { phone: input.phone }, select: { id: true } });
    if (owner && owner.id !== userId) {
      throw conflict('That phone number is already linked to another account.');
    }
  }

  const profileData = {
    dateOfBirth: input.dateOfBirth,
    city: input.city,
    bio: input.bio,
    emailNotifications: input.emailNotifications,
    marketingEmails: input.marketingEmails,
    eventReminders: input.eventReminders,
  };

  const user = await prisma.user.update({
    where: { id: userId },
    data: {
      fullName: input.fullName,
      phone: input.phone,
      avatarUrl: input.avatarUrl,
      profile: { upsert: { create: { ...profileData }, update: { ...profileData } } },
    },
    include: { profile: true, organiser: true },
  });

  await recordAudit({
    action: AUDIT_ACTIONS.userUpdated,
    entity: 'User',
    entityId: userId,
    actorId: userId,
    actorEmail: user.email,
  });

  return toUserDTO(user);
};

export const requestPasswordReset = async (email: string, meta: RequestMeta): Promise<void> => {
  const user = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });

  // Always resolve successfully so the endpoint cannot be used to enumerate accounts.
  if (!user || user.status !== 'ACTIVE') return;

  const token = randomToken(32);

  await prisma.passwordResetToken.create({
    data: {
      userId: user.id,
      tokenHash: sha256Hex(token),
      expiresAt: new Date(Date.now() + PASSWORD_RESET_TTL_MINUTES * 60_000),
    },
  });

  const resetUrl = `${env.WEB_BASE_URL}/reset-password?token=${encodeURIComponent(token)}`;

  await sendEmail({
    to: user.email,
    content: passwordResetEmail({
      fullName: user.fullName,
      resetUrl,
      expiresInMinutes: PASSWORD_RESET_TTL_MINUTES,
    }),
  });

  await recordAudit({
    action: AUDIT_ACTIONS.authPasswordReset,
    entity: 'User',
    entityId: user.id,
    actorId: user.id,
    actorEmail: user.email,
    ip: meta.ip,
    userAgent: meta.userAgent,
    metadata: { stage: 'requested' },
  });
};

export const resetPassword = async (input: ResetPasswordInput, meta: RequestMeta): Promise<void> => {
  const record = await prisma.passwordResetToken.findUnique({
    where: { tokenHash: sha256Hex(input.token) },
  });

  const invalid = () =>
    badRequest('This password reset link is invalid or has expired. Please request a new one.');

  if (!record || record.usedAt || record.expiresAt <= new Date()) throw invalid();

  const user = await prisma.user.findUnique({
    where: { id: record.userId },
    select: { id: true, email: true },
  });
  if (!user) throw invalid();

  const usedAt = new Date();

  await prisma.$transaction([
    prisma.user.update({
      where: { id: user.id },
      data: { passwordHash: await hashPassword(input.password) },
    }),
    prisma.passwordResetToken.update({ where: { id: record.id }, data: { usedAt } }),
    prisma.session.updateMany({
      where: { userId: user.id, revokedAt: null },
      data: { revokedAt: usedAt },
    }),
  ]);

  await recordAudit({
    action: AUDIT_ACTIONS.authPasswordReset,
    entity: 'User',
    entityId: user.id,
    actorId: user.id,
    actorEmail: user.email,
    ip: meta.ip,
    userAgent: meta.userAgent,
    metadata: { stage: 'completed' },
  });
};

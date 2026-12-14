import type { NotificationType } from '@festic/shared';
import { logger } from '../lib/logger.js';
import { prisma } from '../lib/prisma.js';
import { sendEmail, type SendEmailInput } from './email.service.js';

export interface NotifyInput {
  /** When omitted only the email is sent (e.g. password resets). */
  userId?: string | null;
  type: NotificationType;
  title: string;
  body: string;
  actionUrl?: string | null;
  email?: SendEmailInput | null;
}

export interface NotifyResult {
  notificationId: string | null;
  emailed: boolean;
}

/**
 * Delivers a user-facing notification in-app and, optionally, by email.
 *
 * Notification failures are recorded but never thrown: a customer must still be
 * able to complete a booking even if their email bounces.
 */
export const notify = async ({ userId, type, title, body, actionUrl, email }: NotifyInput): Promise<NotifyResult> => {
  let notificationId: string | null = null;

  if (userId) {
    try {
      const record = await prisma.notification.create({
        data: {
          userId,
          type,
          title,
          body,
          actionUrl: actionUrl ?? null,
        },
      });
      notificationId = record.id;
    } catch (error) {
      logger.error('Failed to create notification', { type, error: error instanceof Error ? error.message : error });
    }
  }

  if (!email) return { notificationId, emailed: false };

  let emailed = false;
  let emailError: string | null = null;

  try {
    await sendEmail(email);
    emailed = true;
  } catch (error) {
    emailError = error instanceof Error ? error.message : 'Unknown delivery error';
    logger.error('Failed to deliver notification email', { to: email.to, error: emailError });
  }

  if (notificationId) {
    await prisma.notification
      .update({
        where: { id: notificationId },
        data: {
          emailStatus: emailed ? 'SENT' : 'FAILED',
          sentAt: emailed ? new Date() : null,
          emailError,
        },
      })
      .catch(() => undefined);
  }

  return { notificationId, emailed };
};

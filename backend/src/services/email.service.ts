import nodemailer, { type Transporter } from 'nodemailer';
import { env } from '../config/env.js';
import { logger } from '../lib/logger.js';
import type { EmailContent } from '../emails/templates.js';

/**
 * Email transport.
 *
 * `EMAIL_PROVIDER=console` (the default) logs the message instead of sending so
 * local development never contacts a mail server. Set `EMAIL_PROVIDER=smtp`
 * with SMTP_* credentials to deliver real mail - no credentials are ever
 * hardcoded here.
 */

let transporter: Transporter | null = null;

const createTransport = (): Transporter | null => {
  if (env.EMAIL_PROVIDER !== 'smtp') return null;

  if (!env.SMTP_HOST) {
    logger.warn('EMAIL_PROVIDER=smtp but SMTP_HOST is empty; falling back to the console transport');
    return null;
  }

  return nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_SECURE,
    auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASSWORD } : undefined,
  });
};

const getTransporter = (): Transporter | null => {
  if (!transporter) transporter = createTransport();
  return transporter;
};

export interface SendEmailInput {
  to: string;
  content: EmailContent;
  replyTo?: string;
}

export const sendEmail = async ({ to, content, replyTo }: SendEmailInput): Promise<void> => {
  const transport = getTransporter();

  if (!transport) {
    logger.info(`email(console) -> ${to} :: ${content.subject}`);
    if (!env.isProduction) logger.debug(`email body\n${content.text}`);
    return;
  }

  await transport.sendMail({
    from: env.EMAIL_FROM,
    to,
    subject: content.subject,
    text: content.text,
    html: content.html,
    replyTo,
  });
};

/** Called once at startup so misconfiguration surfaces immediately. */
export const verifyEmailTransport = async (): Promise<void> => {
  const transport = getTransporter();
  if (!transport) {
    logger.info('email provider: console (set EMAIL_PROVIDER=smtp to deliver real mail)');
    return;
  }
  await transport.verify();
  logger.info('email provider: smtp connection verified');
};

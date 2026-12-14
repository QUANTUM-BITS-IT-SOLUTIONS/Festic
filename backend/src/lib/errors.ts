import type { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { Prisma } from '@prisma/client';
import { logger } from './logger.js';

/** Stable machine readable error codes returned to clients. */
export const ErrorCode = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  UNAUTHENTICATED: 'UNAUTHENTICATED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  CONFLICT: 'CONFLICT',
  RATE_LIMITED: 'RATE_LIMITED',
  CSRF_FAILED: 'CSRF_FAILED',
  PAYLOAD_TOO_LARGE: 'PAYLOAD_TOO_LARGE',
  UNSUPPORTED_MEDIA: 'UNSUPPORTED_MEDIA',
  INSUFFICIENT_INVENTORY: 'INSUFFICIENT_INVENTORY',
  PAYMENT_REQUIRED: 'PAYMENT_REQUIRED',
  PAYMENT_FAILED: 'PAYMENT_FAILED',
  PAYMENT_NOT_CONFIGURED: 'PAYMENT_NOT_CONFIGURED',
  BOOKING_EXPIRED: 'BOOKING_EXPIRED',
  UNPROCESSABLE: 'UNPROCESSABLE',
  INTERNAL: 'INTERNAL',
} as const;

export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode];

export class AppError extends Error {
  readonly status: number;
  readonly code: ErrorCode;
  readonly details?: { path: string; message: string }[];
  /** Extra payload merged into the JSON body (never contains secrets). */
  readonly meta?: Record<string, unknown>;

  constructor(
    status: number,
    code: ErrorCode,
    message: string,
    options: { details?: { path: string; message: string }[]; meta?: Record<string, unknown> } = {},
  ) {
    super(message);
    this.name = 'AppError';
    this.status = status;
    this.code = code;
    this.details = options.details;
    this.meta = options.meta;
  }
}

export const badRequest = (message: string, details?: { path: string; message: string }[]) =>
  new AppError(400, ErrorCode.VALIDATION_ERROR, message, { details });

export const unauthorized = (message = 'You must be signed in to continue') =>
  new AppError(401, ErrorCode.UNAUTHENTICATED, message);

export const forbidden = (message = 'You do not have permission to perform this action') =>
  new AppError(403, ErrorCode.FORBIDDEN, message);

export const notFound = (message = 'The requested resource was not found') =>
  new AppError(404, ErrorCode.NOT_FOUND, message);

export const conflict = (message: string) => new AppError(409, ErrorCode.CONFLICT, message);

export const unprocessable = (message: string, meta?: Record<string, unknown>) =>
  new AppError(422, ErrorCode.UNPROCESSABLE, message, { meta });

export const insufficientInventory = (message: string, meta?: Record<string, unknown>) =>
  new AppError(409, ErrorCode.INSUFFICIENT_INVENTORY, message, { meta });

export const paymentNotConfigured = () =>
  new AppError(
    503,
    ErrorCode.PAYMENT_NOT_CONFIGURED,
    'Online payments are not configured on this deployment yet. Add Razorpay keys to enable checkout.',
  );

/**
 * Wraps an async handler so rejected promises reach the error middleware and,
 * when used as middleware, the chain continues via `next()` on success. Route
 * handlers that already wrote a response are detected through `headersSent` so
 * they are not followed by the not-found middleware.
 */
export const asyncHandler =
  <T extends Request>(handler: (req: T, res: Response, next: NextFunction) => Promise<unknown>) =>
  (req: Request, res: Response, next: NextFunction): void => {
    Promise.resolve(handler(req as T, res, next)).then(
      () => {
        if (!res.headersSent) next();
      },
      (error: unknown) => next(error),
    );
  };

const isZodError = (error: unknown): error is ZodError => error instanceof ZodError;

const fromPrismaError = (error: Prisma.PrismaClientKnownRequestError): AppError | null => {
  switch (error.code) {
    case 'P2002': {
      const target = error.meta?.target;
      const fields = Array.isArray(target) ? target.join(', ') : String(target ?? 'value');
      return conflict(`That ${fields} is already in use.`);
    }
    case 'P2003':
      return conflict('This action references a record that no longer exists.');
    case 'P2025':
      return notFound();
    case 'P2014':
      return conflict('This change would break a required relationship.');
    default:
      return null;
  }
};

export interface ErrorPayload {
  success: false;
  error: {
    code: string;
    message: string;
    details?: { path: string; message: string }[];
    requestId?: string;
  };
}

/**
 * Centralised error handler. Normalises AppError, Zod and Prisma failures into
 * the single API error envelope and never leaks internals in production.
 */
export const errorHandler = (
  error: unknown,
  req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  const requestIdHeader = res.getHeader('x-request-id');
  const requestId = typeof requestIdHeader === 'string' ? requestIdHeader : undefined;

  const respond = (status: number, payload: ErrorPayload['error']): void => {
    if (status >= 500) {
      logger.error(`${req.method} ${req.originalUrl} -> ${status}`, {
        requestId,
        message: payload.message,
        stack: error instanceof Error ? error.stack : undefined,
      });
    } else {
      logger.warn(`${req.method} ${req.originalUrl} -> ${status}`, { requestId, code: payload.code });
    }
    res.status(status).json({ success: false, error: { ...payload, requestId } } satisfies ErrorPayload);
  };

  if (error instanceof AppError) {
    respond(error.status, { code: error.code, message: error.message, details: error.details, ...(error.meta ?? {}) });
    return;
  }

  if (isZodError(error)) {
    respond(400, {
      code: ErrorCode.VALIDATION_ERROR,
      message: 'Some of the submitted values are invalid.',
      details: error.issues.map((issue) => ({
        path: issue.path.join('.'),
        message: issue.message,
      })),
    });
    return;
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    const mapped = fromPrismaError(error);
    if (mapped) {
      respond(mapped.status, { code: mapped.code, message: mapped.message });
      return;
    }
  }

  if (error instanceof Prisma.PrismaClientValidationError) {
    respond(400, { code: ErrorCode.VALIDATION_ERROR, message: 'The submitted data is not valid.' });
    return;
  }

  if (error instanceof SyntaxError && 'body' in error) {
    respond(400, { code: ErrorCode.VALIDATION_ERROR, message: 'The request body is not valid JSON.' });
    return;
  }

  const status = typeof (error as { status?: number })?.status === 'number' ? (error as { status: number }).status : 500;
  const isPayloadTooLarge = (error as { type?: string })?.type === 'entity.too.large';

  if (isPayloadTooLarge) {
    respond(413, { code: ErrorCode.PAYLOAD_TOO_LARGE, message: 'The uploaded payload is too large.' });
    return;
  }

  respond(status === 500 ? 500 : status, {
    code: status === 500 ? ErrorCode.INTERNAL : ErrorCode.UNPROCESSABLE,
    message:
      status === 500
        ? 'Something went wrong on our side. Please try again in a moment.'
        : (error as Error).message,
  });
};

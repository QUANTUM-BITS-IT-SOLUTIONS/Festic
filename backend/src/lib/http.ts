import type { Response } from 'express';
import type { ApiSuccess } from '@festic/shared';

export const sendSuccess = <T>(res: Response, data: T, meta?: Record<string, unknown>): Response => {
  const body: ApiSuccess<T> = meta ? { success: true, data, meta } : { success: true, data };
  return res.status(200).json(body);
};

export const sendCreated = <T>(res: Response, data: T, meta?: Record<string, unknown>): Response => {
  const body: ApiSuccess<T> = meta ? { success: true, data, meta } : { success: true, data };
  return res.status(201).json(body);
};

export const sendNoContent = (res: Response): Response => res.status(204).send();

export const sendMessage = (res: Response, message: string, status = 200): Response =>
  res.status(status).json({ success: true, data: { message } });

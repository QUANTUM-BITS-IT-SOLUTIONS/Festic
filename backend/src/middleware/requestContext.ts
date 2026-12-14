import { randomUUID } from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { HEADERS } from '../config/constants.js';

/** Assigns a correlation id to every request and echoes it back to the client. */
export const requestContext = (req: Request, res: Response, next: NextFunction): void => {
  const incoming = req.get(HEADERS.requestId);
  const requestId = incoming && incoming.length <= 100 ? incoming : randomUUID();
  req.requestId = requestId;
  res.setHeader(HEADERS.requestId, requestId);
  res.setHeader('X-Powered-By', 'Festic');
  next();
};

import type { NextFunction, Request, RequestHandler, Response } from 'express';
import type { ZodTypeAny } from 'zod';
import { badRequest } from '../lib/errors.js';

export interface RequestSchemas {
  body?: ZodTypeAny;
  query?: ZodTypeAny;
  params?: ZodTypeAny;
}

/**
 * Parses and coerces request input with Zod and stores the result on
 * `req.validated`. Nothing reaches a handler unvalidated, and unknown keys are
 * stripped so clients can never inject fields a handler does not expect.
 */
export const validate =
  (schemas: RequestSchemas): RequestHandler =>
  (req: Request, _res: Response, next: NextFunction): void => {
    const validated: NonNullable<Request['validated']> = {};

    if (schemas.params) {
      const result = schemas.params.safeParse(req.params);
      if (!result.success) {
        next(
          badRequest(
            'The request path parameters are invalid.',
            result.error.issues.map((issue) => ({ path: issue.path.join('.'), message: issue.message })),
          ),
        );
        return;
      }
      validated.params = result.data;
    }

    if (schemas.query) {
      const result = schemas.query.safeParse(req.query);
      if (!result.success) {
        next(
          badRequest(
            'The query parameters are invalid.',
            result.error.issues.map((issue) => ({ path: issue.path.join('.'), message: issue.message })),
          ),
        );
        return;
      }
      validated.query = result.data;
    }

    if (schemas.body) {
      const result = schemas.body.safeParse(req.body);
      if (!result.success) {
        next(
          badRequest(
            'Some of the submitted values are invalid.',
            result.error.issues.map((issue) => ({ path: issue.path.join('.'), message: issue.message })),
          ),
        );
        return;
      }
      validated.body = result.data;
      req.body = result.data;
    }

    req.validated = { ...req.validated, ...validated };
    next();
  };

/** Typed accessor for data produced by `validate`. */
export const getValidated = <T>(req: Request, key: 'body' | 'query' | 'params'): T => {
  const value = req.validated?.[key];
  if (value === undefined) {
    throw new Error(`Request ${key} was not validated. Did you forget the validate() middleware?`);
  }
  return value as T;
};

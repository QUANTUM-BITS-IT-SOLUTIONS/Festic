import type { AuthContext } from './auth.js';

declare global {
  namespace Express {
    interface Request {
      /** Populated by the `authenticate` middleware for signed in requests. */
      auth?: AuthContext;
      /** Correlation id assigned by requestContext and echoed on every response. */
      requestId: string;
      /** Parsed and coerced request data produced by the `validate` middleware. */
      validated?: {
        body?: unknown;
        query?: unknown;
        params?: unknown;
      };
    }
  }
}

export {};

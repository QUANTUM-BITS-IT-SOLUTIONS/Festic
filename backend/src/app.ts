import path from 'node:path';
import cookieParser from 'cookie-parser';
import cors, { type CorsOptions } from 'cors';
import express, { type Express, type Request, type Response } from 'express';
import helmet from 'helmet';
import { HEADERS } from './config/constants.js';
import { env, repoRootPath } from './config/env.js';
import { ErrorCode, errorHandler } from './lib/errors.js';
import { logger } from './lib/logger.js';
import { csrfProtection } from './middleware/csrf.js';
import { apiLimiter } from './middleware/rateLimit.js';
import { requestContext } from './middleware/requestContext.js';
import { router } from './routes.js';

const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    if (!origin || env.corsOrigins.includes(origin)) {
      callback(null, true);
      return;
    }
    logger.warn(`Blocked cross-origin request from ${origin}`);
    callback(null, false);
  },
  credentials: true,
  exposedHeaders: [HEADERS.requestId],
  allowedHeaders: ['Content-Type', 'Authorization', HEADERS.csrf, HEADERS.requestId],
  methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
};

const notFoundHandler = (req: Request, res: Response): void => {
  res.status(404).json({
    success: false,
    error: {
      code: ErrorCode.NOT_FOUND,
      message: `No route matches ${req.method} ${req.originalUrl}`,
      requestId: req.requestId,
    },
  });
};

export const createApp = (): Express => {
  const app = express();

  app.disable('x-powered-by');
  // Behind a reverse proxy the client IP arrives in X-Forwarded-For, which the
  // rate limiters and audit log rely on.
  app.set('trust proxy', 1);

  app.use(requestContext);

  app.use(
    helmet({
      // This host returns JSON and user uploaded images, not HTML documents.
      contentSecurityPolicy: false,
      // Uploaded posters are embedded by the web app on a different origin.
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    }),
  );

  app.use(cors(corsOptions));
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));
  app.use(cookieParser());
  app.use(csrfProtection);

  if (env.STORAGE_DRIVER === 'local') {
    app.use(
      '/uploads',
      express.static(path.join(repoRootPath, 'backend', 'uploads'), {
        index: false,
        maxAge: '1h',
        fallthrough: true,
      }),
    );
  }

  app.get('/health', (_req, res) => {
    res.json({ success: true, data: { status: 'ok' } });
  });

  app.use('/api/v1', apiLimiter, router);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};

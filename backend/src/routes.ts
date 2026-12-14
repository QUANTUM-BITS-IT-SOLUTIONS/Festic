import { Router } from 'express';
import { sendSuccess } from './lib/http.js';
import { authRouter } from './modules/auth/auth.routes.js';

/** Versioned API surface. Feature routers are mounted here as they land. */
export const router = Router();

router.get('/health', (_req, res) => {
  sendSuccess(res, {
    status: 'ok',
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

router.use('/auth', authRouter);

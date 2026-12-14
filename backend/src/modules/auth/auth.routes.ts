import { Router } from 'express';
import {
  changePasswordSchema,
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
  updateProfileSchema,
} from '@festic/shared';
import { authenticate } from '../../middleware/auth.js';
import { authLimiter } from '../../middleware/rateLimit.js';
import { validate } from '../../middleware/validate.js';
import * as controller from './auth.controller.js';

export const authRouter = Router();

authRouter.post('/register', authLimiter, validate({ body: registerSchema }), controller.register);
authRouter.post('/login', authLimiter, validate({ body: loginSchema }), controller.login);

// No `authenticate` here: these endpoints own their credential source.
authRouter.post('/refresh', controller.refresh);
authRouter.post('/logout', controller.logout);

authRouter.post('/logout-all', authenticate, controller.logoutAll);
authRouter.get('/me', authenticate, controller.me);
authRouter.patch('/me', authenticate, validate({ body: updateProfileSchema }), controller.updateMe);
authRouter.post(
  '/change-password',
  authenticate,
  validate({ body: changePasswordSchema }),
  controller.changePasswordHandler,
);

authRouter.post(
  '/forgot-password',
  authLimiter,
  validate({ body: forgotPasswordSchema }),
  controller.forgotPassword,
);
authRouter.post(
  '/reset-password',
  authLimiter,
  validate({ body: resetPasswordSchema }),
  controller.resetPasswordHandler,
);

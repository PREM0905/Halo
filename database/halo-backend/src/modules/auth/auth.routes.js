// Auth Routes
import * as authController from './auth.controller.js';
import { authGuard } from '../../middleware/auth.middleware.js';
import { authLimit } from '../../middleware/rateLimit.js';

export default async function authRoutes(app) {
  // Public routes (with rate limiting)
  app.post('/auth/register', {
    preHandler: [authLimit],
    handler: authController.register,
  });

  app.post('/auth/login', {
    preHandler: [authLimit],
    handler: authController.login,
  });

  app.post('/auth/refresh', {
    preHandler: [authLimit],
    handler: authController.refresh,
  });

  // Protected routes
  app.post('/auth/logout', {
    preHandler: [authGuard],
    handler: authController.logout,
  });

  app.post('/auth/logout-all', {
    preHandler: [authGuard],
    handler: authController.logoutAll,
  });

  app.post('/auth/change-password', {
    preHandler: [authGuard, authLimit],
    handler: authController.changePassword,
  });

  app.get('/auth/me', {
    preHandler: [authGuard],
    handler: authController.me,
  });
}

// Users Routes
import * as usersController from './users.controller.js';
import { authGuard, optionalAuth } from '../../middleware/auth.middleware.js';
import { searchLimit, standardLimit } from '../../middleware/rateLimit.js';

export default async function usersRoutes(app) {
  // Get current user profile
  app.get('/users/me', {
    preHandler: [authGuard],
    handler: usersController.getMe,
  });

  // Update current user profile
  app.put('/users/me', {
    preHandler: [authGuard],
    handler: usersController.updateMe,
  });

  // Get notifications
  app.get('/users/me/notifications', {
    preHandler: [authGuard],
    handler: usersController.getNotifications,
  });

  // Mark notifications as read
  app.post('/users/me/notifications/read', {
    preHandler: [authGuard],
    handler: usersController.markNotificationsRead,
  });

  // Search users
  app.get('/users/search', {
    preHandler: [optionalAuth, searchLimit],
    handler: usersController.searchUsers,
  });

  // Get user by ID or username
  app.get('/users/:id', {
    preHandler: [optionalAuth],
    handler: usersController.getUser,
  });
}

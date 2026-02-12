// Followers Routes
import * as followersController from './followers.controller.js';
import { authGuard, optionalAuth } from '../../middleware/auth.middleware.js';
import { standardLimit } from '../../middleware/rateLimit.js';

export default async function followersRoutes(app) {
  // Follow a user
  app.post('/users/:id/follow', {
    preHandler: [authGuard, standardLimit],
    handler: followersController.followUser,
  });

  // Unfollow a user
  app.delete('/users/:id/follow', {
    preHandler: [authGuard],
    handler: followersController.unfollowUser,
  });

  // Get user's followers
  app.get('/users/:id/followers', {
    preHandler: [optionalAuth],
    handler: followersController.getFollowers,
  });

  // Get who user is following
  app.get('/users/:id/following', {
    preHandler: [optionalAuth],
    handler: followersController.getFollowing,
  });

  // Get suggested users to follow
  app.get('/users/me/suggested', {
    preHandler: [authGuard],
    handler: followersController.getSuggestedUsers,
  });
}

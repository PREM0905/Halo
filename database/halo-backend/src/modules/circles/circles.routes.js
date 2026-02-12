// Circles Routes
import * as circlesController from './circles.controller.js';
import { authGuard, optionalAuth } from '../../middleware/auth.middleware.js';
import { standardLimit } from '../../middleware/rateLimit.js';

export default async function circlesRoutes(app) {
  // Create a new circle
  app.post('/circles', {
    preHandler: [authGuard, standardLimit],
    handler: circlesController.createCircle,
  });

  // Get nearby circles
  app.get('/circles/nearby', {
    preHandler: [optionalAuth],
    handler: circlesController.getNearbyCircles,
  });

  // Get my circles
  app.get('/circles/my', {
    preHandler: [authGuard],
    handler: circlesController.getMyCircles,
  });

  // Get saved circles
  app.get('/circles/saved', {
    preHandler: [authGuard],
    handler: circlesController.getSavedCircles,
  });

  // Get circles by category
  app.get('/circles/category/:category', {
    preHandler: [optionalAuth],
    handler: circlesController.getCirclesByCategory,
  });

  // Get circle by ID
  app.get('/circles/:id', {
    preHandler: [optionalAuth],
    handler: circlesController.getCircle,
  });

  // Update circle
  app.put('/circles/:id', {
    preHandler: [authGuard],
    handler: circlesController.updateCircle,
  });

  // Delete circle
  app.delete('/circles/:id', {
    preHandler: [authGuard],
    handler: circlesController.deleteCircle,
  });

  // Join circle
  app.post('/circles/:id/join', {
    preHandler: [authGuard],
    handler: circlesController.joinCircle,
  });

  // Leave circle
  app.delete('/circles/:id/leave', {
    preHandler: [authGuard],
    handler: circlesController.leaveCircle,
  });

  // Save circle
  app.post('/circles/:id/save', {
    preHandler: [authGuard],
    handler: circlesController.saveCircle,
  });

  // Unsave circle
  app.delete('/circles/:id/save', {
    preHandler: [authGuard],
    handler: circlesController.unsaveCircle,
  });
}

// Messages Routes
import * as messagesController from './messages.controller.js';
import { authGuard } from '../../middleware/auth.middleware.js';
import { messageLimit } from '../../middleware/rateLimit.js';

export default async function messagesRoutes(app) {
  // Send message to circle
  app.post('/circles/:circleId/messages', {
    preHandler: [authGuard, messageLimit],
    handler: messagesController.sendMessage,
  });

  // Get circle messages
  app.get('/circles/:circleId/messages', {
    preHandler: [authGuard],
    handler: messagesController.getMessages,
  });

  // Get unread count for circle
  app.get('/circles/:circleId/unread', {
    preHandler: [authGuard],
    handler: messagesController.getUnreadCount,
  });

  // Add reaction to message
  app.post('/messages/:messageId/reactions', {
    preHandler: [authGuard],
    handler: messagesController.addReaction,
  });

  // Remove reaction from message
  app.delete('/messages/:messageId/reactions/:emoji', {
    preHandler: [authGuard],
    handler: messagesController.removeReaction,
  });

  // Edit message
  app.put('/messages/:messageId', {
    preHandler: [authGuard],
    handler: messagesController.editMessage,
  });

  // Delete message
  app.delete('/messages/:messageId', {
    preHandler: [authGuard],
    handler: messagesController.deleteMessage,
  });
}

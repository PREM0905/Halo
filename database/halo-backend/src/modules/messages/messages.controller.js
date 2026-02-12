// Messages Controller
import * as messagesService from './messages.service.js';
import { sendSuccess, sendError, ErrorCode, HttpStatus } from '../../utils/response.js';
import { isValidUUID, isValidMessageType, sanitizeString, validatePagination } from '../../utils/validators.js';

// POST /circles/:circleId/messages
export const sendMessage = async (request, reply) => {
  try {
    const { circleId } = request.params;
    const { content, messageType, visibility, metadata, replyToId } = request.body;

    if (!isValidUUID(circleId)) {
      return sendError(reply, 'Invalid circle ID', ErrorCode.BAD_REQUEST, HttpStatus.BAD_REQUEST);
    }

    if (!content || !content.trim()) {
      return sendError(reply, 'Message content is required', ErrorCode.VALIDATION_ERROR, HttpStatus.BAD_REQUEST);
    }

    if (messageType && !isValidMessageType(messageType)) {
      return sendError(reply, 'Invalid message type', ErrorCode.VALIDATION_ERROR, HttpStatus.BAD_REQUEST);
    }

    const message = await messagesService.sendMessage(circleId, request.userId, {
      content: sanitizeString(content),
      messageType,
      visibility,
      metadata,
      replyToId,
    });

    // TODO: Emit via Socket.IO
    // socketIO.to(`circle:${circleId}`).emit('new_message', message);

    return sendSuccess(reply, message, 'Message sent', HttpStatus.CREATED);

  } catch (error) {
    if (error.message.includes('not a member') || error.message.includes('not active')) {
      return sendError(reply, error.message, ErrorCode.FORBIDDEN, HttpStatus.FORBIDDEN);
    }
    console.error('Send message error:', error);
    return sendError(reply, 'Failed to send message', ErrorCode.INTERNAL_ERROR, HttpStatus.INTERNAL_ERROR);
  }
};

// GET /circles/:circleId/messages
export const getMessages = async (request, reply) => {
  try {
    const { circleId } = request.params;
    const { before } = request.query;
    const { limit, offset } = validatePagination(1, request.query.limit || 50);

    if (!isValidUUID(circleId)) {
      return sendError(reply, 'Invalid circle ID', ErrorCode.BAD_REQUEST, HttpStatus.BAD_REQUEST);
    }

    const messages = await messagesService.getCircleMessages(
      circleId,
      request.userId,
      limit,
      offset,
      before
    );

    // Update last seen
    await messagesService.updateLastSeen(circleId, request.userId);

    return sendSuccess(reply, messages, 'Messages retrieved');

  } catch (error) {
    if (error.message.includes('not a member')) {
      return sendError(reply, error.message, ErrorCode.FORBIDDEN, HttpStatus.FORBIDDEN);
    }
    console.error('Get messages error:', error);
    return sendError(reply, 'Failed to get messages', ErrorCode.INTERNAL_ERROR, HttpStatus.INTERNAL_ERROR);
  }
};

// POST /messages/:messageId/reactions
export const addReaction = async (request, reply) => {
  try {
    const { messageId } = request.params;
    const { emoji } = request.body;

    if (!isValidUUID(messageId)) {
      return sendError(reply, 'Invalid message ID', ErrorCode.BAD_REQUEST, HttpStatus.BAD_REQUEST);
    }

    if (!emoji || emoji.length > 10) {
      return sendError(reply, 'Valid emoji required', ErrorCode.VALIDATION_ERROR, HttpStatus.BAD_REQUEST);
    }

    const reactions = await messagesService.addReaction(messageId, request.userId, emoji);

    return sendSuccess(reply, reactions, 'Reaction added');

  } catch (error) {
    if (error.message.includes('already exists')) {
      return sendError(reply, error.message, ErrorCode.CONFLICT, HttpStatus.CONFLICT);
    }
    console.error('Add reaction error:', error);
    return sendError(reply, 'Failed to add reaction', ErrorCode.INTERNAL_ERROR, HttpStatus.INTERNAL_ERROR);
  }
};

// DELETE /messages/:messageId/reactions/:emoji
export const removeReaction = async (request, reply) => {
  try {
    const { messageId, emoji } = request.params;

    if (!isValidUUID(messageId)) {
      return sendError(reply, 'Invalid message ID', ErrorCode.BAD_REQUEST, HttpStatus.BAD_REQUEST);
    }

    const reactions = await messagesService.removeReaction(messageId, request.userId, emoji);

    return sendSuccess(reply, reactions, 'Reaction removed');

  } catch (error) {
    console.error('Remove reaction error:', error);
    return sendError(reply, 'Failed to remove reaction', ErrorCode.INTERNAL_ERROR, HttpStatus.INTERNAL_ERROR);
  }
};

// PUT /messages/:messageId
export const editMessage = async (request, reply) => {
  try {
    const { messageId } = request.params;
    const { content } = request.body;

    if (!isValidUUID(messageId)) {
      return sendError(reply, 'Invalid message ID', ErrorCode.BAD_REQUEST, HttpStatus.BAD_REQUEST);
    }

    if (!content || !content.trim()) {
      return sendError(reply, 'Message content is required', ErrorCode.VALIDATION_ERROR, HttpStatus.BAD_REQUEST);
    }

    const message = await messagesService.editMessage(messageId, request.userId, sanitizeString(content));

    return sendSuccess(reply, message, 'Message edited');

  } catch (error) {
    if (error.message.includes('not found')) {
      return sendError(reply, error.message, ErrorCode.NOT_FOUND, HttpStatus.NOT_FOUND);
    }
    if (error.message.includes('only edit')) {
      return sendError(reply, error.message, ErrorCode.FORBIDDEN, HttpStatus.FORBIDDEN);
    }
    console.error('Edit message error:', error);
    return sendError(reply, 'Failed to edit message', ErrorCode.INTERNAL_ERROR, HttpStatus.INTERNAL_ERROR);
  }
};

// DELETE /messages/:messageId
export const deleteMessage = async (request, reply) => {
  try {
    const { messageId } = request.params;

    if (!isValidUUID(messageId)) {
      return sendError(reply, 'Invalid message ID', ErrorCode.BAD_REQUEST, HttpStatus.BAD_REQUEST);
    }

    const result = await messagesService.deleteMessage(messageId, request.userId);

    return sendSuccess(reply, result, 'Message deleted');

  } catch (error) {
    if (error.message.includes('not found')) {
      return sendError(reply, error.message, ErrorCode.NOT_FOUND, HttpStatus.NOT_FOUND);
    }
    if (error.message.includes('cannot delete')) {
      return sendError(reply, error.message, ErrorCode.FORBIDDEN, HttpStatus.FORBIDDEN);
    }
    console.error('Delete message error:', error);
    return sendError(reply, 'Failed to delete message', ErrorCode.INTERNAL_ERROR, HttpStatus.INTERNAL_ERROR);
  }
};

// GET /circles/:circleId/unread
export const getUnreadCount = async (request, reply) => {
  try {
    const { circleId } = request.params;

    if (!isValidUUID(circleId)) {
      return sendError(reply, 'Invalid circle ID', ErrorCode.BAD_REQUEST, HttpStatus.BAD_REQUEST);
    }

    const count = await messagesService.getUnreadCount(circleId, request.userId);

    return sendSuccess(reply, { unreadCount: count }, 'Unread count');

  } catch (error) {
    console.error('Get unread count error:', error);
    return sendError(reply, 'Failed to get unread count', ErrorCode.INTERNAL_ERROR, HttpStatus.INTERNAL_ERROR);
  }
};

export default {
  sendMessage,
  getMessages,
  addReaction,
  removeReaction,
  editMessage,
  deleteMessage,
  getUnreadCount,
};

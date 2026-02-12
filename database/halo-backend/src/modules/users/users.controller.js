// Users Controller
import * as usersService from './users.service.js';
import { sendSuccess, sendError, sendPaginated, ErrorCode, HttpStatus } from '../../utils/response.js';
import { isValidUUID, isValidUsername, sanitizeObject, validatePagination } from '../../utils/validators.js';

// GET /users/:id
export const getUser = async (request, reply) => {
  try {
    const { id } = request.params;

    // Support both UUID and username
    let user;
    if (isValidUUID(id)) {
      user = await usersService.getUserWithStats(id, request.userId);
    } else if (isValidUsername(id)) {
      const foundUser = await usersService.getUserByUsername(id);
      if (foundUser) {
        user = await usersService.getUserWithStats(foundUser.id, request.userId);
      }
    } else {
      return sendError(
        reply,
        'Invalid user ID or username',
        ErrorCode.BAD_REQUEST,
        HttpStatus.BAD_REQUEST
      );
    }

    if (!user) {
      return sendError(
        reply,
        'User not found',
        ErrorCode.NOT_FOUND,
        HttpStatus.NOT_FOUND
      );
    }

    // Hide email and sensitive data for non-self requests
    if (request.userId !== user.id) {
      delete user.email;
      if (user.is_ghost_mode) {
        delete user.last_active_at;
      }
    }

    return sendSuccess(reply, user, 'User found');

  } catch (error) {
    console.error('Get user error:', error);
    return sendError(
      reply,
      'Failed to get user',
      ErrorCode.INTERNAL_ERROR,
      HttpStatus.INTERNAL_ERROR
    );
  }
};

// GET /users/me
export const getMe = async (request, reply) => {
  try {
    const user = await usersService.getUserWithStats(request.userId, request.userId);

    if (!user) {
      return sendError(
        reply,
        'User not found',
        ErrorCode.NOT_FOUND,
        HttpStatus.NOT_FOUND
      );
    }

    return sendSuccess(reply, user, 'User profile');

  } catch (error) {
    console.error('Get me error:', error);
    return sendError(
      reply,
      'Failed to get profile',
      ErrorCode.INTERNAL_ERROR,
      HttpStatus.INTERNAL_ERROR
    );
  }
};

// PUT /users/me
export const updateMe = async (request, reply) => {
  try {
    const updates = sanitizeObject(request.body);

    // Validate username if being updated
    if (updates.username && !isValidUsername(updates.username)) {
      return sendError(
        reply,
        'Invalid username format',
        ErrorCode.VALIDATION_ERROR,
        HttpStatus.BAD_REQUEST
      );
    }

    const user = await usersService.updateUser(request.userId, updates);

    return sendSuccess(reply, user, 'Profile updated');

  } catch (error) {
    if (error.message.includes('duplicate') || error.code === '23505') {
      return sendError(
        reply,
        'Username already taken',
        ErrorCode.CONFLICT,
        HttpStatus.CONFLICT
      );
    }
    console.error('Update user error:', error);
    return sendError(
      reply,
      'Failed to update profile',
      ErrorCode.INTERNAL_ERROR,
      HttpStatus.INTERNAL_ERROR
    );
  }
};

// GET /users/search
export const searchUsers = async (request, reply) => {
  try {
    const { q } = request.query;
    const { page, limit, offset } = validatePagination(request.query.page, request.query.limit);

    if (!q || q.length < 2) {
      return sendError(
        reply,
        'Search query must be at least 2 characters',
        ErrorCode.VALIDATION_ERROR,
        HttpStatus.BAD_REQUEST
      );
    }

    const { users, total } = await usersService.searchUsers(q, limit, offset);

    return sendPaginated(reply, users, page, limit, total);

  } catch (error) {
    console.error('Search users error:', error);
    return sendError(
      reply,
      'Search failed',
      ErrorCode.INTERNAL_ERROR,
      HttpStatus.INTERNAL_ERROR
    );
  }
};

// GET /users/me/notifications
export const getNotifications = async (request, reply) => {
  try {
    const { page, limit, offset } = validatePagination(request.query.page, request.query.limit);

    const notifications = await usersService.getUserNotifications(request.userId, limit, offset);
    const unreadCount = await usersService.getUnreadNotificationCount(request.userId);

    return sendSuccess(reply, {
      notifications,
      unreadCount,
    }, 'Notifications retrieved');

  } catch (error) {
    console.error('Get notifications error:', error);
    return sendError(
      reply,
      'Failed to get notifications',
      ErrorCode.INTERNAL_ERROR,
      HttpStatus.INTERNAL_ERROR
    );
  }
};

// POST /users/me/notifications/read
export const markNotificationsRead = async (request, reply) => {
  try {
    const { notificationIds } = request.body;

    await usersService.markNotificationsRead(request.userId, notificationIds);

    return sendSuccess(reply, null, 'Notifications marked as read');

  } catch (error) {
    console.error('Mark read error:', error);
    return sendError(
      reply,
      'Failed to mark notifications',
      ErrorCode.INTERNAL_ERROR,
      HttpStatus.INTERNAL_ERROR
    );
  }
};

export default {
  getUser,
  getMe,
  updateMe,
  searchUsers,
  getNotifications,
  markNotificationsRead,
};

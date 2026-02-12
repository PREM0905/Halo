// Followers Controller
import * as followersService from './followers.service.js';
import { sendSuccess, sendError, sendPaginated, ErrorCode, HttpStatus } from '../../utils/response.js';
import { isValidUUID, validatePagination } from '../../utils/validators.js';

// POST /users/:id/follow
export const followUser = async (request, reply) => {
  try {
    const { id } = request.params;

    if (!isValidUUID(id)) {
      return sendError(reply, 'Invalid user ID', ErrorCode.BAD_REQUEST, HttpStatus.BAD_REQUEST);
    }

    const result = await followersService.followUser(request.userId, id);

    return sendSuccess(reply, result, 'Successfully followed user', HttpStatus.CREATED);

  } catch (error) {
    if (error.message === 'Cannot follow yourself') {
      return sendError(reply, error.message, ErrorCode.BAD_REQUEST, HttpStatus.BAD_REQUEST);
    }
    if (error.message === 'User not found') {
      return sendError(reply, error.message, ErrorCode.NOT_FOUND, HttpStatus.NOT_FOUND);
    }
    if (error.message === 'Already following this user') {
      return sendError(reply, error.message, ErrorCode.CONFLICT, HttpStatus.CONFLICT);
    }
    console.error('Follow error:', error);
    return sendError(reply, 'Failed to follow user', ErrorCode.INTERNAL_ERROR, HttpStatus.INTERNAL_ERROR);
  }
};

// DELETE /users/:id/follow
export const unfollowUser = async (request, reply) => {
  try {
    const { id } = request.params;

    if (!isValidUUID(id)) {
      return sendError(reply, 'Invalid user ID', ErrorCode.BAD_REQUEST, HttpStatus.BAD_REQUEST);
    }

    const result = await followersService.unfollowUser(request.userId, id);

    return sendSuccess(reply, result, 'Successfully unfollowed user');

  } catch (error) {
    if (error.message === 'Not following this user') {
      return sendError(reply, error.message, ErrorCode.NOT_FOUND, HttpStatus.NOT_FOUND);
    }
    console.error('Unfollow error:', error);
    return sendError(reply, 'Failed to unfollow user', ErrorCode.INTERNAL_ERROR, HttpStatus.INTERNAL_ERROR);
  }
};

// GET /users/:id/followers
export const getFollowers = async (request, reply) => {
  try {
    const { id } = request.params;
    const { page, limit, offset } = validatePagination(request.query.page, request.query.limit);

    if (!isValidUUID(id)) {
      return sendError(reply, 'Invalid user ID', ErrorCode.BAD_REQUEST, HttpStatus.BAD_REQUEST);
    }

    const { followers, total } = await followersService.getFollowers(id, limit, offset);

    // Check if current user is following each follower
    if (request.userId) {
      for (const follower of followers) {
        follower.isFollowing = await followersService.isFollowing(request.userId, follower.id);
      }
    }

    return sendPaginated(reply, followers, page, limit, total);

  } catch (error) {
    console.error('Get followers error:', error);
    return sendError(reply, 'Failed to get followers', ErrorCode.INTERNAL_ERROR, HttpStatus.INTERNAL_ERROR);
  }
};

// GET /users/:id/following
export const getFollowing = async (request, reply) => {
  try {
    const { id } = request.params;
    const { page, limit, offset } = validatePagination(request.query.page, request.query.limit);

    if (!isValidUUID(id)) {
      return sendError(reply, 'Invalid user ID', ErrorCode.BAD_REQUEST, HttpStatus.BAD_REQUEST);
    }

    const { following, total } = await followersService.getFollowing(id, limit, offset);

    // Check if current user is following each user
    if (request.userId) {
      for (const user of following) {
        user.isFollowing = await followersService.isFollowing(request.userId, user.id);
      }
    }

    return sendPaginated(reply, following, page, limit, total);

  } catch (error) {
    console.error('Get following error:', error);
    return sendError(reply, 'Failed to get following', ErrorCode.INTERNAL_ERROR, HttpStatus.INTERNAL_ERROR);
  }
};

// GET /users/me/suggested
export const getSuggestedUsers = async (request, reply) => {
  try {
    const limit = Math.min(parseInt(request.query.limit) || 10, 50);

    const suggested = await followersService.getSuggestedUsers(request.userId, limit);

    return sendSuccess(reply, suggested, 'Suggested users');

  } catch (error) {
    console.error('Get suggested error:', error);
    return sendError(reply, 'Failed to get suggestions', ErrorCode.INTERNAL_ERROR, HttpStatus.INTERNAL_ERROR);
  }
};

export default {
  followUser,
  unfollowUser,
  getFollowers,
  getFollowing,
  getSuggestedUsers,
};

// Authentication Middleware
import { verifyAccessToken, extractToken } from '../utils/jwt.js';
import { sendError, ErrorCode, HttpStatus } from '../utils/response.js';
import { getOne } from '../config/db.js';

// Auth guard - requires valid JWT
export const authGuard = async (request, reply) => {
  try {
    const authHeader = request.headers.authorization;
    const token = extractToken(authHeader);

    if (!token) {
      return sendError(
        reply,
        'No token provided',
        ErrorCode.UNAUTHORIZED,
        HttpStatus.UNAUTHORIZED
      );
    }

    const decoded = verifyAccessToken(token);

    if (!decoded) {
      return sendError(
        reply,
        'Invalid or expired token',
        ErrorCode.UNAUTHORIZED,
        HttpStatus.UNAUTHORIZED
      );
    }

    // Attach user to request
    request.user = decoded;
    request.userId = decoded.id;

  } catch (error) {
    return sendError(
      reply,
      'Authentication failed',
      ErrorCode.UNAUTHORIZED,
      HttpStatus.UNAUTHORIZED
    );
  }
};

// Optional auth - attaches user if token is valid, but doesn't require it
export const optionalAuth = async (request, reply) => {
  try {
    const authHeader = request.headers.authorization;
    const token = extractToken(authHeader);

    if (token) {
      const decoded = verifyAccessToken(token);
      if (decoded) {
        request.user = decoded;
        request.userId = decoded.id;
      }
    }
  } catch (error) {
    // Silent fail - user just won't be attached
  }
};

// Verify user exists in database
export const verifyUserExists = async (request, reply) => {
  try {
    if (!request.userId) {
      return sendError(
        reply,
        'User not authenticated',
        ErrorCode.UNAUTHORIZED,
        HttpStatus.UNAUTHORIZED
      );
    }

    const user = await getOne(
      'SELECT id, username, email, is_verified FROM users WHERE id = $1',
      [request.userId]
    );

    if (!user) {
      return sendError(
        reply,
        'User not found',
        ErrorCode.NOT_FOUND,
        HttpStatus.NOT_FOUND
      );
    }

    request.dbUser = user;

  } catch (error) {
    return sendError(
      reply,
      'Failed to verify user',
      ErrorCode.INTERNAL_ERROR,
      HttpStatus.INTERNAL_ERROR
    );
  }
};

// Check if user is circle member
export const isCircleMember = async (request, reply) => {
  try {
    const circleId = request.params.circleId || request.params.id;
    
    if (!circleId) {
      return sendError(
        reply,
        'Circle ID required',
        ErrorCode.BAD_REQUEST,
        HttpStatus.BAD_REQUEST
      );
    }

    const membership = await getOne(
      'SELECT role FROM circle_members WHERE circle_id = $1 AND user_id = $2',
      [circleId, request.userId]
    );

    if (!membership) {
      return sendError(
        reply,
        'You are not a member of this circle',
        ErrorCode.FORBIDDEN,
        HttpStatus.FORBIDDEN
      );
    }

    request.circleMembership = membership;

  } catch (error) {
    return sendError(
      reply,
      'Failed to verify membership',
      ErrorCode.INTERNAL_ERROR,
      HttpStatus.INTERNAL_ERROR
    );
  }
};

// Check if user is circle admin/creator
export const isCircleAdmin = async (request, reply) => {
  try {
    const circleId = request.params.circleId || request.params.id;
    
    const membership = await getOne(
      'SELECT role FROM circle_members WHERE circle_id = $1 AND user_id = $2',
      [circleId, request.userId]
    );

    if (!membership || !['creator', 'admin'].includes(membership.role)) {
      return sendError(
        reply,
        'Admin access required',
        ErrorCode.FORBIDDEN,
        HttpStatus.FORBIDDEN
      );
    }

    request.circleMembership = membership;

  } catch (error) {
    return sendError(
      reply,
      'Failed to verify admin status',
      ErrorCode.INTERNAL_ERROR,
      HttpStatus.INTERNAL_ERROR
    );
  }
};

export default {
  authGuard,
  optionalAuth,
  verifyUserExists,
  isCircleMember,
  isCircleAdmin,
};

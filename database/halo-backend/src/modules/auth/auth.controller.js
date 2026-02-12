// Auth Controller - Request Handlers
import * as authService from './auth.service.js';
import { sendSuccess, sendError, ErrorCode, HttpStatus } from '../../utils/response.js';
import { isValidEmail, isValidUsername, sanitizeString } from '../../utils/validators.js';
import { validatePasswordStrength } from '../../utils/password.js';

// POST /auth/register
export const register = async (request, reply) => {
  try {
    const { username, email, password } = request.body;

    // Validate input
    if (!username || !email || !password) {
      return sendError(
        reply,
        'Username, email, and password are required',
        ErrorCode.VALIDATION_ERROR,
        HttpStatus.BAD_REQUEST
      );
    }

    const cleanUsername = sanitizeString(username).toLowerCase();
    const cleanEmail = sanitizeString(email).toLowerCase();

    if (!isValidUsername(cleanUsername)) {
      return sendError(
        reply,
        'Username must be 3-30 characters, alphanumeric and underscores only',
        ErrorCode.VALIDATION_ERROR,
        HttpStatus.BAD_REQUEST
      );
    }

    if (!isValidEmail(cleanEmail)) {
      return sendError(
        reply,
        'Invalid email format',
        ErrorCode.VALIDATION_ERROR,
        HttpStatus.BAD_REQUEST
      );
    }

    const passwordCheck = validatePasswordStrength(password);
    if (!passwordCheck.isValid) {
      return sendError(
        reply,
        'Password too weak',
        ErrorCode.VALIDATION_ERROR,
        HttpStatus.BAD_REQUEST,
        passwordCheck.errors
      );
    }

    const result = await authService.registerUser({
      username: cleanUsername,
      email: cleanEmail,
      password,
    });

    return sendSuccess(reply, result, 'Registration successful', HttpStatus.CREATED);

  } catch (error) {
    if (error.message.includes('already exists')) {
      return sendError(
        reply,
        error.message,
        ErrorCode.CONFLICT,
        HttpStatus.CONFLICT
      );
    }
    console.error('Register error:', error);
    return sendError(
      reply,
      'Registration failed',
      ErrorCode.INTERNAL_ERROR,
      HttpStatus.INTERNAL_ERROR
    );
  }
};

// POST /auth/login
export const login = async (request, reply) => {
  try {
    const { email, password } = request.body;

    if (!email || !password) {
      return sendError(
        reply,
        'Email and password are required',
        ErrorCode.VALIDATION_ERROR,
        HttpStatus.BAD_REQUEST
      );
    }

    const cleanEmail = sanitizeString(email).toLowerCase();

    const result = await authService.loginUser({
      email: cleanEmail,
      password,
    });

    return sendSuccess(reply, result, 'Login successful');

  } catch (error) {
    if (error.message.includes('Invalid')) {
      return sendError(
        reply,
        error.message,
        ErrorCode.UNAUTHORIZED,
        HttpStatus.UNAUTHORIZED
      );
    }
    console.error('Login error:', error);
    return sendError(
      reply,
      'Login failed',
      ErrorCode.INTERNAL_ERROR,
      HttpStatus.INTERNAL_ERROR
    );
  }
};

// POST /auth/refresh
export const refresh = async (request, reply) => {
  try {
    const { refreshToken } = request.body;

    if (!refreshToken) {
      return sendError(
        reply,
        'Refresh token required',
        ErrorCode.VALIDATION_ERROR,
        HttpStatus.BAD_REQUEST
      );
    }

    const result = await authService.refreshTokens(refreshToken);

    return sendSuccess(reply, result, 'Tokens refreshed');

  } catch (error) {
    return sendError(
      reply,
      error.message || 'Token refresh failed',
      ErrorCode.UNAUTHORIZED,
      HttpStatus.UNAUTHORIZED
    );
  }
};

// POST /auth/logout
export const logout = async (request, reply) => {
  try {
    const { refreshToken } = request.body;

    if (refreshToken) {
      await authService.logoutUser(request.userId, refreshToken);
    }

    return sendSuccess(reply, null, 'Logged out successfully');

  } catch (error) {
    console.error('Logout error:', error);
    return sendError(
      reply,
      'Logout failed',
      ErrorCode.INTERNAL_ERROR,
      HttpStatus.INTERNAL_ERROR
    );
  }
};

// POST /auth/logout-all
export const logoutAll = async (request, reply) => {
  try {
    await authService.logoutAllDevices(request.userId);

    return sendSuccess(reply, null, 'Logged out from all devices');

  } catch (error) {
    console.error('Logout all error:', error);
    return sendError(
      reply,
      'Logout failed',
      ErrorCode.INTERNAL_ERROR,
      HttpStatus.INTERNAL_ERROR
    );
  }
};

// POST /auth/change-password
export const changePassword = async (request, reply) => {
  try {
    const { currentPassword, newPassword } = request.body;

    if (!currentPassword || !newPassword) {
      return sendError(
        reply,
        'Current and new password required',
        ErrorCode.VALIDATION_ERROR,
        HttpStatus.BAD_REQUEST
      );
    }

    const passwordCheck = validatePasswordStrength(newPassword);
    if (!passwordCheck.isValid) {
      return sendError(
        reply,
        'New password too weak',
        ErrorCode.VALIDATION_ERROR,
        HttpStatus.BAD_REQUEST,
        passwordCheck.errors
      );
    }

    await authService.changePassword(request.userId, currentPassword, newPassword);

    return sendSuccess(reply, null, 'Password changed successfully');

  } catch (error) {
    if (error.message.includes('incorrect')) {
      return sendError(
        reply,
        error.message,
        ErrorCode.UNAUTHORIZED,
        HttpStatus.UNAUTHORIZED
      );
    }
    console.error('Change password error:', error);
    return sendError(
      reply,
      'Failed to change password',
      ErrorCode.INTERNAL_ERROR,
      HttpStatus.INTERNAL_ERROR
    );
  }
};

// GET /auth/me
export const me = async (request, reply) => {
  try {
    return sendSuccess(reply, { user: request.user }, 'User info');
  } catch (error) {
    return sendError(
      reply,
      'Failed to get user info',
      ErrorCode.INTERNAL_ERROR,
      HttpStatus.INTERNAL_ERROR
    );
  }
};

export default {
  register,
  login,
  refresh,
  logout,
  logoutAll,
  changePassword,
  me,
};

// Input Validation Utilities

// Email validation
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Username validation (alphanumeric, underscore, 3-30 chars)
export const isValidUsername = (username) => {
  const usernameRegex = /^[a-zA-Z0-9_]{3,30}$/;
  return usernameRegex.test(username);
};

// UUID validation
export const isValidUUID = (uuid) => {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
};

// Latitude validation
export const isValidLatitude = (lat) => {
  const num = parseFloat(lat);
  return !isNaN(num) && num >= -90 && num <= 90;
};

// Longitude validation
export const isValidLongitude = (lng) => {
  const num = parseFloat(lng);
  return !isNaN(num) && num >= -180 && num <= 180;
};

// Sanitize string (remove dangerous characters)
export const sanitizeString = (str) => {
  if (typeof str !== 'string') return '';
  return str.trim().replace(/[<>]/g, '');
};

// Sanitize object
export const sanitizeObject = (obj) => {
  const sanitized = {};
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === 'string') {
      sanitized[key] = sanitizeString(value);
    } else {
      sanitized[key] = value;
    }
  }
  return sanitized;
};

// Validate pagination params
export const validatePagination = (page, limit) => {
  const validPage = Math.max(1, parseInt(page) || 1);
  const validLimit = Math.min(100, Math.max(1, parseInt(limit) || 20));
  return { page: validPage, limit: validLimit, offset: (validPage - 1) * validLimit };
};

// Validate circle category
export const CircleCategory = ['Study', 'Event', 'Chill', 'Food', 'Sports', 'Gaming', 'Music', 'Other'];

export const isValidCategory = (category) => {
  return CircleCategory.includes(category);
};

// Validate message type
export const MessageType = ['text', 'image', 'video', 'audio', 'vibe_card', 'poll', 'location', 'link'];

export const isValidMessageType = (type) => {
  return MessageType.includes(type);
};

// Validate notification type
export const NotificationType = ['circle_invite', 'new_message', 'new_follower', 'badge_earned', 'circle_expiring', 'mention', 'reaction'];

export const isValidNotificationType = (type) => {
  return NotificationType.includes(type);
};

export default {
  isValidEmail,
  isValidUsername,
  isValidUUID,
  isValidLatitude,
  isValidLongitude,
  sanitizeString,
  sanitizeObject,
  validatePagination,
  CircleCategory,
  isValidCategory,
  MessageType,
  isValidMessageType,
  NotificationType,
  isValidNotificationType,
};

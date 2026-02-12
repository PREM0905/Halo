// Circles Controller
import * as circlesService from './circles.service.js';
import { sendSuccess, sendError, sendPaginated, ErrorCode, HttpStatus } from '../../utils/response.js';
import { isValidUUID, isValidLatitude, isValidLongitude, isValidCategory, validatePagination, sanitizeObject } from '../../utils/validators.js';

// POST /circles
export const createCircle = async (request, reply) => {
  try {
    const data = sanitizeObject(request.body);

    // Validate required fields
    if (!data.name || !data.latitude || !data.longitude) {
      return sendError(reply, 'Name, latitude, and longitude are required', ErrorCode.VALIDATION_ERROR, HttpStatus.BAD_REQUEST);
    }

    if (!isValidLatitude(data.latitude) || !isValidLongitude(data.longitude)) {
      return sendError(reply, 'Invalid coordinates', ErrorCode.VALIDATION_ERROR, HttpStatus.BAD_REQUEST);
    }

    if (data.category && !isValidCategory(data.category)) {
      return sendError(reply, 'Invalid category', ErrorCode.VALIDATION_ERROR, HttpStatus.BAD_REQUEST);
    }

    const circle = await circlesService.createCircle(request.userId, data);

    return sendSuccess(reply, circle, 'Circle created successfully', HttpStatus.CREATED);

  } catch (error) {
    console.error('Create circle error:', error);
    return sendError(reply, 'Failed to create circle', ErrorCode.INTERNAL_ERROR, HttpStatus.INTERNAL_ERROR);
  }
};

// GET /circles/:id
export const getCircle = async (request, reply) => {
  try {
    const { id } = request.params;

    if (!isValidUUID(id)) {
      return sendError(reply, 'Invalid circle ID', ErrorCode.BAD_REQUEST, HttpStatus.BAD_REQUEST);
    }

    const circle = await circlesService.getCircleWithMembers(id);

    if (!circle) {
      return sendError(reply, 'Circle not found', ErrorCode.NOT_FOUND, HttpStatus.NOT_FOUND);
    }

    // Check if user is a member
    if (request.userId) {
      circle.isMember = circle.members.some(m => m.id === request.userId);
    }

    return sendSuccess(reply, circle, 'Circle found');

  } catch (error) {
    console.error('Get circle error:', error);
    return sendError(reply, 'Failed to get circle', ErrorCode.INTERNAL_ERROR, HttpStatus.INTERNAL_ERROR);
  }
};

// GET /circles/nearby
export const getNearbyCircles = async (request, reply) => {
  try {
    const { lat, lng, radius = 5 } = request.query;
    const { page, limit, offset } = validatePagination(request.query.page, request.query.limit);

    if (!lat || !lng) {
      return sendError(reply, 'Latitude and longitude required', ErrorCode.VALIDATION_ERROR, HttpStatus.BAD_REQUEST);
    }

    if (!isValidLatitude(lat) || !isValidLongitude(lng)) {
      return sendError(reply, 'Invalid coordinates', ErrorCode.VALIDATION_ERROR, HttpStatus.BAD_REQUEST);
    }

    const circles = await circlesService.findNearbyCircles(
      parseFloat(lat),
      parseFloat(lng),
      parseFloat(radius),
      limit,
      offset
    );

    return sendSuccess(reply, circles, 'Nearby circles');

  } catch (error) {
    console.error('Get nearby circles error:', error);
    return sendError(reply, 'Failed to get nearby circles', ErrorCode.INTERNAL_ERROR, HttpStatus.INTERNAL_ERROR);
  }
};

// GET /circles/category/:category
export const getCirclesByCategory = async (request, reply) => {
  try {
    const { category } = request.params;
    const { page, limit, offset } = validatePagination(request.query.page, request.query.limit);

    if (!isValidCategory(category)) {
      return sendError(reply, 'Invalid category', ErrorCode.VALIDATION_ERROR, HttpStatus.BAD_REQUEST);
    }

    const circles = await circlesService.getCirclesByCategory(category, limit, offset);

    return sendSuccess(reply, circles, `Circles in ${category}`);

  } catch (error) {
    console.error('Get circles by category error:', error);
    return sendError(reply, 'Failed to get circles', ErrorCode.INTERNAL_ERROR, HttpStatus.INTERNAL_ERROR);
  }
};

// GET /circles/my
export const getMyCircles = async (request, reply) => {
  try {
    const { page, limit, offset } = validatePagination(request.query.page, request.query.limit);

    const circles = await circlesService.getUserCircles(request.userId, limit, offset);

    return sendSuccess(reply, circles, 'Your circles');

  } catch (error) {
    console.error('Get my circles error:', error);
    return sendError(reply, 'Failed to get circles', ErrorCode.INTERNAL_ERROR, HttpStatus.INTERNAL_ERROR);
  }
};

// POST /circles/:id/join
export const joinCircle = async (request, reply) => {
  try {
    const { id } = request.params;

    if (!isValidUUID(id)) {
      return sendError(reply, 'Invalid circle ID', ErrorCode.BAD_REQUEST, HttpStatus.BAD_REQUEST);
    }

    const result = await circlesService.joinCircle(id, request.userId);

    return sendSuccess(reply, result, 'Joined circle successfully');

  } catch (error) {
    if (error.message === 'Circle not found') {
      return sendError(reply, error.message, ErrorCode.NOT_FOUND, HttpStatus.NOT_FOUND);
    }
    if (error.message.includes('expired') || error.message.includes('full') || error.message.includes('Already')) {
      return sendError(reply, error.message, ErrorCode.BAD_REQUEST, HttpStatus.BAD_REQUEST);
    }
    console.error('Join circle error:', error);
    return sendError(reply, 'Failed to join circle', ErrorCode.INTERNAL_ERROR, HttpStatus.INTERNAL_ERROR);
  }
};

// DELETE /circles/:id/leave
export const leaveCircle = async (request, reply) => {
  try {
    const { id } = request.params;

    if (!isValidUUID(id)) {
      return sendError(reply, 'Invalid circle ID', ErrorCode.BAD_REQUEST, HttpStatus.BAD_REQUEST);
    }

    const result = await circlesService.leaveCircle(id, request.userId);

    return sendSuccess(reply, result, 'Left circle successfully');

  } catch (error) {
    if (error.message.includes('Not a member') || error.message.includes('Creator cannot')) {
      return sendError(reply, error.message, ErrorCode.BAD_REQUEST, HttpStatus.BAD_REQUEST);
    }
    console.error('Leave circle error:', error);
    return sendError(reply, 'Failed to leave circle', ErrorCode.INTERNAL_ERROR, HttpStatus.INTERNAL_ERROR);
  }
};

// PUT /circles/:id
export const updateCircle = async (request, reply) => {
  try {
    const { id } = request.params;
    const updates = sanitizeObject(request.body);

    if (!isValidUUID(id)) {
      return sendError(reply, 'Invalid circle ID', ErrorCode.BAD_REQUEST, HttpStatus.BAD_REQUEST);
    }

    const circle = await circlesService.updateCircle(id, request.userId, updates);

    return sendSuccess(reply, circle, 'Circle updated');

  } catch (error) {
    if (error.message.includes('not found')) {
      return sendError(reply, error.message, ErrorCode.NOT_FOUND, HttpStatus.NOT_FOUND);
    }
    if (error.message.includes('Only creator')) {
      return sendError(reply, error.message, ErrorCode.FORBIDDEN, HttpStatus.FORBIDDEN);
    }
    console.error('Update circle error:', error);
    return sendError(reply, 'Failed to update circle', ErrorCode.INTERNAL_ERROR, HttpStatus.INTERNAL_ERROR);
  }
};

// DELETE /circles/:id
export const deleteCircle = async (request, reply) => {
  try {
    const { id } = request.params;

    if (!isValidUUID(id)) {
      return sendError(reply, 'Invalid circle ID', ErrorCode.BAD_REQUEST, HttpStatus.BAD_REQUEST);
    }

    const result = await circlesService.deleteCircle(id, request.userId);

    return sendSuccess(reply, result, 'Circle deleted');

  } catch (error) {
    if (error.message.includes('not found')) {
      return sendError(reply, error.message, ErrorCode.NOT_FOUND, HttpStatus.NOT_FOUND);
    }
    if (error.message.includes('Only creator')) {
      return sendError(reply, error.message, ErrorCode.FORBIDDEN, HttpStatus.FORBIDDEN);
    }
    console.error('Delete circle error:', error);
    return sendError(reply, 'Failed to delete circle', ErrorCode.INTERNAL_ERROR, HttpStatus.INTERNAL_ERROR);
  }
};

// POST /circles/:id/save
export const saveCircle = async (request, reply) => {
  try {
    const { id } = request.params;

    if (!isValidUUID(id)) {
      return sendError(reply, 'Invalid circle ID', ErrorCode.BAD_REQUEST, HttpStatus.BAD_REQUEST);
    }

    const result = await circlesService.saveCircle(id, request.userId);

    return sendSuccess(reply, result, 'Circle saved');

  } catch (error) {
    if (error.message.includes('already saved')) {
      return sendError(reply, error.message, ErrorCode.CONFLICT, HttpStatus.CONFLICT);
    }
    console.error('Save circle error:', error);
    return sendError(reply, 'Failed to save circle', ErrorCode.INTERNAL_ERROR, HttpStatus.INTERNAL_ERROR);
  }
};

// DELETE /circles/:id/save
export const unsaveCircle = async (request, reply) => {
  try {
    const { id } = request.params;

    if (!isValidUUID(id)) {
      return sendError(reply, 'Invalid circle ID', ErrorCode.BAD_REQUEST, HttpStatus.BAD_REQUEST);
    }

    const result = await circlesService.unsaveCircle(id, request.userId);

    return sendSuccess(reply, result, 'Circle unsaved');

  } catch (error) {
    console.error('Unsave circle error:', error);
    return sendError(reply, 'Failed to unsave circle', ErrorCode.INTERNAL_ERROR, HttpStatus.INTERNAL_ERROR);
  }
};

// GET /circles/saved
export const getSavedCircles = async (request, reply) => {
  try {
    const { page, limit, offset } = validatePagination(request.query.page, request.query.limit);

    const circles = await circlesService.getSavedCircles(request.userId, limit, offset);

    return sendSuccess(reply, circles, 'Saved circles');

  } catch (error) {
    console.error('Get saved circles error:', error);
    return sendError(reply, 'Failed to get saved circles', ErrorCode.INTERNAL_ERROR, HttpStatus.INTERNAL_ERROR);
  }
};

export default {
  createCircle,
  getCircle,
  getNearbyCircles,
  getCirclesByCategory,
  getMyCircles,
  joinCircle,
  leaveCircle,
  updateCircle,
  deleteCircle,
  saveCircle,
  unsaveCircle,
  getSavedCircles,
};

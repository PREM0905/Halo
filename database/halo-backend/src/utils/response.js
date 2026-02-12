// API Response Utilities

// Success response
export const success = (data, message = 'Success') => {
  return {
    success: true,
    message,
    data,
  };
};

// Error response
export const error = (message, code = 'ERROR', details = null) => {
  return {
    success: false,
    error: {
      code,
      message,
      details,
    },
  };
};

// Paginated response
export const paginated = (data, page, limit, total) => {
  const totalPages = Math.ceil(total / limit);
  
  return {
    success: true,
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    },
  };
};

// Common error codes
export const ErrorCode = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  CONFLICT: 'CONFLICT',
  RATE_LIMITED: 'RATE_LIMITED',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  BAD_REQUEST: 'BAD_REQUEST',
};

// HTTP status codes
export const HttpStatus = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_ERROR: 500,
};

// Send success response
export const sendSuccess = (reply, data, message, statusCode = 200) => {
  return reply.code(statusCode).send(success(data, message));
};

// Send error response
export const sendError = (reply, message, code, statusCode, details = null) => {
  return reply.code(statusCode).send(error(message, code, details));
};

// Send paginated response
export const sendPaginated = (reply, data, page, limit, total) => {
  return reply.code(200).send(paginated(data, page, limit, total));
};

export default {
  success,
  error,
  paginated,
  ErrorCode,
  HttpStatus,
  sendSuccess,
  sendError,
  sendPaginated,
};

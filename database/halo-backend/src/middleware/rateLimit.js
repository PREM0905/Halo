// Rate Limiting Middleware
import { get, set } from '../config/redis.js';
import { sendError, ErrorCode, HttpStatus } from '../utils/response.js';
import { config } from '../config/env.js';

// Create rate limiter
export const createRateLimiter = (options = {}) => {
  const {
    max = config.rateLimit.max,
    windowMs = config.rateLimit.window,
    keyPrefix = 'rl',
    keyGenerator = (request) => request.ip,
    skipFailedRequests = false,
    message = 'Too many requests, please try again later',
  } = options;

  return async (request, reply) => {
    try {
      const key = `${keyPrefix}:${keyGenerator(request)}`;
      const current = await get(key);
      const count = current ? parseInt(current, 10) : 0;

      if (count >= max) {
        return sendError(
          reply,
          message,
          ErrorCode.RATE_LIMITED,
          HttpStatus.TOO_MANY_REQUESTS,
          {
            retryAfter: Math.ceil(windowMs / 1000),
            limit: max,
            remaining: 0,
          }
        );
      }

      // Increment counter
      await set(key, (count + 1).toString(), Math.ceil(windowMs / 1000));

      // Add rate limit headers
      reply.header('X-RateLimit-Limit', max);
      reply.header('X-RateLimit-Remaining', max - count - 1);

    } catch (error) {
      // If rate limiting fails, allow request through
      console.error('Rate limit error:', error.message);
    }
  };
};

// Pre-configured rate limiters

// Standard API rate limit
export const standardLimit = createRateLimiter({
  max: 100,
  windowMs: 60000, // 1 minute
  keyPrefix: 'rl:std',
});

// Auth endpoints (stricter)
export const authLimit = createRateLimiter({
  max: 10,
  windowMs: 60000, // 1 minute
  keyPrefix: 'rl:auth',
  message: 'Too many authentication attempts',
});

// Message sending (moderate)
export const messageLimit = createRateLimiter({
  max: 60,
  windowMs: 60000, // 1 minute
  keyPrefix: 'rl:msg',
  keyGenerator: (request) => `${request.userId || request.ip}`,
});

// Upload endpoints (strict)
export const uploadLimit = createRateLimiter({
  max: 10,
  windowMs: 60000, // 1 minute
  keyPrefix: 'rl:upload',
  keyGenerator: (request) => `${request.userId || request.ip}`,
  message: 'Upload limit exceeded',
});

// Search endpoints
export const searchLimit = createRateLimiter({
  max: 30,
  windowMs: 60000, // 1 minute
  keyPrefix: 'rl:search',
});

// User-based rate limit (per authenticated user)
export const userLimit = (max, windowMs) => createRateLimiter({
  max,
  windowMs,
  keyPrefix: 'rl:user',
  keyGenerator: (request) => request.userId || request.ip,
});

export default {
  createRateLimiter,
  standardLimit,
  authLimit,
  messageLimit,
  uploadLimit,
  searchLimit,
  userLimit,
};

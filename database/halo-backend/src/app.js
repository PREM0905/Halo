// Fastify App Setup
import Fastify from 'fastify';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import rateLimit from '@fastify/rate-limit';
import { config } from './config/env.js';

// Import routes
import authRoutes from './modules/auth/auth.routes.js';
import usersRoutes from './modules/users/users.routes.js';
import followersRoutes from './modules/followers/followers.routes.js';
import circlesRoutes from './modules/circles/circles.routes.js';
import messagesRoutes from './modules/messages/messages.routes.js';

// Import services
import db from './config/db.js';
import redis from './config/redis.js';
import s3 from './config/s3.js';
import supabase from './config/supabase.js';

// Create Fastify instance
export const app = Fastify({
  logger: {
    level: config.isDev ? 'info' : 'warn',
    transport: config.isDev
      ? {
          target: 'pino-pretty',
          options: {
            colorize: true,
          },
        }
      : undefined,
  },
  trustProxy: true,
});

// Register plugins
export const registerPlugins = async () => {
  // CORS
  await app.register(cors, {
    origin: config.corsOrigin,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  });

  // JWT
  await app.register(jwt, {
    secret: config.jwt.secret,
  });

  // Rate limiting (global)
  await app.register(rateLimit, {
    max: config.rateLimit.max,
    timeWindow: config.rateLimit.window,
    errorResponseBuilder: () => ({
      success: false,
      error: {
        code: 'RATE_LIMITED',
        message: 'Too many requests, please slow down',
      },
    }),
  });
};

// Register routes
export const registerRoutes = async () => {
  // Health check
  app.get('/health', async () => {
    const dbStatus = await db.checkConnection();
    const redisStatus = await redis.checkConnection();

    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      services: {
        database: dbStatus,
        redis: redisStatus,
      },
    };
  });

  // API info
  app.get('/', async () => ({
    name: 'Halo API',
    version: '1.0.0',
    description: 'Backend API for Halo - Location-based social platform',
    endpoints: {
      health: '/health',
      auth: '/auth/*',
      users: '/users/*',
      circles: '/circles/*',
      messages: '/messages/*',
    },
  }));

  // Register module routes
  await app.register(authRoutes);
  await app.register(usersRoutes);
  await app.register(followersRoutes);
  await app.register(circlesRoutes);
  await app.register(messagesRoutes);

  // 404 handler
  app.setNotFoundHandler((request, reply) => {
    reply.code(404).send({
      success: false,
      error: {
        code: 'NOT_FOUND',
        message: `Route ${request.method} ${request.url} not found`,
      },
    });
  });

  // Error handler
  app.setErrorHandler((error, request, reply) => {
    console.error('Error:', error);

    const statusCode = error.statusCode || 500;
    const message = config.isDev ? error.message : 'Internal server error';

    reply.code(statusCode).send({
      success: false,
      error: {
        code: error.code || 'INTERNAL_ERROR',
        message,
        ...(config.isDev && { stack: error.stack }),
      },
    });
  });
};

// Initialize services
export const initServices = async () => {
  // Initialize Redis (with fallback to memory)
  await redis.initRedis();

  // Initialize S3 (optional)
  s3.initS3();

  // Initialize Supabase (optional)
  supabase.initSupabase();

  console.log('✅ Services initialized');
};

export default app;

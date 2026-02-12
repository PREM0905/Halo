// Redis Client Configuration
import Redis from 'ioredis';
import { config } from './env.js';

let redis = null;
let isConnected = false;

// Create Redis client with retry logic
const createRedisClient = () => {
  try {
    const client = new Redis(config.redisUrl, {
      maxRetriesPerRequest: 3,
      retryDelayOnFailover: 100,
      lazyConnect: true,
      enableOfflineQueue: false,
    });

    client.on('connect', () => {
      isConnected = true;
      console.log('🔴 Connected to Redis');
    });

    client.on('error', (err) => {
      isConnected = false;
      console.warn('⚠️ Redis error (will use fallback):', err.message);
    });

    client.on('close', () => {
      isConnected = false;
      console.log('🔴 Redis connection closed');
    });

    return client;
  } catch (error) {
    console.warn('⚠️ Redis not available, using memory fallback');
    return null;
  }
};

// Memory fallback for when Redis is not available
const memoryStore = new Map();

// Initialize Redis
export const initRedis = async () => {
  try {
    redis = createRedisClient();
    if (redis) {
      await redis.connect();
    }
  } catch (error) {
    console.warn('⚠️ Redis connection failed, using memory fallback');
    redis = null;
  }
};

// Get value
export const get = async (key) => {
  if (redis && isConnected) {
    return await redis.get(key);
  }
  return memoryStore.get(key) || null;
};

// Set value with optional expiry
export const set = async (key, value, expirySeconds = null) => {
  if (redis && isConnected) {
    if (expirySeconds) {
      return await redis.set(key, value, 'EX', expirySeconds);
    }
    return await redis.set(key, value);
  }
  memoryStore.set(key, value);
  if (expirySeconds) {
    setTimeout(() => memoryStore.delete(key), expirySeconds * 1000);
  }
  return 'OK';
};

// Delete value
export const del = async (key) => {
  if (redis && isConnected) {
    return await redis.del(key);
  }
  return memoryStore.delete(key) ? 1 : 0;
};

// Check if key exists
export const exists = async (key) => {
  if (redis && isConnected) {
    return await redis.exists(key);
  }
  return memoryStore.has(key) ? 1 : 0;
};

// Set user online status
export const setOnline = async (userId) => {
  return await set(`online:${userId}`, '1', 60);
};

// Check if user is online
export const isOnline = async (userId) => {
  const status = await get(`online:${userId}`);
  return status === '1';
};

// Get multiple online statuses
export const getOnlineUsers = async (userIds) => {
  const statuses = {};
  for (const id of userIds) {
    statuses[id] = await isOnline(id);
  }
  return statuses;
};

// Cache with TTL
export const cache = async (key, fetchFn, ttlSeconds = 300) => {
  const cached = await get(key);
  if (cached) {
    return JSON.parse(cached);
  }
  const data = await fetchFn();
  await set(key, JSON.stringify(data), ttlSeconds);
  return data;
};

// Invalidate cache
export const invalidateCache = async (pattern) => {
  if (redis && isConnected) {
    const keys = await redis.keys(pattern);
    if (keys.length > 0) {
      await redis.del(...keys);
    }
  } else {
    for (const key of memoryStore.keys()) {
      if (key.includes(pattern.replace('*', ''))) {
        memoryStore.delete(key);
      }
    }
  }
};

// Health check
export const checkConnection = async () => {
  if (redis && isConnected) {
    try {
      await redis.ping();
      return { connected: true, type: 'redis' };
    } catch {
      return { connected: false, type: 'redis' };
    }
  }
  return { connected: true, type: 'memory-fallback' };
};

export const getClient = () => redis;

export default { 
  initRedis, 
  get, 
  set, 
  del, 
  exists, 
  setOnline, 
  isOnline, 
  getOnlineUsers,
  cache, 
  invalidateCache, 
  checkConnection,
  getClient 
};

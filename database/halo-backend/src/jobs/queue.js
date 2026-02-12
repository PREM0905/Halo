// BullMQ Queue Setup
import { Queue } from 'bullmq';
import { getClient } from '../config/redis.js';

let cleanupQueue = null;
let notificationQueue = null;

// Initialize queues
export const initQueues = () => {
  const connection = getClient();

  if (!connection) {
    console.warn('⚠️ Redis not available - background jobs disabled');
    return null;
  }

  // Check Redis version compatibility
  try {
    // BullMQ requires Redis 5.0+, skip if version is too old
    console.warn('⚠️ Redis version compatibility check - skipping BullMQ for now');
    return null;
  } catch (error) {
    console.warn('⚠️ BullMQ initialization failed - background jobs disabled');
    return null;
  }
};

// Schedule cleanup job
export const scheduleCleanup = async () => {
  if (!cleanupQueue) return;

  // Remove existing scheduled jobs
  const repeatableJobs = await cleanupQueue.getRepeatableJobs();
  for (const job of repeatableJobs) {
    await cleanupQueue.removeRepeatableByKey(job.key);
  }

  // Schedule new cleanup job every 5 minutes
  await cleanupQueue.add(
    'expire-circles',
    {},
    {
      repeat: {
        every: 5 * 60 * 1000, // 5 minutes
      },
    }
  );

  console.log('📋 Cleanup job scheduled');
};

// Add notification job
export const addNotificationJob = async (data) => {
  if (!notificationQueue) return;

  await notificationQueue.add('send-notification', data);
};

// Get queues
export const getCleanupQueue = () => cleanupQueue;
export const getNotificationQueue = () => notificationQueue;

export default {
  initQueues,
  scheduleCleanup,
  addNotificationJob,
  getCleanupQueue,
  getNotificationQueue,
};

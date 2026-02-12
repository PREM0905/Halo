// BullMQ Worker for Background Jobs
import { Worker } from 'bullmq';
import { config } from '../config/env.js';
import { initRedis, getClient } from '../config/redis.js';
import { expireOldCircles } from '../modules/circles/circles.service.js';
import { insert, getOne } from '../config/db.js';
import { v4 as uuidv4 } from 'uuid';

// Initialize
const init = async () => {
  await initRedis();
  const connection = getClient();

  if (!connection) {
    console.error('❌ Redis required for worker');
    process.exit(1);
  }

  // Cleanup Worker
  const cleanupWorker = new Worker(
    'cleanup',
    async (job) => {
      console.log(`🧹 Running cleanup job: ${job.name}`);

      switch (job.name) {
        case 'expire-circles':
          const expiredCount = await expireOldCircles();
          console.log(`🧹 Expired ${expiredCount} circles`);
          return { expiredCount };

        default:
          console.log(`Unknown job: ${job.name}`);
      }
    },
    { connection }
  );

  cleanupWorker.on('completed', (job, result) => {
    console.log(`✅ Cleanup job ${job.id} completed:`, result);
  });

  cleanupWorker.on('failed', (job, error) => {
    console.error(`❌ Cleanup job ${job?.id} failed:`, error.message);
  });

  // Notification Worker
  const notificationWorker = new Worker(
    'notifications',
    async (job) => {
      console.log(`🔔 Processing notification: ${job.name}`);

      const { userId, type, title, message, data } = job.data;

      // Create notification in database
      await insert(
        `INSERT INTO notifications (id, user_id, type, title, message, data, created_at)
         VALUES ($1, $2, $3, $4, $5, $6, NOW())`,
        [uuidv4(), userId, type, title, message, data ? JSON.stringify(data) : null]
      );

      // TODO: Send push notification if user has enabled
      // TODO: Send email if it's an important notification

      return { sent: true };
    },
    { connection }
  );

  notificationWorker.on('completed', (job) => {
    console.log(`✅ Notification job ${job.id} completed`);
  });

  notificationWorker.on('failed', (job, error) => {
    console.error(`❌ Notification job ${job?.id} failed:`, error.message);
  });

  console.log('👷 Workers started');

  // Graceful shutdown
  process.on('SIGTERM', async () => {
    console.log('Shutting down workers...');
    await cleanupWorker.close();
    await notificationWorker.close();
    process.exit(0);
  });
};

init().catch(console.error);

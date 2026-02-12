// Server Entry Point
import { app, registerPlugins, registerRoutes, initServices } from './app.js';
import { config } from './config/env.js';
import { initSocket } from './socket/index.js';
import { initQueues, scheduleCleanup } from './jobs/queue.js';
import { checkConnection } from './config/db.js';

const start = async () => {
  try {
    console.log('🚀 Starting Halo Backend...\n');

    // Check database connection
    console.log('📦 Checking database connection...');
    const dbStatus = await checkConnection();
    if (!dbStatus.connected) {
      console.error('❌ Database connection failed:', dbStatus.error);
      process.exit(1);
    }
    console.log('✅ Database connected\n');

    // Initialize services
    console.log('🔧 Initializing services...');
    await initServices();

    // Register plugins
    console.log('📦 Registering plugins...');
    await registerPlugins();

    // Register routes
    console.log('🛣️  Registering routes...');
    await registerRoutes();

    // Start server
    const address = await app.listen({
      port: config.port,
      host: '0.0.0.0',
    });

    console.log(`\n🚀 Server running at ${address}`);
    console.log(`📡 Environment: ${config.nodeEnv}`);

    // Initialize Socket.IO
    console.log('\n🔌 Initializing Socket.IO...');
    initSocket(app.server);

    // Initialize job queues
    console.log('📋 Initializing job queues...');
    const queues = initQueues();
    if (queues) {
      await scheduleCleanup();
    }

    console.log('\n✨ Halo Backend is ready!\n');
    console.log('Available endpoints:');
    console.log(`  - Health:     GET  ${address}/health`);
    console.log(`  - Auth:       POST ${address}/auth/register`);
    console.log(`  - Auth:       POST ${address}/auth/login`);
    console.log(`  - Users:      GET  ${address}/users/me`);
    console.log(`  - Circles:    GET  ${address}/circles/nearby`);
    console.log(`  - Messages:   POST ${address}/circles/:id/messages`);
    console.log('');

  } catch (err) {
    console.error('❌ Failed to start server:', err);
    process.exit(1);
  }
};

// Graceful shutdown
const shutdown = async (signal) => {
  console.log(`\n${signal} received. Shutting down gracefully...`);

  try {
    await app.close();
    console.log('✅ Server closed');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error during shutdown:', err);
    process.exit(1);
  }
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

// Start the server
start();

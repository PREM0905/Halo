// Socket.IO Setup for Real-time Features
import { Server } from 'socket.io';
import { verifyAccessToken, extractToken } from '../utils/jwt.js';
import { setOnline, isOnline } from '../config/redis.js';
import * as messagesService from '../modules/messages/messages.service.js';

let io = null;

// Initialize Socket.IO
export const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:3002'],
      methods: ['GET', 'POST'],
      credentials: true,
    },
    pingTimeout: 60000,
    pingInterval: 25000,
  });

  // Authentication middleware
  io.use(async (socket, next) => {
    try {
      const token = extractToken(socket.handshake.auth.token || socket.handshake.headers.authorization);
      
      if (!token) {
        return next(new Error('Authentication required'));
      }

      const decoded = verifyAccessToken(token);
      if (!decoded) {
        return next(new Error('Invalid token'));
      }

      socket.user = decoded;
      socket.userId = decoded.id;
      next();
    } catch (error) {
      next(new Error('Authentication failed'));
    }
  });

  // Connection handler
  io.on('connection', (socket) => {
    console.log(`🔌 User connected: ${socket.userId}`);

    // Set user online
    setOnline(socket.userId);

    // Join user's personal room
    socket.join(`user:${socket.userId}`);

    // Handle joining a circle room
    socket.on('join-circle', async (circleId) => {
      try {
        // TODO: Verify user is member of circle
        socket.join(`circle:${circleId}`);
        console.log(`User ${socket.userId} joined circle ${circleId}`);

        // Update last seen
        await messagesService.updateLastSeen(circleId, socket.userId);

        // Notify others in circle
        socket.to(`circle:${circleId}`).emit('user-joined', {
          userId: socket.userId,
          username: socket.user.username,
        });
      } catch (error) {
        console.error('Join circle error:', error);
      }
    });

    // Handle leaving a circle room
    socket.on('leave-circle', (circleId) => {
      socket.leave(`circle:${circleId}`);
      console.log(`User ${socket.userId} left circle ${circleId}`);

      socket.to(`circle:${circleId}`).emit('user-left', {
        userId: socket.userId,
      });
    });

    // Handle sending a message
    socket.on('send-message', async (data) => {
      try {
        const { circleId, content, messageType, metadata, replyToId } = data;

        const message = await messagesService.sendMessage(circleId, socket.userId, {
          content,
          messageType,
          metadata,
          replyToId,
        });

        // Broadcast to all in circle
        io.to(`circle:${circleId}`).emit('new-message', message);

      } catch (error) {
        socket.emit('error', { message: error.message });
      }
    });

    // Handle typing indicator
    socket.on('typing-start', ({ circleId }) => {
      socket.to(`circle:${circleId}`).emit('user-typing', {
        userId: socket.userId,
        username: socket.user.username,
      });
    });

    socket.on('typing-stop', ({ circleId }) => {
      socket.to(`circle:${circleId}`).emit('user-stopped-typing', {
        userId: socket.userId,
      });
    });

    // Handle reactions
    socket.on('add-reaction', async ({ messageId, emoji, circleId }) => {
      try {
        const reactions = await messagesService.addReaction(messageId, socket.userId, emoji);
        io.to(`circle:${circleId}`).emit('reaction-added', {
          messageId,
          reactions,
          userId: socket.userId,
        });
      } catch (error) {
        socket.emit('error', { message: error.message });
      }
    });

    socket.on('remove-reaction', async ({ messageId, emoji, circleId }) => {
      try {
        const reactions = await messagesService.removeReaction(messageId, socket.userId, emoji);
        io.to(`circle:${circleId}`).emit('reaction-removed', {
          messageId,
          reactions,
          userId: socket.userId,
        });
      } catch (error) {
        socket.emit('error', { message: error.message });
      }
    });

    // Handle presence ping
    socket.on('ping-presence', () => {
      setOnline(socket.userId);
    });

    // Handle disconnect
    socket.on('disconnect', (reason) => {
      console.log(`🔌 User disconnected: ${socket.userId} (${reason})`);
    });
  });

  console.log('🔌 Socket.IO initialized');
  return io;
};

// Get Socket.IO instance
export const getIO = () => io;

// Emit to specific user
export const emitToUser = (userId, event, data) => {
  if (io) {
    io.to(`user:${userId}`).emit(event, data);
  }
};

// Emit to circle
export const emitToCircle = (circleId, event, data) => {
  if (io) {
    io.to(`circle:${circleId}`).emit(event, data);
  }
};

// Send notification to user
export const sendNotification = (userId, notification) => {
  emitToUser(userId, 'notification', notification);
};

export default {
  initSocket,
  getIO,
  emitToUser,
  emitToCircle,
  sendNotification,
};

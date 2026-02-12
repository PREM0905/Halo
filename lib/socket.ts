// Socket.IO Client for Real-time Features
import { io, Socket } from 'socket.io-client';
import { getAccessToken } from './api';

const SOCKET_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

let socket: Socket | null = null;

export const initSocket = (): Socket | null => {
  const token = getAccessToken();
  
  if (!token) {
    console.warn('No auth token - socket not initialized');
    return null;
  }

  if (socket?.connected) {
    return socket;
  }

  socket = io(SOCKET_URL, {
    auth: { token },
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000,
  });

  socket.on('connect', () => {
    console.log('🔌 Socket connected');
  });

  socket.on('disconnect', (reason) => {
    console.log('🔌 Socket disconnected:', reason);
  });

  socket.on('connect_error', (error) => {
    console.error('Socket connection error:', error.message);
  });

  return socket;
};

export const getSocket = (): Socket | null => socket;

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

// Join a circle room
export const joinCircle = (circleId: string) => {
  if (socket?.connected) {
    socket.emit('join-circle', circleId);
  }
};

// Leave a circle room
export const leaveCircle = (circleId: string) => {
  if (socket?.connected) {
    socket.emit('leave-circle', circleId);
  }
};

// Send a message
export const sendMessage = (data: {
  circleId: string;
  content: string;
  messageType?: string;
  metadata?: any;
  replyToId?: string;
}) => {
  if (socket?.connected) {
    socket.emit('send-message', data);
  }
};

// Start typing indicator
export const startTyping = (circleId: string) => {
  if (socket?.connected) {
    socket.emit('typing-start', { circleId });
  }
};

// Stop typing indicator
export const stopTyping = (circleId: string) => {
  if (socket?.connected) {
    socket.emit('typing-stop', { circleId });
  }
};

// Add reaction via socket
export const addReactionSocket = (messageId: string, emoji: string, circleId: string) => {
  if (socket?.connected) {
    socket.emit('add-reaction', { messageId, emoji, circleId });
  }
};

// Remove reaction via socket
export const removeReactionSocket = (messageId: string, emoji: string, circleId: string) => {
  if (socket?.connected) {
    socket.emit('remove-reaction', { messageId, emoji, circleId });
  }
};

// Subscribe to events
export const onNewMessage = (callback: (message: any) => void) => {
  socket?.on('new-message', callback);
  return () => socket?.off('new-message', callback);
};

export const onUserJoined = (callback: (data: { userId: string; username: string }) => void) => {
  socket?.on('user-joined', callback);
  return () => socket?.off('user-joined', callback);
};

export const onUserLeft = (callback: (data: { userId: string }) => void) => {
  socket?.on('user-left', callback);
  return () => socket?.off('user-left', callback);
};

export const onUserTyping = (callback: (data: { userId: string; username: string }) => void) => {
  socket?.on('user-typing', callback);
  return () => socket?.off('user-typing', callback);
};

export const onUserStoppedTyping = (callback: (data: { userId: string }) => void) => {
  socket?.on('user-stopped-typing', callback);
  return () => socket?.off('user-stopped-typing', callback);
};

export const onReactionAdded = (callback: (data: any) => void) => {
  socket?.on('reaction-added', callback);
  return () => socket?.off('reaction-added', callback);
};

export const onNotification = (callback: (notification: any) => void) => {
  socket?.on('notification', callback);
  return () => socket?.off('notification', callback);
};

export default {
  initSocket,
  getSocket,
  disconnectSocket,
  joinCircle,
  leaveCircle,
  sendMessage,
  startTyping,
  stopTyping,
  onNewMessage,
  onUserJoined,
  onUserLeft,
  onUserTyping,
  onNotification,
};

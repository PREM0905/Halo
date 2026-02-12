// Messages Service - Chat Logic
import { getOne, getMany, query, insert } from '../../config/db.js';
import { v4 as uuidv4 } from 'uuid';

// Send a message
export const sendMessage = async (circleId, senderId, messageData) => {
  const {
    content,
    messageType = 'text',
    visibility = 'public',
    metadata = null,
    replyToId = null,
  } = messageData;

  // Verify sender is a member
  const membership = await getOne(
    'SELECT id FROM circle_members WHERE circle_id = $1 AND user_id = $2',
    [circleId, senderId]
  );

  if (!membership) {
    throw new Error('You are not a member of this circle');
  }

  // Verify circle is active
  const circle = await getOne(
    'SELECT is_active, expires_at FROM circles WHERE id = $1',
    [circleId]
  );

  if (!circle || !circle.is_active || new Date(circle.expires_at) < new Date()) {
    throw new Error('Circle is not active or has expired');
  }

  // Create message
  const message = await insert(
    `INSERT INTO messages (id, circle_id, sender_id, content, message_type, visibility, metadata, reply_to_id, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW())
     RETURNING *`,
    [uuidv4(), circleId, senderId, content, messageType, visibility, metadata ? JSON.stringify(metadata) : null, replyToId]
  );

  // Get sender info
  const sender = await getOne(
    'SELECT id, username, avatar FROM users WHERE id = $1',
    [senderId]
  );

  return {
    ...message,
    sender,
  };
};

// Get messages for a circle
export const getCircleMessages = async (circleId, userId, limit = 50, offset = 0, before = null) => {
  // Verify user is a member
  const membership = await getOne(
    'SELECT id FROM circle_members WHERE circle_id = $1 AND user_id = $2',
    [circleId, userId]
  );

  if (!membership) {
    throw new Error('You are not a member of this circle');
  }

  let query_sql = `
    SELECT m.*, 
           u.id as sender_id, u.username as sender_username, u.avatar as sender_avatar,
           rm.content as reply_content, rm.sender_id as reply_sender_id,
           ru.username as reply_sender_username
    FROM messages m
    JOIN users u ON m.sender_id = u.id
    LEFT JOIN messages rm ON m.reply_to_id = rm.id
    LEFT JOIN users ru ON rm.sender_id = ru.id
    WHERE m.circle_id = $1 AND m.is_deleted = false
  `;

  const params = [circleId];
  let paramIndex = 2;

  if (before) {
    query_sql += ` AND m.created_at < $${paramIndex}`;
    params.push(before);
    paramIndex++;
  }

  query_sql += ` ORDER BY m.created_at DESC LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
  params.push(limit, offset);

  const messages = await getMany(query_sql, params);

  // Get reactions for each message
  for (const message of messages) {
    message.reactions = await getMessageReactions(message.id);
    message.sender = {
      id: message.sender_id,
      username: message.sender_username,
      avatar: message.sender_avatar,
    };
    delete message.sender_id;
    delete message.sender_username;
    delete message.sender_avatar;

    if (message.reply_to_id) {
      message.replyTo = {
        id: message.reply_to_id,
        content: message.reply_content,
        sender: {
          id: message.reply_sender_id,
          username: message.reply_sender_username,
        },
      };
    }
    delete message.reply_content;
    delete message.reply_sender_id;
    delete message.reply_sender_username;
  }

  return messages.reverse(); // Return in chronological order
};

// Get message reactions
export const getMessageReactions = async (messageId) => {
  const reactions = await getMany(
    `SELECT emoji, COUNT(*) as count, 
            json_agg(json_build_object('id', u.id, 'username', u.username)) as users
     FROM message_reactions mr
     JOIN users u ON mr.user_id = u.id
     WHERE mr.message_id = $1
     GROUP BY emoji`,
    [messageId]
  );

  return reactions.map(r => ({
    emoji: r.emoji,
    count: parseInt(r.count),
    users: r.users,
  }));
};

// Add reaction to message
export const addReaction = async (messageId, userId, emoji) => {
  // Check if reaction already exists
  const existing = await getOne(
    'SELECT id FROM message_reactions WHERE message_id = $1 AND user_id = $2 AND emoji = $3',
    [messageId, userId, emoji]
  );

  if (existing) {
    throw new Error('Reaction already exists');
  }

  await insert(
    'INSERT INTO message_reactions (id, message_id, user_id, emoji, created_at) VALUES ($1, $2, $3, $4, NOW())',
    [uuidv4(), messageId, userId, emoji]
  );

  return await getMessageReactions(messageId);
};

// Remove reaction from message
export const removeReaction = async (messageId, userId, emoji) => {
  await query(
    'DELETE FROM message_reactions WHERE message_id = $1 AND user_id = $2 AND emoji = $3',
    [messageId, userId, emoji]
  );

  return await getMessageReactions(messageId);
};

// Edit message
export const editMessage = async (messageId, userId, newContent) => {
  const message = await getOne(
    'SELECT sender_id FROM messages WHERE id = $1',
    [messageId]
  );

  if (!message) {
    throw new Error('Message not found');
  }

  if (message.sender_id !== userId) {
    throw new Error('You can only edit your own messages');
  }

  await query(
    'UPDATE messages SET content = $1, is_edited = true, updated_at = NOW() WHERE id = $2',
    [newContent, messageId]
  );

  return await getOne('SELECT * FROM messages WHERE id = $1', [messageId]);
};

// Delete message (soft delete)
export const deleteMessage = async (messageId, userId) => {
  const message = await getOne(
    'SELECT sender_id, circle_id FROM messages WHERE id = $1',
    [messageId]
  );

  if (!message) {
    throw new Error('Message not found');
  }

  // Check if user is sender or circle admin
  const isAdmin = await getOne(
    "SELECT id FROM circle_members WHERE circle_id = $1 AND user_id = $2 AND role IN ('creator', 'admin')",
    [message.circle_id, userId]
  );

  if (message.sender_id !== userId && !isAdmin) {
    throw new Error('You cannot delete this message');
  }

  await query(
    'UPDATE messages SET is_deleted = true, updated_at = NOW() WHERE id = $1',
    [messageId]
  );

  return { deleted: true };
};

// Update last seen
export const updateLastSeen = async (circleId, userId) => {
  await query(
    'UPDATE circle_members SET last_seen_at = NOW() WHERE circle_id = $1 AND user_id = $2',
    [circleId, userId]
  );
};

// Get unread count
export const getUnreadCount = async (circleId, userId) => {
  const result = await getOne(
    `SELECT COUNT(*) FROM messages m
     JOIN circle_members cm ON cm.circle_id = m.circle_id AND cm.user_id = $2
     WHERE m.circle_id = $1 
       AND m.created_at > COALESCE(cm.last_seen_at, '1970-01-01')
       AND m.is_deleted = false
       AND m.sender_id != $2`,
    [circleId, userId]
  );

  return parseInt(result.count);
};

export default {
  sendMessage,
  getCircleMessages,
  getMessageReactions,
  addReaction,
  removeReaction,
  editMessage,
  deleteMessage,
  updateLastSeen,
  getUnreadCount,
};

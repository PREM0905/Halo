// Users Service - Business Logic
import { getOne, getMany, query } from '../../config/db.js';

// Get user by ID
export const getUserById = async (userId) => {
  return await getOne(
    `SELECT u.id, u.username, u.email, u.avatar, u.bio, u.is_ghost_mode, 
            u.is_verified, u.last_active_at, u.created_at,
            up.college_name, up.graduation_year, up.major, up.interests, up.social_links
     FROM users u
     LEFT JOIN user_profiles up ON u.id = up.user_id
     WHERE u.id = $1`,
    [userId]
  );
};

// Get user by username
export const getUserByUsername = async (username) => {
  return await getOne(
    `SELECT u.id, u.username, u.email, u.avatar, u.bio, u.is_ghost_mode, 
            u.is_verified, u.last_active_at, u.created_at,
            up.college_name, up.graduation_year, up.major, up.interests, up.social_links
     FROM users u
     LEFT JOIN user_profiles up ON u.id = up.user_id
     WHERE u.username = $1`,
    [username]
  );
};

// Get user with stats
export const getUserWithStats = async (userId, viewerId = null) => {
  const user = await getUserById(userId);
  
  if (!user) return null;

  // Get follower counts
  const stats = await getOne(
    `SELECT 
      (SELECT COUNT(*) FROM follows WHERE following_id = $1) as followers_count,
      (SELECT COUNT(*) FROM follows WHERE follower_id = $1) as following_count,
      (SELECT COUNT(*) FROM circles WHERE creator_id = $1 AND is_active = true) as circles_created,
      (SELECT COUNT(*) FROM circle_members WHERE user_id = $1) as circles_joined
    `,
    [userId]
  );

  // Check if viewer is following this user
  let isFollowing = false;
  if (viewerId && viewerId !== userId) {
    const follow = await getOne(
      'SELECT id FROM follows WHERE follower_id = $1 AND following_id = $2',
      [viewerId, userId]
    );
    isFollowing = !!follow;
  }

  // Get badges
  const badges = await getMany(
    `SELECT b.id, b.name, b.description, b.icon_url, ub.earned_at
     FROM user_badges ub
     JOIN badges b ON ub.badge_id = b.id
     WHERE ub.user_id = $1
     ORDER BY ub.earned_at DESC`,
    [userId]
  );

  return {
    ...user,
    stats: {
      followers: parseInt(stats.followers_count),
      following: parseInt(stats.following_count),
      circlesCreated: parseInt(stats.circles_created),
      circlesJoined: parseInt(stats.circles_joined),
    },
    badges,
    isFollowing,
  };
};

// Update user profile
export const updateUser = async (userId, updates) => {
  const allowedFields = ['username', 'avatar', 'bio', 'is_ghost_mode'];
  const profileFields = ['college_name', 'graduation_year', 'major', 'interests', 'social_links'];

  // Update users table
  const userUpdates = {};
  const profileUpdates = {};

  for (const [key, value] of Object.entries(updates)) {
    if (allowedFields.includes(key)) {
      userUpdates[key] = value;
    } else if (profileFields.includes(key)) {
      profileUpdates[key] = value;
    }
  }

  // Update users table
  if (Object.keys(userUpdates).length > 0) {
    const setClauses = Object.keys(userUpdates).map((k, i) => `${k} = $${i + 2}`);
    const values = Object.values(userUpdates);

    await query(
      `UPDATE users SET ${setClauses.join(', ')}, updated_at = NOW() WHERE id = $1`,
      [userId, ...values]
    );
  }

  // Update user_profiles table
  if (Object.keys(profileUpdates).length > 0) {
    const setClauses = Object.keys(profileUpdates).map((k, i) => `${k} = $${i + 2}`);
    const values = Object.values(profileUpdates);

    await query(
      `UPDATE user_profiles SET ${setClauses.join(', ')}, updated_at = NOW() WHERE user_id = $1`,
      [userId, ...values]
    );
  }

  return await getUserById(userId);
};

// Search users
export const searchUsers = async (searchQuery, limit = 20, offset = 0) => {
  const users = await getMany(
    `SELECT u.id, u.username, u.avatar, u.bio, u.is_verified
     FROM users u
     WHERE u.username ILIKE $1 OR u.bio ILIKE $1
     ORDER BY 
       CASE WHEN u.username ILIKE $2 THEN 0 ELSE 1 END,
       u.username
     LIMIT $3 OFFSET $4`,
    [`%${searchQuery}%`, `${searchQuery}%`, limit, offset]
  );

  const countResult = await getOne(
    'SELECT COUNT(*) FROM users WHERE username ILIKE $1 OR bio ILIKE $1',
    [`%${searchQuery}%`]
  );

  return {
    users,
    total: parseInt(countResult.count),
  };
};

// Get user's notifications
export const getUserNotifications = async (userId, limit = 50, offset = 0) => {
  return await getMany(
    `SELECT * FROM notifications 
     WHERE user_id = $1 
     ORDER BY created_at DESC 
     LIMIT $2 OFFSET $3`,
    [userId, limit, offset]
  );
};

// Mark notifications as read
export const markNotificationsRead = async (userId, notificationIds = null) => {
  if (notificationIds && notificationIds.length > 0) {
    await query(
      'UPDATE notifications SET is_read = true WHERE user_id = $1 AND id = ANY($2)',
      [userId, notificationIds]
    );
  } else {
    await query(
      'UPDATE notifications SET is_read = true WHERE user_id = $1',
      [userId]
    );
  }
};

// Get unread notification count
export const getUnreadNotificationCount = async (userId) => {
  const result = await getOne(
    'SELECT COUNT(*) FROM notifications WHERE user_id = $1 AND is_read = false',
    [userId]
  );
  return parseInt(result.count);
};

export default {
  getUserById,
  getUserByUsername,
  getUserWithStats,
  updateUser,
  searchUsers,
  getUserNotifications,
  markNotificationsRead,
  getUnreadNotificationCount,
};

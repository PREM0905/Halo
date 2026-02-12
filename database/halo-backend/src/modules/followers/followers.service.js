// Followers Service - Social Graph Logic
import { getOne, getMany, query, insert } from '../../config/db.js';
import { v4 as uuidv4 } from 'uuid';

// Follow a user
export const followUser = async (followerId, followingId) => {
  // Can't follow yourself
  if (followerId === followingId) {
    throw new Error('Cannot follow yourself');
  }

  // Check if target user exists
  const targetUser = await getOne('SELECT id FROM users WHERE id = $1', [followingId]);
  if (!targetUser) {
    throw new Error('User not found');
  }

  // Check if already following
  const existing = await getOne(
    'SELECT id FROM follows WHERE follower_id = $1 AND following_id = $2',
    [followerId, followingId]
  );

  if (existing) {
    throw new Error('Already following this user');
  }

  // Create follow relationship
  await insert(
    'INSERT INTO follows (id, follower_id, following_id, created_at) VALUES ($1, $2, $3, NOW())',
    [uuidv4(), followerId, followingId]
  );

  // Create notification for the followed user
  await insert(
    `INSERT INTO notifications (id, user_id, type, title, message, data, created_at)
     VALUES ($1, $2, 'new_follower', 'New Follower', 'Someone started following you', $3, NOW())`,
    [uuidv4(), followingId, JSON.stringify({ followerId })]
  );

  return { followed: true };
};

// Unfollow a user
export const unfollowUser = async (followerId, followingId) => {
  const result = await query(
    'DELETE FROM follows WHERE follower_id = $1 AND following_id = $2',
    [followerId, followingId]
  );

  if (result.rowCount === 0) {
    throw new Error('Not following this user');
  }

  return { unfollowed: true };
};

// Check if following
export const isFollowing = async (followerId, followingId) => {
  const follow = await getOne(
    'SELECT id FROM follows WHERE follower_id = $1 AND following_id = $2',
    [followerId, followingId]
  );
  return !!follow;
};

// Get user's followers
export const getFollowers = async (userId, limit = 50, offset = 0) => {
  const followers = await getMany(
    `SELECT u.id, u.username, u.avatar, u.bio, u.is_verified, f.created_at as followed_at
     FROM follows f
     JOIN users u ON f.follower_id = u.id
     WHERE f.following_id = $1
     ORDER BY f.created_at DESC
     LIMIT $2 OFFSET $3`,
    [userId, limit, offset]
  );

  const countResult = await getOne(
    'SELECT COUNT(*) FROM follows WHERE following_id = $1',
    [userId]
  );

  return {
    followers,
    total: parseInt(countResult.count),
  };
};

// Get users that a user is following
export const getFollowing = async (userId, limit = 50, offset = 0) => {
  const following = await getMany(
    `SELECT u.id, u.username, u.avatar, u.bio, u.is_verified, f.created_at as followed_at
     FROM follows f
     JOIN users u ON f.following_id = u.id
     WHERE f.follower_id = $1
     ORDER BY f.created_at DESC
     LIMIT $2 OFFSET $3`,
    [userId, limit, offset]
  );

  const countResult = await getOne(
    'SELECT COUNT(*) FROM follows WHERE follower_id = $1',
    [userId]
  );

  return {
    following,
    total: parseInt(countResult.count),
  };
};

// Get mutual followers (people who follow each other)
export const getMutualFollowers = async (userId, limit = 50, offset = 0) => {
  const mutuals = await getMany(
    `SELECT u.id, u.username, u.avatar, u.bio, u.is_verified
     FROM users u
     WHERE u.id IN (
       SELECT f1.following_id 
       FROM follows f1
       JOIN follows f2 ON f1.following_id = f2.follower_id AND f1.follower_id = f2.following_id
       WHERE f1.follower_id = $1
     )
     LIMIT $2 OFFSET $3`,
    [userId, limit, offset]
  );

  return mutuals;
};

// Get suggested users to follow
export const getSuggestedUsers = async (userId, limit = 10) => {
  // Get users that your friends follow, but you don't
  const suggested = await getMany(
    `SELECT DISTINCT u.id, u.username, u.avatar, u.bio, u.is_verified,
            COUNT(f2.follower_id) as mutual_count
     FROM users u
     JOIN follows f1 ON f1.following_id = u.id
     JOIN follows f2 ON f2.follower_id = f1.follower_id AND f2.following_id = $1
     WHERE u.id != $1
       AND u.id NOT IN (SELECT following_id FROM follows WHERE follower_id = $1)
     GROUP BY u.id
     ORDER BY mutual_count DESC
     LIMIT $2`,
    [userId, limit]
  );

  return suggested;
};

export default {
  followUser,
  unfollowUser,
  isFollowing,
  getFollowers,
  getFollowing,
  getMutualFollowers,
  getSuggestedUsers,
};

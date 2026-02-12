// Auth Service - Business Logic
import { getOne, insert, query } from '../../config/db.js';
import { hashPassword, verifyPassword } from '../../utils/password.js';
import { generateTokenPair, verifyRefreshToken } from '../../utils/jwt.js';
import { v4 as uuidv4 } from 'uuid';

// Register new user
export const registerUser = async ({ username, email, password }) => {
  // Check if user exists
  const existingUser = await getOne(
    'SELECT id FROM users WHERE email = $1 OR username = $2',
    [email, username]
  );

  if (existingUser) {
    throw new Error('User with this email or username already exists');
  }

  // Hash password
  const passwordHash = await hashPassword(password);

  // Create user
  const user = await insert(
    `INSERT INTO users (id, username, email, password_hash, created_at, updated_at)
     VALUES ($1, $2, $3, $4, NOW(), NOW())
     RETURNING id, username, email, avatar, created_at`,
    [uuidv4(), username, email, passwordHash]
  );

  // Create empty profile
  await insert(
    `INSERT INTO user_profiles (id, user_id, created_at)
     VALUES ($1, $2, NOW())`,
    [uuidv4(), user.id]
  );

  // Generate tokens
  const tokens = generateTokenPair(user);

  // Store refresh token
  await storeRefreshToken(user.id, tokens.refreshToken);

  return {
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      avatar: user.avatar,
    },
    ...tokens,
  };
};

// Login user
export const loginUser = async ({ email, password }) => {
  // Find user
  const user = await getOne(
    'SELECT id, username, email, password_hash, avatar FROM users WHERE email = $1',
    [email]
  );

  if (!user) {
    throw new Error('Invalid email or password');
  }

  // Verify password
  const isValidPassword = await verifyPassword(password, user.password_hash);

  if (!isValidPassword) {
    throw new Error('Invalid email or password');
  }

  // Update last active
  await query('UPDATE users SET last_active_at = NOW() WHERE id = $1', [user.id]);

  // Generate tokens
  const tokens = generateTokenPair(user);

  // Store refresh token
  await storeRefreshToken(user.id, tokens.refreshToken);

  return {
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      avatar: user.avatar,
    },
    ...tokens,
  };
};

// Refresh tokens
export const refreshTokens = async (refreshToken) => {
  // Verify refresh token
  const decoded = verifyRefreshToken(refreshToken);

  if (!decoded) {
    throw new Error('Invalid refresh token');
  }

  // Check if token exists in database
  const storedToken = await getOne(
    'SELECT * FROM refresh_tokens WHERE user_id = $1 AND token = $2 AND expires_at > NOW()',
    [decoded.id, refreshToken]
  );

  if (!storedToken) {
    throw new Error('Refresh token not found or expired');
  }

  // Get user
  const user = await getOne(
    'SELECT id, username, email, avatar FROM users WHERE id = $1',
    [decoded.id]
  );

  if (!user) {
    throw new Error('User not found');
  }

  // Delete old refresh token
  await query('DELETE FROM refresh_tokens WHERE token = $1', [refreshToken]);

  // Generate new tokens
  const tokens = generateTokenPair(user);

  // Store new refresh token
  await storeRefreshToken(user.id, tokens.refreshToken);

  return {
    user,
    ...tokens,
  };
};

// Logout (invalidate refresh token)
export const logoutUser = async (userId, refreshToken) => {
  await query(
    'DELETE FROM refresh_tokens WHERE user_id = $1 AND token = $2',
    [userId, refreshToken]
  );
};

// Logout from all devices
export const logoutAllDevices = async (userId) => {
  await query('DELETE FROM refresh_tokens WHERE user_id = $1', [userId]);
};

// Store refresh token
const storeRefreshToken = async (userId, token) => {
  // Delete old tokens for this user (keep max 5)
  await query(
    `DELETE FROM refresh_tokens WHERE user_id = $1 AND id NOT IN (
      SELECT id FROM refresh_tokens WHERE user_id = $1 
      ORDER BY created_at DESC LIMIT 4
    )`,
    [userId]
  );

  // Store new token
  await insert(
    `INSERT INTO refresh_tokens (id, user_id, token, expires_at, created_at)
     VALUES ($1, $2, $3, NOW() + INTERVAL '30 days', NOW())`,
    [uuidv4(), userId, token]
  );
};

// Change password
export const changePassword = async (userId, currentPassword, newPassword) => {
  const user = await getOne(
    'SELECT password_hash FROM users WHERE id = $1',
    [userId]
  );

  if (!user) {
    throw new Error('User not found');
  }

  const isValid = await verifyPassword(currentPassword, user.password_hash);

  if (!isValid) {
    throw new Error('Current password is incorrect');
  }

  const newHash = await hashPassword(newPassword);

  await query(
    'UPDATE users SET password_hash = $1, updated_at = NOW() WHERE id = $2',
    [newHash, userId]
  );

  // Invalidate all refresh tokens
  await logoutAllDevices(userId);
};

export default {
  registerUser,
  loginUser,
  refreshTokens,
  logoutUser,
  logoutAllDevices,
  changePassword,
};

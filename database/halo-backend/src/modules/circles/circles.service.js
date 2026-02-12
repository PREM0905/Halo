// Circles Service - Location-based Groups Logic
import { getOne, getMany, query, insert, transaction } from '../../config/db.js';
import { v4 as uuidv4 } from 'uuid';

// Create a new circle
export const createCircle = async (creatorId, circleData) => {
  const {
    name,
    description,
    latitude,
    longitude,
    locationName,
    radius = 100,
    category = 'Chill',
    vibeTags = [],
    maxMembers = 50,
    isPrivate = false,
    expiresIn = 4, // hours
  } = circleData;

  const circleId = uuidv4();
  const expiresAt = new Date(Date.now() + expiresIn * 60 * 60 * 1000);

  return await transaction(async (client) => {
    // Create circle
    const circle = await client.query(
      `INSERT INTO circles (id, name, description, creator_id, latitude, longitude, 
        location_name, radius, category, vibe_tags, max_members, is_private, expires_at, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, NOW())
       RETURNING *`,
      [circleId, name, description, creatorId, latitude, longitude, locationName, 
       radius, category, vibeTags, maxMembers, isPrivate, expiresAt]
    );

    // Add creator as member with 'creator' role
    await client.query(
      `INSERT INTO circle_members (id, circle_id, user_id, role, joined_at)
       VALUES ($1, $2, $3, 'creator', NOW())`,
      [uuidv4(), circleId, creatorId]
    );

    return circle.rows[0];
  });
};

// Get circle by ID
export const getCircleById = async (circleId) => {
  return await getOne(
    `SELECT c.*, u.username as creator_username, u.avatar as creator_avatar,
            (SELECT COUNT(*) FROM circle_members WHERE circle_id = c.id) as member_count
     FROM circles c
     JOIN users u ON c.creator_id = u.id
     WHERE c.id = $1`,
    [circleId]
  );
};

// Get circle with members
export const getCircleWithMembers = async (circleId) => {
  const circle = await getCircleById(circleId);
  if (!circle) return null;

  const members = await getMany(
    `SELECT cm.role, cm.joined_at, u.id, u.username, u.avatar
     FROM circle_members cm
     JOIN users u ON cm.user_id = u.id
     WHERE cm.circle_id = $1
     ORDER BY cm.joined_at ASC`,
    [circleId]
  );

  return { ...circle, members };
};

// Find nearby circles
export const findNearbyCircles = async (latitude, longitude, radiusKm = 5, limit = 50, offset = 0) => {
  // Using Haversine formula for distance calculation
  const circles = await getMany(
    `SELECT c.*, u.username as creator_username, u.avatar as creator_avatar,
            (SELECT COUNT(*) FROM circle_members WHERE circle_id = c.id) as member_count,
            (6371 * acos(cos(radians($1)) * cos(radians(c.latitude)) * 
             cos(radians(c.longitude) - radians($2)) + sin(radians($1)) * 
             sin(radians(c.latitude)))) AS distance_km
     FROM circles c
     JOIN users u ON c.creator_id = u.id
     WHERE c.is_active = true 
       AND c.expires_at > NOW()
       AND c.latitude IS NOT NULL
       AND c.longitude IS NOT NULL
     HAVING (6371 * acos(cos(radians($1)) * cos(radians(c.latitude)) * 
             cos(radians(c.longitude) - radians($2)) + sin(radians($1)) * 
             sin(radians(c.latitude)))) < $3
     ORDER BY distance_km ASC
     LIMIT $4 OFFSET $5`,
    [latitude, longitude, radiusKm, limit, offset]
  );

  return circles;
};

// Get circles by category
export const getCirclesByCategory = async (category, limit = 50, offset = 0) => {
  return await getMany(
    `SELECT c.*, u.username as creator_username,
            (SELECT COUNT(*) FROM circle_members WHERE circle_id = c.id) as member_count
     FROM circles c
     JOIN users u ON c.creator_id = u.id
     WHERE c.category = $1 AND c.is_active = true AND c.expires_at > NOW()
     ORDER BY c.created_at DESC
     LIMIT $2 OFFSET $3`,
    [category, limit, offset]
  );
};

// Get user's circles (joined)
export const getUserCircles = async (userId, limit = 50, offset = 0) => {
  return await getMany(
    `SELECT c.*, cm.role, cm.joined_at, u.username as creator_username,
            (SELECT COUNT(*) FROM circle_members WHERE circle_id = c.id) as member_count
     FROM circles c
     JOIN circle_members cm ON c.id = cm.circle_id
     JOIN users u ON c.creator_id = u.id
     WHERE cm.user_id = $1 AND c.is_active = true AND c.expires_at > NOW()
     ORDER BY cm.joined_at DESC
     LIMIT $2 OFFSET $3`,
    [userId, limit, offset]
  );
};

// Join a circle
export const joinCircle = async (circleId, userId) => {
  // Check if circle exists and is active
  const circle = await getCircleById(circleId);
  if (!circle) {
    throw new Error('Circle not found');
  }
  if (!circle.is_active || new Date(circle.expires_at) < new Date()) {
    throw new Error('Circle has expired');
  }

  // Check if already a member
  const existing = await getOne(
    'SELECT id FROM circle_members WHERE circle_id = $1 AND user_id = $2',
    [circleId, userId]
  );
  if (existing) {
    throw new Error('Already a member of this circle');
  }

  // Check member limit
  if (parseInt(circle.member_count) >= circle.max_members) {
    throw new Error('Circle is full');
  }

  // Join circle
  await insert(
    `INSERT INTO circle_members (id, circle_id, user_id, role, joined_at)
     VALUES ($1, $2, $3, 'member', NOW())`,
    [uuidv4(), circleId, userId]
  );

  return { joined: true };
};

// Leave a circle
export const leaveCircle = async (circleId, userId) => {
  // Check membership
  const membership = await getOne(
    'SELECT role FROM circle_members WHERE circle_id = $1 AND user_id = $2',
    [circleId, userId]
  );

  if (!membership) {
    throw new Error('Not a member of this circle');
  }

  if (membership.role === 'creator') {
    throw new Error('Creator cannot leave the circle');
  }

  await query(
    'DELETE FROM circle_members WHERE circle_id = $1 AND user_id = $2',
    [circleId, userId]
  );

  return { left: true };
};

// Update circle
export const updateCircle = async (circleId, userId, updates) => {
  // Verify creator
  const circle = await getCircleById(circleId);
  if (!circle) {
    throw new Error('Circle not found');
  }
  if (circle.creator_id !== userId) {
    throw new Error('Only creator can update the circle');
  }

  const allowedFields = ['name', 'description', 'category', 'vibe_tags', 'max_members', 'is_private'];
  const updateFields = {};
  
  for (const [key, value] of Object.entries(updates)) {
    if (allowedFields.includes(key)) {
      updateFields[key] = value;
    }
  }

  if (Object.keys(updateFields).length === 0) {
    return circle;
  }

  const setClauses = Object.keys(updateFields).map((k, i) => `${k} = $${i + 2}`);
  const values = Object.values(updateFields);

  await query(
    `UPDATE circles SET ${setClauses.join(', ')}, updated_at = NOW() WHERE id = $1`,
    [circleId, ...values]
  );

  return await getCircleById(circleId);
};

// Delete/deactivate circle
export const deleteCircle = async (circleId, userId) => {
  const circle = await getCircleById(circleId);
  if (!circle) {
    throw new Error('Circle not found');
  }
  if (circle.creator_id !== userId) {
    throw new Error('Only creator can delete the circle');
  }

  await query('UPDATE circles SET is_active = false WHERE id = $1', [circleId]);

  return { deleted: true };
};

// Save/bookmark a circle
export const saveCircle = async (circleId, userId) => {
  const existing = await getOne(
    'SELECT id FROM saved_circles WHERE circle_id = $1 AND user_id = $2',
    [circleId, userId]
  );

  if (existing) {
    throw new Error('Circle already saved');
  }

  await insert(
    'INSERT INTO saved_circles (id, user_id, circle_id, saved_at) VALUES ($1, $2, $3, NOW())',
    [uuidv4(), userId, circleId]
  );

  return { saved: true };
};

// Unsave a circle
export const unsaveCircle = async (circleId, userId) => {
  await query(
    'DELETE FROM saved_circles WHERE circle_id = $1 AND user_id = $2',
    [circleId, userId]
  );
  return { unsaved: true };
};

// Get saved circles
export const getSavedCircles = async (userId, limit = 50, offset = 0) => {
  return await getMany(
    `SELECT c.*, sc.saved_at, u.username as creator_username,
            (SELECT COUNT(*) FROM circle_members WHERE circle_id = c.id) as member_count
     FROM saved_circles sc
     JOIN circles c ON sc.circle_id = c.id
     JOIN users u ON c.creator_id = u.id
     WHERE sc.user_id = $1 AND c.is_active = true AND c.expires_at > NOW()
     ORDER BY sc.saved_at DESC
     LIMIT $2 OFFSET $3`,
    [userId, limit, offset]
  );
};

// Expire old circles (for cleanup job)
export const expireOldCircles = async () => {
  const result = await query(
    'UPDATE circles SET is_active = false WHERE expires_at < NOW() AND is_active = true'
  );
  return result.rowCount;
};

export default {
  createCircle,
  getCircleById,
  getCircleWithMembers,
  findNearbyCircles,
  getCirclesByCategory,
  getUserCircles,
  joinCircle,
  leaveCircle,
  updateCircle,
  deleteCircle,
  saveCircle,
  unsaveCircle,
  getSavedCircles,
  expireOldCircles,
};

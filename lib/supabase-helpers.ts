// Helper functions for Supabase operations
// Project: Halo (zndeldrivkvugliqduvz)

import { supabase } from './supabase';
import type { Database } from './types/supabase';

type Circle = Database['public']['Tables']['circles']['Row'];
type Message = Database['public']['Tables']['messages']['Row'];
type User = Database['public']['Tables']['users']['Row'];

// ============================================
// CIRCLE HELPERS
// ============================================

/**
 * Find nearby circles within a radius
 * @param longitude User's longitude
 * @param latitude User's latitude
 * @param radiusMeters Search radius in meters (default: 5000m = 5km)
 */
export async function findNearbyCircles(
  longitude: number,
  latitude: number,
  radiusMeters: number = 5000
) {
  const { data, error } = await supabase.rpc('find_nearby_circles', {
    user_lng: longitude,
    user_lat: latitude,
    radius_meters: radiusMeters,
  });

  return { circles: data, error };
}

/**
 * Get circle with member details
 */
export async function getCircleWithMembers(circleId: string) {
  const { data: circle, error: circleError } = await supabase
    .from('circles')
    .select(`
      *,
      creator:users!circles_creator_id_fkey(id, username, avatar),
      members:circle_members(
        id,
        role,
        joined_at,
        user:users(id, username, avatar)
      )
    `)
    .eq('id', circleId)
    .single();

  return { circle, error: circleError };
}

/**
 * Join a circle
 */
export async function joinCircle(circleId: string, userId: string) {
  const { data, error } = await supabase
    .from('circle_members')
    .insert({
      circle_id: circleId,
      user_id: userId,
      role: 'member',
    })
    .select()
    .single();

  return { membership: data, error };
}

/**
 * Leave a circle
 */
export async function leaveCircle(circleId: string, userId: string) {
  const { error } = await supabase
    .from('circle_members')
    .delete()
    .eq('circle_id', circleId)
    .eq('user_id', userId);

  return { error };
}

/**
 * Create a new circle
 */
export async function createCircle(circleData: {
  name: string;
  description: string;
  creator_id: string;
  longitude: number;
  latitude: number;
  location_name?: string;
  category?: string;
  vibe_tags?: string[];
  expires_at: string;
}) {
  const { data, error } = await supabase
    .from('circles')
    .insert({
      name: circleData.name,
      description: circleData.description,
      creator_id: circleData.creator_id,
      location: `POINT(${circleData.longitude} ${circleData.latitude})`,
      location_name: circleData.location_name,
      category: circleData.category as any,
      vibe_tags: circleData.vibe_tags,
      expires_at: circleData.expires_at,
    })
    .select()
    .single();

  // Automatically add creator as a member
  if (data) {
    await supabase.from('circle_members').insert({
      circle_id: data.id,
      user_id: circleData.creator_id,
      role: 'creator',
    });
  }

  return { circle: data, error };
}

// ============================================
// MESSAGE HELPERS
// ============================================

/**
 * Get messages for a circle with pagination
 */
export async function getCircleMessages(
  circleId: string,
  limit: number = 50,
  offset: number = 0
) {
  const { data, error } = await supabase
    .from('messages')
    .select(`
      *,
      sender:users!messages_sender_id_fkey(id, username, avatar),
      reactions:message_reactions(
        id,
        emoji,
        user:users(id, username)
      )
    `)
    .eq('circle_id', circleId)
    .eq('is_deleted', false)
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1);

  return { messages: data, error };
}

/**
 * Send a message to a circle
 */
export async function sendMessage(messageData: {
  circle_id: string;
  sender_id: string;
  content: string;
  message_type?: string;
  metadata?: any;
}) {
  const { data, error } = await supabase
    .from('messages')
    .insert({
      circle_id: messageData.circle_id,
      sender_id: messageData.sender_id,
      content: messageData.content,
      message_type: (messageData.message_type as any) || 'text',
      metadata: messageData.metadata,
    })
    .select()
    .single();

  return { message: data, error };
}

/**
 * Add reaction to a message
 */
export async function addReaction(
  messageId: string,
  userId: string,
  emoji: string
) {
  const { data, error } = await supabase
    .from('message_reactions')
    .insert({
      message_id: messageId,
      user_id: userId,
      emoji: emoji,
    })
    .select()
    .single();

  return { reaction: data, error };
}

/**
 * Remove reaction from a message
 */
export async function removeReaction(
  messageId: string,
  userId: string,
  emoji: string
) {
  const { error } = await supabase
    .from('message_reactions')
    .delete()
    .eq('message_id', messageId)
    .eq('user_id', userId)
    .eq('emoji', emoji);

  return { error };
}

// ============================================
// USER HELPERS
// ============================================

/**
 * Get user profile with stats
 */
export async function getUserProfile(userId: string) {
  const { data, error } = await supabase
    .from('users')
    .select(`
      *,
      profile:user_profiles(*),
      badges:user_badges(
        earned_at,
        badge:badges(*)
      )
    `)
    .eq('id', userId)
    .single();

  return { user: data, error };
}

/**
 * Update user profile
 */
export async function updateUserProfile(
  userId: string,
  updates: Partial<User>
) {
  const { data, error } = await supabase
    .from('users')
    .update(updates)
    .eq('id', userId)
    .select()
    .single();

  return { user: data, error };
}

/**
 * Follow a user
 */
export async function followUser(followerId: string, followingId: string) {
  const { data, error } = await supabase
    .from('follows')
    .insert({
      follower_id: followerId,
      following_id: followingId,
    })
    .select()
    .single();

  return { follow: data, error };
}

/**
 * Unfollow a user
 */
export async function unfollowUser(followerId: string, followingId: string) {
  const { error } = await supabase
    .from('follows')
    .delete()
    .eq('follower_id', followerId)
    .eq('following_id', followingId);

  return { error };
}

/**
 * Get user's followers
 */
export async function getUserFollowers(userId: string) {
  const { data, error } = await supabase
    .from('follows')
    .select(`
      created_at,
      follower:users!follows_follower_id_fkey(id, username, avatar)
    `)
    .eq('following_id', userId)
    .order('created_at', { ascending: false });

  return { followers: data, error };
}

/**
 * Get users that a user is following
 */
export async function getUserFollowing(userId: string) {
  const { data, error } = await supabase
    .from('follows')
    .select(`
      created_at,
      following:users!follows_following_id_fkey(id, username, avatar)
    `)
    .eq('follower_id', userId)
    .order('created_at', { ascending: false });

  return { following: data, error };
}

// ============================================
// NOTIFICATION HELPERS
// ============================================

/**
 * Get user notifications
 */
export async function getUserNotifications(userId: string, limit: number = 50) {
  const { data, error } = await supabase
    .from('notifications')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);

  return { notifications: data, error };
}

/**
 * Mark notifications as read
 */
export async function markNotificationsAsRead(notificationIds: string[]) {
  const { error } = await supabase
    .from('notifications')
    .update({ is_read: true })
    .in('id', notificationIds);

  return { error };
}

/**
 * Get unread notification count
 */
export async function getUnreadNotificationCount(userId: string) {
  const { count, error } = await supabase
    .from('notifications')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId)
    .eq('is_read', false);

  return { count: count || 0, error };
}

// ============================================
// REALTIME SUBSCRIPTIONS
// ============================================

/**
 * Subscribe to new messages in a circle
 */
export function subscribeToCircleMessages(
  circleId: string,
  callback: (message: Message) => void
) {
  return supabase
    .channel(`circle:${circleId}`)
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'messages',
        filter: `circle_id=eq.${circleId}`,
      },
      (payload) => callback(payload.new as Message)
    )
    .subscribe();
}

/**
 * Subscribe to user notifications
 */
export function subscribeToNotifications(
  userId: string,
  callback: (notification: any) => void
) {
  return supabase
    .channel(`notifications:${userId}`)
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'notifications',
        filter: `user_id=eq.${userId}`,
      },
      (payload) => callback(payload.new)
    )
    .subscribe();
}

/**
 * Subscribe to circle member changes
 */
export function subscribeToCircleMembers(
  circleId: string,
  callback: (change: any) => void
) {
  return supabase
    .channel(`circle_members:${circleId}`)
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'circle_members',
        filter: `circle_id=eq.${circleId}`,
      },
      (payload) => callback(payload)
    )
    .subscribe();
}

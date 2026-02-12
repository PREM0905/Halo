// TypeScript types for Supabase database
// Generated for Halo project (zndeldrivkvugliqduvz)

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          username: string
          email: string
          password_hash: string | null
          avatar: string | null
          bio: string | null
          phone_number: string | null
          date_of_birth: string | null
          is_ghost_mode: boolean
          is_verified: boolean
          last_location: unknown | null
          last_active_at: string | null
          created_at: string
          updated_at: string
          auth_id: string | null
        }
        Insert: {
          id?: string
          username: string
          email: string
          password_hash?: string | null
          avatar?: string | null
          bio?: string | null
          phone_number?: string | null
          date_of_birth?: string | null
          is_ghost_mode?: boolean
          is_verified?: boolean
          last_location?: unknown | null
          last_active_at?: string | null
          created_at?: string
          updated_at?: string
          auth_id?: string | null
        }
        Update: {
          id?: string
          username?: string
          email?: string
          password_hash?: string | null
          avatar?: string | null
          bio?: string | null
          phone_number?: string | null
          date_of_birth?: string | null
          is_ghost_mode?: boolean
          is_verified?: boolean
          last_location?: unknown | null
          last_active_at?: string | null
          created_at?: string
          updated_at?: string
          auth_id?: string | null
        }
      }
      user_profiles: {
        Row: {
          id: string
          user_id: string
          college_name: string | null
          graduation_year: number | null
          major: string | null
          interests: string[] | null
          social_links: Json | null
          privacy_settings: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          college_name?: string | null
          graduation_year?: number | null
          major?: string | null
          interests?: string[] | null
          social_links?: Json | null
          privacy_settings?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          college_name?: string | null
          graduation_year?: number | null
          major?: string | null
          interests?: string[] | null
          social_links?: Json | null
          privacy_settings?: Json
          created_at?: string
          updated_at?: string
        }
      }
      circles: {
        Row: {
          id: string
          name: string
          description: string | null
          creator_id: string
          location: unknown
          location_name: string | null
          radius: number
          category: 'Study' | 'Event' | 'Chill' | 'Food' | 'Sports' | 'Gaming' | 'Music' | 'Other'
          template: string | null
          vibe_tags: string[] | null
          max_members: number
          is_private: boolean
          is_active: boolean
          expires_at: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          creator_id: string
          location: unknown
          location_name?: string | null
          radius?: number
          category?: 'Study' | 'Event' | 'Chill' | 'Food' | 'Sports' | 'Gaming' | 'Music' | 'Other'
          template?: string | null
          vibe_tags?: string[] | null
          max_members?: number
          is_private?: boolean
          is_active?: boolean
          expires_at: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          creator_id?: string
          location?: unknown
          location_name?: string | null
          radius?: number
          category?: 'Study' | 'Event' | 'Chill' | 'Food' | 'Sports' | 'Gaming' | 'Music' | 'Other'
          template?: string | null
          vibe_tags?: string[] | null
          max_members?: number
          is_private?: boolean
          is_active?: boolean
          expires_at?: string
          created_at?: string
          updated_at?: string
        }
      }
      circle_members: {
        Row: {
          id: string
          circle_id: string
          user_id: string
          role: 'creator' | 'admin' | 'member'
          joined_at: string
          last_seen_at: string | null
          is_muted: boolean
        }
        Insert: {
          id?: string
          circle_id: string
          user_id: string
          role?: 'creator' | 'admin' | 'member'
          joined_at?: string
          last_seen_at?: string | null
          is_muted?: boolean
        }
        Update: {
          id?: string
          circle_id?: string
          user_id?: string
          role?: 'creator' | 'admin' | 'member'
          joined_at?: string
          last_seen_at?: string | null
          is_muted?: boolean
        }
      }
      messages: {
        Row: {
          id: string
          circle_id: string
          sender_id: string
          content: string
          message_type: 'text' | 'image' | 'video' | 'audio' | 'vibe_card' | 'poll' | 'location' | 'link'
          visibility: 'public' | 'inner_circle' | 'private'
          metadata: Json | null
          reply_to_id: string | null
          is_edited: boolean
          is_deleted: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          circle_id: string
          sender_id: string
          content: string
          message_type?: 'text' | 'image' | 'video' | 'audio' | 'vibe_card' | 'poll' | 'location' | 'link'
          visibility?: 'public' | 'inner_circle' | 'private'
          metadata?: Json | null
          reply_to_id?: string | null
          is_edited?: boolean
          is_deleted?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          circle_id?: string
          sender_id?: string
          content?: string
          message_type?: 'text' | 'image' | 'video' | 'audio' | 'vibe_card' | 'poll' | 'location' | 'link'
          visibility?: 'public' | 'inner_circle' | 'private'
          metadata?: Json | null
          reply_to_id?: string | null
          is_edited?: boolean
          is_deleted?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      message_reactions: {
        Row: {
          id: string
          message_id: string
          user_id: string
          emoji: string
          created_at: string
        }
        Insert: {
          id?: string
          message_id: string
          user_id: string
          emoji: string
          created_at?: string
        }
        Update: {
          id?: string
          message_id?: string
          user_id?: string
          emoji?: string
          created_at?: string
        }
      }
      follows: {
        Row: {
          id: string
          follower_id: string
          following_id: string
          created_at: string
        }
        Insert: {
          id?: string
          follower_id: string
          following_id: string
          created_at?: string
        }
        Update: {
          id?: string
          follower_id?: string
          following_id?: string
          created_at?: string
        }
      }
      badges: {
        Row: {
          id: string
          name: string
          description: string | null
          icon_url: string | null
          criteria: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          icon_url?: string | null
          criteria?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          icon_url?: string | null
          criteria?: Json | null
          created_at?: string
        }
      }
      user_badges: {
        Row: {
          id: string
          user_id: string
          badge_id: string
          earned_at: string
        }
        Insert: {
          id?: string
          user_id: string
          badge_id: string
          earned_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          badge_id?: string
          earned_at?: string
        }
      }
      saved_circles: {
        Row: {
          id: string
          user_id: string
          circle_id: string
          saved_at: string
        }
        Insert: {
          id?: string
          user_id: string
          circle_id: string
          saved_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          circle_id?: string
          saved_at?: string
        }
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          type: 'circle_invite' | 'new_message' | 'new_follower' | 'badge_earned' | 'circle_expiring' | 'mention' | 'reaction'
          title: string
          message: string | null
          data: Json | null
          is_read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          type: 'circle_invite' | 'new_message' | 'new_follower' | 'badge_earned' | 'circle_expiring' | 'mention' | 'reaction'
          title: string
          message?: string | null
          data?: Json | null
          is_read?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          type?: 'circle_invite' | 'new_message' | 'new_follower' | 'badge_earned' | 'circle_expiring' | 'mention' | 'reaction'
          title?: string
          message?: string | null
          data?: Json | null
          is_read?: boolean
          created_at?: string
        }
      }
      scrapbook_entries: {
        Row: {
          id: string
          user_id: string
          circle_id: string | null
          title: string | null
          content: string | null
          media_urls: string[] | null
          location: unknown | null
          location_name: string | null
          tags: string[] | null
          mood: string | null
          is_public: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          circle_id?: string | null
          title?: string | null
          content?: string | null
          media_urls?: string[] | null
          location?: unknown | null
          location_name?: string | null
          tags?: string[] | null
          mood?: string | null
          is_public?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          circle_id?: string | null
          title?: string | null
          content?: string | null
          media_urls?: string[] | null
          location?: unknown | null
          location_name?: string | null
          tags?: string[] | null
          mood?: string | null
          is_public?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      reports: {
        Row: {
          id: string
          reporter_id: string
          reported_user_id: string | null
          reported_circle_id: string | null
          reported_message_id: string | null
          reason: string
          description: string | null
          status: 'pending' | 'reviewed' | 'resolved' | 'dismissed'
          created_at: string
          resolved_at: string | null
        }
        Insert: {
          id?: string
          reporter_id: string
          reported_user_id?: string | null
          reported_circle_id?: string | null
          reported_message_id?: string | null
          reason: string
          description?: string | null
          status?: 'pending' | 'reviewed' | 'resolved' | 'dismissed'
          created_at?: string
          resolved_at?: string | null
        }
        Update: {
          id?: string
          reporter_id?: string
          reported_user_id?: string | null
          reported_circle_id?: string | null
          reported_message_id?: string | null
          reason?: string
          description?: string | null
          status?: 'pending' | 'reviewed' | 'resolved' | 'dismissed'
          created_at?: string
          resolved_at?: string | null
        }
      }
      blocked_users: {
        Row: {
          id: string
          blocker_id: string
          blocked_id: string
          created_at: string
        }
        Insert: {
          id?: string
          blocker_id: string
          blocked_id: string
          created_at?: string
        }
        Update: {
          id?: string
          blocker_id?: string
          blocked_id?: string
          created_at?: string
        }
      }
      activity_log: {
        Row: {
          id: string
          user_id: string | null
          activity_type: string
          entity_type: string | null
          entity_id: string | null
          metadata: Json | null
          ip_address: string | null
          user_agent: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          activity_type: string
          entity_type?: string | null
          entity_id?: string | null
          metadata?: Json | null
          ip_address?: string | null
          user_agent?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          activity_type?: string
          entity_type?: string | null
          entity_id?: string | null
          metadata?: Json | null
          ip_address?: string | null
          user_agent?: string | null
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      expire_old_circles: {
        Args: Record<PropertyKey, never>
        Returns: void
      }
    }
    Enums: {
      [_ in never]: never
    }
  }
}

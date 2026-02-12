# Halo Database Schema

**Project ID:** `zndeldrivkvugliqduvz`  
**Project Name:** Halo  
**Database Type:** PostgreSQL with PostGIS extension

## Overview

This database schema supports the Halo application - a location-based social platform for creating temporary circles (halos) where users can connect, chat, and share moments.

## Database Structure

### Core Tables

#### 1. **users**
Primary user account information
- `id` (UUID, PK)
- `username` (unique)
- `email` (unique)
- `password_hash`
- `avatar`
- `bio`
- `is_ghost_mode` - Hide location from others
- `last_location` - Geographic point (PostGIS)
- `created_at`, `updated_at`

#### 2. **user_profiles**
Extended user profile information
- `id` (UUID, PK)
- `user_id` (FK → users)
- `college_name`
- `graduation_year`
- `major`
- `interests` (array)
- `social_links` (JSONB)
- `privacy_settings` (JSONB)

#### 3. **circles**
Location-based temporary groups (Halos)
- `id` (UUID, PK)
- `name`
- `description`
- `creator_id` (FK → users)
- `location` (Geographic point with spatial index)
- `radius` - Circle radius in meters
- `category` - Study, Event, Chill, Food, Sports, Gaming, Music, Other
- `vibe_tags` (array)
- `max_members`
- `expires_at` - Auto-expiration timestamp
- `is_active`

#### 4. **circle_members**
Many-to-many relationship between users and circles
- `id` (UUID, PK)
- `circle_id` (FK → circles)
- `user_id` (FK → users)
- `role` - creator, admin, member
- `joined_at`
- `last_seen_at`

#### 5. **messages**
Messages within circles
- `id` (UUID, PK)
- `circle_id` (FK → circles)
- `sender_id` (FK → users)
- `content`
- `message_type` - text, image, video, vibe_card, poll, etc.
- `visibility` - public, inner_circle, private
- `metadata` (JSONB)
- `reply_to_id` (FK → messages)

#### 6. **message_reactions**
Emoji reactions to messages
- `id` (UUID, PK)
- `message_id` (FK → messages)
- `user_id` (FK → users)
- `emoji`

### Social Features

#### 7. **follows**
User following relationships
- `follower_id` (FK → users)
- `following_id` (FK → users)

#### 8. **badges**
Achievement badges
- `id` (UUID, PK)
- `name`
- `description`
- `icon_url`
- `criteria` (JSONB)

#### 9. **user_badges**
Badges earned by users
- `user_id` (FK → users)
- `badge_id` (FK → badges)
- `earned_at`

#### 10. **saved_circles**
Circles bookmarked by users
- `user_id` (FK → users)
- `circle_id` (FK → circles)

### Content & Moderation

#### 11. **scrapbook_entries**
User memory entries and moments
- `id` (UUID, PK)
- `user_id` (FK → users)
- `circle_id` (FK → circles, optional)
- `title`
- `content`
- `media_urls` (array)
- `location` (Geographic point)
- `tags` (array)
- `mood`
- `is_public`

#### 12. **notifications**
User notifications
- `id` (UUID, PK)
- `user_id` (FK → users)
- `type` - circle_invite, new_message, new_follower, badge_earned, etc.
- `title`
- `message`
- `data` (JSONB)
- `is_read`

#### 13. **reports**
Content and user reports
- `id` (UUID, PK)
- `reporter_id` (FK → users)
- `reported_user_id`, `reported_circle_id`, `reported_message_id`
- `reason`
- `status` - pending, reviewed, resolved, dismissed

#### 14. **blocked_users**
User blocking relationships
- `blocker_id` (FK → users)
- `blocked_id` (FK → users)

#### 15. **activity_log**
User activity tracking
- `user_id` (FK → users)
- `activity_type`
- `entity_type`, `entity_id`
- `metadata` (JSONB)
- `ip_address`, `user_agent`

## Key Features

### 1. Geographic Queries
- PostGIS extension enabled for location-based features
- Spatial indexes on `circles.location` and `users.last_location`
- Find nearby circles within radius
- Distance calculations

### 2. Auto-Expiration
- Circles automatically expire based on `expires_at` timestamp
- Function `expire_old_circles()` to mark expired circles as inactive
- Index on `expires_at` for efficient queries

### 3. Triggers
- Automatic `updated_at` timestamp updates on all relevant tables
- Maintains data consistency

### 4. Views
- `active_circles_with_stats` - Active circles with member counts
- `user_stats` - Aggregated user statistics

### 5. Indexes
- Spatial indexes for geographic queries
- B-tree indexes on foreign keys
- Composite indexes for common query patterns

## Setup Instructions

### 1. Install PostgreSQL with PostGIS
```bash
# Ubuntu/Debian
sudo apt-get install postgresql postgresql-contrib postgis

# macOS
brew install postgresql postgis
```

### 2. Create Database
```sql
CREATE DATABASE halo_db;
\c halo_db
```

### 3. Run Schema
```bash
psql -U your_username -d halo_db -f schema.sql
```

### 4. Environment Variables
Add to your `.env.local`:
```env
# PostgreSQL
DATABASE_URL=postgresql://username:password@localhost:5432/halo_db

# Supabase (if using)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# MongoDB (if still using)
MONGODB_URI=mongodb://localhost:27017/nowcircles
```

## Common Queries

### Find Nearby Circles
```sql
SELECT c.*, 
       ST_Distance(c.location, ST_MakePoint($longitude, $latitude)::geography) as distance
FROM circles c
WHERE c.is_active = TRUE 
  AND c.expires_at > NOW()
  AND ST_DWithin(
    c.location, 
    ST_MakePoint($longitude, $latitude)::geography, 
    5000  -- 5km radius
  )
ORDER BY distance;
```

### Get User's Circles
```sql
SELECT c.*, cm.role, cm.joined_at
FROM circles c
JOIN circle_members cm ON c.id = cm.circle_id
WHERE cm.user_id = $user_id
  AND c.is_active = TRUE
ORDER BY cm.joined_at DESC;
```

### Get Circle Messages
```sql
SELECT m.*, u.username, u.avatar
FROM messages m
JOIN users u ON m.sender_id = u.id
WHERE m.circle_id = $circle_id
  AND m.is_deleted = FALSE
ORDER BY m.created_at DESC
LIMIT 50;
```

## Migration from MongoDB

If migrating from the existing MongoDB schema:

1. Export data from MongoDB
2. Transform ObjectIds to UUIDs
3. Convert GeoJSON to PostGIS geography
4. Import using the provided migration scripts

## Maintenance

### Auto-Expire Circles (Run periodically)
```sql
SELECT expire_old_circles();
```

### Clean Old Activity Logs (Run monthly)
```sql
DELETE FROM activity_log 
WHERE created_at < NOW() - INTERVAL '90 days';
```

### Vacuum and Analyze
```sql
VACUUM ANALYZE;
```

## Security Considerations

1. **Row Level Security (RLS)** - Implement in Supabase for multi-tenant security
2. **Indexes** - All foreign keys are indexed for performance
3. **Constraints** - CHECK constraints ensure data integrity
4. **Cascading Deletes** - Properly configured for data consistency

## Performance Tips

1. Use prepared statements to prevent SQL injection
2. Implement connection pooling
3. Use the provided indexes for queries
4. Consider partitioning `messages` and `activity_log` tables for large datasets
5. Use the views for complex aggregations

## Support

For issues or questions about the database schema, please refer to the main project documentation or contact the development team.

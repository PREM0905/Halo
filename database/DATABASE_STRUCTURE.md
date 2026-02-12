# Halo Database Structure

**Project ID:** `zndeldrivkvugliqduvz`

## 📊 Entity Relationship Diagram

```
┌─────────────────┐
│     USERS       │
│─────────────────│
│ id (PK)         │
│ username        │
│ email           │
│ avatar          │
│ bio             │
│ is_ghost_mode   │
│ last_location   │◄────────┐
│ created_at      │         │
└─────────────────┘         │
         │                  │
         │                  │
         ├──────────────────┼──────────────────┐
         │                  │                  │
         ▼                  ▼                  ▼
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│ USER_PROFILES   │  │    FOLLOWS      │  │  USER_BADGES    │
│─────────────────│  │─────────────────│  │─────────────────│
│ id (PK)         │  │ id (PK)         │  │ id (PK)         │
│ user_id (FK)    │  │ follower_id(FK) │  │ user_id (FK)    │
│ college_name    │  │ following_id(FK)│  │ badge_id (FK)   │
│ major           │  │ created_at      │  │ earned_at       │
│ interests[]     │  └─────────────────┘  └─────────────────┘
│ social_links    │                              │
└─────────────────┘                              │
                                                 ▼
                                        ┌─────────────────┐
                                        │     BADGES      │
                                        │─────────────────│
                                        │ id (PK)         │
                                        │ name            │
                                        │ description     │
                                        │ icon_url        │
                                        │ criteria        │
                                        └─────────────────┘

┌─────────────────┐
│    CIRCLES      │
│─────────────────│
│ id (PK)         │
│ name            │
│ description     │
│ creator_id (FK) │──────┐
│ location        │      │ (PostGIS Point)
│ location_name   │      │
│ category        │      │
│ vibe_tags[]     │      │
│ expires_at      │      │
│ is_active       │      │
└─────────────────┘      │
         │               │
         │               │
         ├───────────────┼──────────────────┐
         │               │                  │
         ▼               ▼                  ▼
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│ CIRCLE_MEMBERS  │  │   MESSAGES      │  │ SAVED_CIRCLES   │
│─────────────────│  │─────────────────│  │─────────────────│
│ id (PK)         │  │ id (PK)         │  │ id (PK)         │
│ circle_id (FK)  │  │ circle_id (FK)  │  │ user_id (FK)    │
│ user_id (FK)    │  │ sender_id (FK)  │  │ circle_id (FK)  │
│ role            │  │ content         │  │ saved_at        │
│ joined_at       │  │ message_type    │  └─────────────────┘
│ last_seen_at    │  │ visibility      │
└─────────────────┘  │ reply_to_id(FK) │
                     │ is_edited       │
                     │ is_deleted      │
                     └─────────────────┘
                              │
                              │
                              ▼
                     ┌─────────────────┐
                     │ MSG_REACTIONS   │
                     │─────────────────│
                     │ id (PK)         │
                     │ message_id (FK) │
                     │ user_id (FK)    │
                     │ emoji           │
                     │ created_at      │
                     └─────────────────┘

┌─────────────────┐
│  NOTIFICATIONS  │
│─────────────────│
│ id (PK)         │
│ user_id (FK)    │
│ type            │
│ title           │
│ message         │
│ data (JSONB)    │
│ is_read         │
│ created_at      │
└─────────────────┘

┌─────────────────┐
│ SCRAPBOOK_      │
│    ENTRIES      │
│─────────────────│
│ id (PK)         │
│ user_id (FK)    │
│ circle_id (FK)  │
│ title           │
│ content         │
│ media_urls[]    │
│ location        │
│ tags[]          │
│ mood            │
│ is_public       │
└─────────────────┘

┌─────────────────┐       ┌─────────────────┐
│    REPORTS      │       │ BLOCKED_USERS   │
│─────────────────│       │─────────────────│
│ id (PK)         │       │ id (PK)         │
│ reporter_id(FK) │       │ blocker_id (FK) │
│ reported_user   │       │ blocked_id (FK) │
│ reported_circle │       │ created_at      │
│ reported_msg    │       └─────────────────┘
│ reason          │
│ status          │
└─────────────────┘

┌─────────────────┐
│  ACTIVITY_LOG   │
│─────────────────│
│ id (PK)         │
│ user_id (FK)    │
│ activity_type   │
│ entity_type     │
│ entity_id       │
│ metadata (JSON) │
│ ip_address      │
│ created_at      │
└─────────────────┘
```

## 🔑 Key Relationships

### User Relationships
```
users (1) ──< (∞) user_profiles
users (1) ──< (∞) circles (as creator)
users (1) ──< (∞) circle_members
users (1) ──< (∞) messages (as sender)
users (1) ──< (∞) user_badges
users (1) ──< (∞) follows (as follower)
users (1) ──< (∞) follows (as following)
users (1) ──< (∞) saved_circles
users (1) ──< (∞) notifications
users (1) ──< (∞) scrapbook_entries
users (1) ──< (∞) blocked_users (as blocker)
users (1) ──< (∞) blocked_users (as blocked)
```

### Circle Relationships
```
circles (1) ──< (∞) circle_members
circles (1) ──< (∞) messages
circles (1) ──< (∞) saved_circles
circles (1) ──< (∞) scrapbook_entries
```

### Message Relationships
```
messages (1) ──< (∞) message_reactions
messages (1) ──< (∞) messages (as reply_to)
```

### Badge Relationships
```
badges (1) ──< (∞) user_badges
```

## 📋 Table Details

### Core Tables

#### users
**Purpose:** Core user accounts and authentication
**Key Features:**
- Geographic location tracking (PostGIS)
- Ghost mode for privacy
- Avatar and bio
- Timestamps for activity tracking

#### user_profiles
**Purpose:** Extended user information
**Key Features:**
- College/education info
- Interests array
- Social media links (JSONB)
- Privacy settings (JSONB)

#### circles
**Purpose:** Location-based temporary groups
**Key Features:**
- PostGIS location with spatial index
- Auto-expiration timestamp
- Category system (Study, Event, Chill, Food, etc.)
- Vibe tags array
- Radius in meters
- Active/inactive status

#### circle_members
**Purpose:** Many-to-many relationship between users and circles
**Key Features:**
- Role system (creator, admin, member)
- Join timestamp
- Last seen tracking
- Mute functionality

#### messages
**Purpose:** Chat messages within circles
**Key Features:**
- Multiple message types (text, image, video, poll, etc.)
- Visibility levels (public, inner_circle, private)
- Reply threading
- Edit/delete flags
- Metadata (JSONB) for rich content

#### message_reactions
**Purpose:** Emoji reactions on messages
**Key Features:**
- Emoji storage
- Unique constraint per user/message/emoji
- Timestamp tracking

### Social Tables

#### follows
**Purpose:** User following relationships
**Key Features:**
- Follower/following structure
- Self-follow prevention
- Timestamp tracking

#### badges
**Purpose:** Achievement system
**Key Features:**
- Name and description
- Icon URL
- Criteria (JSONB) for earning
- 6 pre-seeded badges

#### user_badges
**Purpose:** Track earned badges
**Key Features:**
- User-badge relationship
- Earned timestamp
- Unique constraint

#### saved_circles
**Purpose:** Bookmarked circles
**Key Features:**
- User-circle relationship
- Saved timestamp
- Quick access to favorites

### Content Tables

#### scrapbook_entries
**Purpose:** User memories and moments
**Key Features:**
- Optional circle association
- Media URLs array
- Location tracking
- Tags and mood
- Public/private visibility

#### notifications
**Purpose:** System notifications
**Key Features:**
- Multiple notification types
- Title and message
- Additional data (JSONB)
- Read/unread status
- Timestamp tracking

### Moderation Tables

#### reports
**Purpose:** Content and user reporting
**Key Features:**
- Can report users, circles, or messages
- Reason and description
- Status workflow (pending → reviewed → resolved/dismissed)
- Resolution timestamp

#### blocked_users
**Purpose:** User blocking functionality
**Key Features:**
- Blocker/blocked relationship
- Self-block prevention
- Timestamp tracking

#### activity_log
**Purpose:** Track user activities
**Key Features:**
- Activity type classification
- Entity tracking (type and ID)
- Metadata (JSONB)
- IP and user agent tracking
- Useful for analytics and debugging

## 🔍 Indexes

### Spatial Indexes (PostGIS)
```sql
idx_circles_location ON circles USING GIST(location)
```

### B-tree Indexes
```sql
idx_circles_expires_at ON circles(expires_at)
idx_circles_category ON circles(category)
idx_circles_creator_id ON circles(creator_id)
idx_circle_members_circle_id ON circle_members(circle_id)
idx_circle_members_user_id ON circle_members(user_id)
idx_messages_circle_id ON messages(circle_id)
idx_messages_sender_id ON messages(sender_id)
idx_messages_created_at ON messages(created_at DESC)
idx_message_reactions_message_id ON message_reactions(message_id)
idx_follows_follower_id ON follows(follower_id)
idx_follows_following_id ON follows(following_id)
idx_notifications_user_id ON notifications(user_id)
idx_notifications_is_read ON notifications(is_read)
idx_notifications_created_at ON notifications(created_at DESC)
idx_scrapbook_user_id ON scrapbook_entries(user_id)
idx_scrapbook_created_at ON scrapbook_entries(created_at DESC)
idx_saved_circles_user_id ON saved_circles(user_id)
idx_reports_status ON reports(status)
idx_reports_created_at ON reports(created_at DESC)
idx_blocked_users_blocker_id ON blocked_users(blocker_id)
idx_activity_log_user_id ON activity_log(user_id)
idx_activity_log_created_at ON activity_log(created_at DESC)
```

## 🔒 Row Level Security (RLS)

All tables have RLS enabled with policies for:
- **SELECT:** View permissions
- **INSERT:** Create permissions
- **UPDATE:** Modify permissions
- **DELETE:** Remove permissions

### Example Policies

**Users can view all profiles:**
```sql
CREATE POLICY "Users can view all profiles" ON users
    FOR SELECT USING (true);
```

**Users can update their own profile:**
```sql
CREATE POLICY "Users can update own profile" ON users
    FOR UPDATE USING (auth.uid() = id);
```

**Messages viewable by circle members:**
```sql
CREATE POLICY "Messages are viewable by circle members" ON messages
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM circle_members cm 
            WHERE cm.circle_id = messages.circle_id 
            AND cm.user_id = auth.uid()
        )
        AND is_deleted = false
    );
```

## ⚡ Triggers

### Auto-update timestamps
```sql
update_users_updated_at
update_user_profiles_updated_at
update_circles_updated_at
update_messages_updated_at
update_scrapbook_entries_updated_at
```

All trigger the `update_updated_at_column()` function on UPDATE.

## 🔄 Functions

### expire_old_circles()
```sql
CREATE OR REPLACE FUNCTION expire_old_circles()
RETURNS void AS $$
BEGIN
    UPDATE circles
    SET is_active = FALSE
    WHERE expires_at < NOW() AND is_active = TRUE;
END;
$$ LANGUAGE plpgsql;
```

## 📊 Data Flow Examples

### Creating a Circle
```
1. User creates circle → INSERT into circles
2. Auto-trigger → INSERT into circle_members (creator role)
3. Activity log → INSERT into activity_log
4. Nearby users → INSERT into notifications
```

### Sending a Message
```
1. User sends message → INSERT into messages
2. Realtime → Broadcast to circle subscribers
3. Unread count → Update circle_members.last_seen_at
4. Mentions → INSERT into notifications
```

### Earning a Badge
```
1. System checks criteria → Query activity_log/user stats
2. Badge earned → INSERT into user_badges
3. Notification → INSERT into notifications
4. Profile update → User stats recalculated
```

## 🎯 Common Query Patterns

### Find Nearby Circles
```sql
SELECT * FROM circles
WHERE ST_DWithin(
    location,
    ST_MakePoint($lng, $lat)::geography,
    $radius
)
AND is_active = TRUE
AND expires_at > NOW();
```

### Get User's Circles
```sql
SELECT c.* FROM circles c
JOIN circle_members cm ON c.id = cm.circle_id
WHERE cm.user_id = $user_id
AND c.is_active = TRUE;
```

### Get Circle Messages
```sql
SELECT m.*, u.username, u.avatar
FROM messages m
JOIN users u ON m.sender_id = u.id
WHERE m.circle_id = $circle_id
AND m.is_deleted = FALSE
ORDER BY m.created_at DESC;
```

## 📈 Scalability Considerations

- **Partitioning:** Consider partitioning `messages` and `activity_log` by date
- **Archiving:** Move old data to archive tables
- **Caching:** Use Redis for frequently accessed data
- **Read Replicas:** For analytics and reporting
- **Connection Pooling:** Use PgBouncer for connection management

## 🔧 Maintenance

### Daily
```sql
SELECT expire_old_circles();
```

### Weekly
```sql
VACUUM ANALYZE;
```

### Monthly
```sql
DELETE FROM activity_log WHERE created_at < NOW() - INTERVAL '90 days';
```

---

This structure supports a full-featured location-based social platform with real-time capabilities, geographic queries, and comprehensive user interactions.

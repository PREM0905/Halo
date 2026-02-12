-- ============================================
-- HALO PROJECT - COMMON QUERIES
-- Project ID: zndeldrivkvugliqduvz
-- ============================================

-- ============================================
-- USER QUERIES
-- ============================================

-- Get user profile with stats
SELECT 
    u.*,
    up.*,
    us.circles_created,
    us.circles_joined,
    us.messages_sent,
    us.following_count,
    us.followers_count,
    us.badges_count
FROM users u
LEFT JOIN user_profiles up ON u.id = up.user_id
LEFT JOIN user_stats us ON u.id = us.id
WHERE u.id = $user_id;

-- Get user's badges
SELECT b.*, ub.earned_at
FROM badges b
JOIN user_badges ub ON b.id = ub.badge_id
WHERE ub.user_id = $user_id
ORDER BY ub.earned_at DESC;

-- Get user's followers
SELECT u.id, u.username, u.avatar, f.created_at as followed_at
FROM follows f
JOIN users u ON f.follower_id = u.id
WHERE f.following_id = $user_id
ORDER BY f.created_at DESC;

-- Get users that a user is following
SELECT u.id, u.username, u.avatar, f.created_at as followed_at
FROM follows f
JOIN users u ON f.following_id = u.id
WHERE f.follower_id = $user_id
ORDER BY f.created_at DESC;

-- Check if user is following another user
SELECT EXISTS(
    SELECT 1 FROM follows 
    WHERE follower_id = $current_user_id 
    AND following_id = $target_user_id
) as is_following;

-- ============================================
-- CIRCLE QUERIES
-- ============================================

-- Find nearby active circles (within 5km)
SELECT 
    c.*,
    u.username as creator_username,
    u.avatar as creator_avatar,
    COUNT(DISTINCT cm.user_id) as member_count,
    ST_Distance(c.location, ST_MakePoint($longitude, $latitude)::geography) as distance_meters,
    EXISTS(
        SELECT 1 FROM circle_members cm2 
        WHERE cm2.circle_id = c.id 
        AND cm2.user_id = $current_user_id
    ) as is_member,
    EXISTS(
        SELECT 1 FROM saved_circles sc 
        WHERE sc.circle_id = c.id 
        AND sc.user_id = $current_user_id
    ) as is_saved
FROM circles c
JOIN users u ON c.creator_id = u.id
LEFT JOIN circle_members cm ON c.id = cm.circle_id
WHERE c.is_active = TRUE 
    AND c.expires_at > NOW()
    AND ST_DWithin(
        c.location, 
        ST_MakePoint($longitude, $latitude)::geography, 
        5000  -- 5km radius
    )
GROUP BY c.id, u.username, u.avatar
ORDER BY distance_meters ASC
LIMIT 50;

-- Get circle details with members
SELECT 
    c.*,
    u.username as creator_username,
    u.avatar as creator_avatar,
    COUNT(DISTINCT cm.user_id) as member_count,
    json_agg(
        json_build_object(
            'id', mu.id,
            'username', mu.username,
            'avatar', mu.avatar,
            'role', cm.role,
            'joined_at', cm.joined_at
        )
    ) as members
FROM circles c
JOIN users u ON c.creator_id = u.id
LEFT JOIN circle_members cm ON c.id = cm.circle_id
LEFT JOIN users mu ON cm.user_id = mu.id
WHERE c.id = $circle_id
GROUP BY c.id, u.username, u.avatar;

-- Get user's joined circles
SELECT 
    c.*,
    u.username as creator_username,
    u.avatar as creator_avatar,
    cm.role,
    cm.joined_at,
    COUNT(DISTINCT cm2.user_id) as member_count,
    (
        SELECT COUNT(*) 
        FROM messages m 
        WHERE m.circle_id = c.id 
        AND m.created_at > cm.last_seen_at
    ) as unread_count
FROM circles c
JOIN users u ON c.creator_id = u.id
JOIN circle_members cm ON c.id = cm.circle_id
LEFT JOIN circle_members cm2 ON c.id = cm2.circle_id
WHERE cm.user_id = $user_id
    AND c.is_active = TRUE
    AND c.expires_at > NOW()
GROUP BY c.id, u.username, u.avatar, cm.role, cm.joined_at, cm.last_seen_at
ORDER BY cm.joined_at DESC;

-- Get user's saved circles
SELECT 
    c.*,
    u.username as creator_username,
    u.avatar as creator_avatar,
    sc.saved_at,
    COUNT(DISTINCT cm.user_id) as member_count
FROM saved_circles sc
JOIN circles c ON sc.circle_id = c.id
JOIN users u ON c.creator_id = u.id
LEFT JOIN circle_members cm ON c.id = cm.circle_id
WHERE sc.user_id = $user_id
    AND c.is_active = TRUE
    AND c.expires_at > NOW()
GROUP BY c.id, u.username, u.avatar, sc.saved_at
ORDER BY sc.saved_at DESC;

-- Get circles by category
SELECT 
    c.*,
    u.username as creator_username,
    COUNT(DISTINCT cm.user_id) as member_count,
    ST_Distance(c.location, ST_MakePoint($longitude, $latitude)::geography) as distance_meters
FROM circles c
JOIN users u ON c.creator_id = u.id
LEFT JOIN circle_members cm ON c.id = cm.circle_id
WHERE c.is_active = TRUE 
    AND c.expires_at > NOW()
    AND c.category = $category
    AND ST_DWithin(
        c.location, 
        ST_MakePoint($longitude, $latitude)::geography, 
        10000  -- 10km radius
    )
GROUP BY c.id, u.username
ORDER BY distance_meters ASC;

-- ============================================
-- MESSAGE QUERIES
-- ============================================

-- Get circle messages with pagination
SELECT 
    m.*,
    u.username as sender_username,
    u.avatar as sender_avatar,
    (
        SELECT json_agg(
            json_build_object(
                'emoji', mr.emoji,
                'count', COUNT(*),
                'users', json_agg(mu.username)
            )
        )
        FROM message_reactions mr
        JOIN users mu ON mr.user_id = mu.id
        WHERE mr.message_id = m.id
        GROUP BY mr.emoji
    ) as reactions,
    CASE 
        WHEN m.reply_to_id IS NOT NULL THEN (
            SELECT json_build_object(
                'id', rm.id,
                'content', rm.content,
                'sender_username', ru.username
            )
            FROM messages rm
            JOIN users ru ON rm.sender_id = ru.id
            WHERE rm.id = m.reply_to_id
        )
        ELSE NULL
    END as reply_to
FROM messages m
JOIN users u ON m.sender_id = u.id
WHERE m.circle_id = $circle_id
    AND m.is_deleted = FALSE
ORDER BY m.created_at DESC
LIMIT 50 OFFSET $offset;

-- Get unread message count for a circle
SELECT COUNT(*) as unread_count
FROM messages m
WHERE m.circle_id = $circle_id
    AND m.created_at > (
        SELECT last_seen_at 
        FROM circle_members 
        WHERE circle_id = $circle_id 
        AND user_id = $user_id
    );

-- Search messages in a circle
SELECT 
    m.*,
    u.username as sender_username,
    u.avatar as sender_avatar,
    ts_rank(to_tsvector('english', m.content), plainto_tsquery('english', $search_query)) as rank
FROM messages m
JOIN users u ON m.sender_id = u.id
WHERE m.circle_id = $circle_id
    AND m.is_deleted = FALSE
    AND to_tsvector('english', m.content) @@ plainto_tsquery('english', $search_query)
ORDER BY rank DESC, m.created_at DESC
LIMIT 20;

-- ============================================
-- NOTIFICATION QUERIES
-- ============================================

-- Get user's notifications
SELECT *
FROM notifications
WHERE user_id = $user_id
ORDER BY created_at DESC
LIMIT 50;

-- Get unread notification count
SELECT COUNT(*) as unread_count
FROM notifications
WHERE user_id = $user_id
    AND is_read = FALSE;

-- Mark notifications as read
UPDATE notifications
SET is_read = TRUE
WHERE user_id = $user_id
    AND id = ANY($notification_ids);

-- ============================================
-- SCRAPBOOK QUERIES
-- ============================================

-- Get user's scrapbook entries
SELECT 
    se.*,
    c.name as circle_name,
    ST_X(se.location::geometry) as longitude,
    ST_Y(se.location::geometry) as latitude
FROM scrapbook_entries se
LEFT JOIN circles c ON se.circle_id = c.id
WHERE se.user_id = $user_id
ORDER BY se.created_at DESC
LIMIT 50;

-- Get public scrapbook entries from followed users
SELECT 
    se.*,
    u.username,
    u.avatar,
    c.name as circle_name
FROM scrapbook_entries se
JOIN users u ON se.user_id = u.id
LEFT JOIN circles c ON se.circle_id = c.id
WHERE se.is_public = TRUE
    AND se.user_id IN (
        SELECT following_id 
        FROM follows 
        WHERE follower_id = $current_user_id
    )
ORDER BY se.created_at DESC
LIMIT 50;

-- ============================================
-- ANALYTICS QUERIES
-- ============================================

-- Get user activity summary
SELECT 
    DATE(created_at) as date,
    COUNT(*) as activity_count,
    activity_type
FROM activity_log
WHERE user_id = $user_id
    AND created_at > NOW() - INTERVAL '30 days'
GROUP BY DATE(created_at), activity_type
ORDER BY date DESC;

-- Get popular circles (most members)
SELECT 
    c.*,
    u.username as creator_username,
    COUNT(cm.user_id) as member_count
FROM circles c
JOIN users u ON c.creator_id = u.id
JOIN circle_members cm ON c.id = cm.circle_id
WHERE c.is_active = TRUE
    AND c.expires_at > NOW()
GROUP BY c.id, u.username
ORDER BY member_count DESC
LIMIT 10;

-- Get trending categories
SELECT 
    category,
    COUNT(*) as circle_count,
    COUNT(DISTINCT cm.user_id) as total_members
FROM circles c
LEFT JOIN circle_members cm ON c.id = cm.circle_id
WHERE c.is_active = TRUE
    AND c.expires_at > NOW()
    AND c.created_at > NOW() - INTERVAL '7 days'
GROUP BY category
ORDER BY circle_count DESC;

-- ============================================
-- MODERATION QUERIES
-- ============================================

-- Get pending reports
SELECT 
    r.*,
    u1.username as reporter_username,
    u2.username as reported_username
FROM reports r
JOIN users u1 ON r.reporter_id = u1.id
LEFT JOIN users u2 ON r.reported_user_id = u2.id
WHERE r.status = 'pending'
ORDER BY r.created_at DESC;

-- Get blocked users for a user
SELECT u.*
FROM blocked_users bu
JOIN users u ON bu.blocked_id = u.id
WHERE bu.blocker_id = $user_id;

-- ============================================
-- MAINTENANCE QUERIES
-- ============================================

-- Expire old circles
UPDATE circles
SET is_active = FALSE
WHERE expires_at < NOW() 
    AND is_active = TRUE;

-- Clean up old activity logs (older than 90 days)
DELETE FROM activity_log
WHERE created_at < NOW() - INTERVAL '90 days';

-- Get database statistics
SELECT 
    schemaname,
    tablename,
    pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size,
    n_live_tup as row_count
FROM pg_stat_user_tables
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;

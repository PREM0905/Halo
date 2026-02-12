-- ============================================
-- HALO PROJECT DATABASE SCHEMA
-- Project ID: zndeldrivkvugliqduvz
-- Project Name: Halo
-- ============================================

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";

-- ============================================
-- USERS TABLE
-- ============================================
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    username VARCHAR(255) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255),
    avatar TEXT,
    bio TEXT,
    phone_number VARCHAR(20),
    date_of_birth DATE,
    is_ghost_mode BOOLEAN DEFAULT FALSE,
    is_verified BOOLEAN DEFAULT FALSE,
    last_location GEOGRAPHY(POINT, 4326),
    last_active_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- USER PROFILES TABLE
-- ============================================
CREATE TABLE user_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    college_name VARCHAR(255),
    graduation_year INTEGER,
    major VARCHAR(255),
    interests TEXT[],
    social_links JSONB,
    privacy_settings JSONB DEFAULT '{"profile_visibility": "public", "location_sharing": true}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id)
);

-- ============================================
-- BADGES TABLE
-- ============================================
CREATE TABLE badges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    icon_url TEXT,
    criteria JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- USER BADGES TABLE (Many-to-Many)
-- ============================================
CREATE TABLE user_badges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    badge_id UUID NOT NULL REFERENCES badges(id) ON DELETE CASCADE,
    earned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, badge_id)
);

-- ============================================
-- CIRCLES TABLE (Halos/Groups)
-- ============================================
CREATE TABLE circles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    creator_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    location GEOGRAPHY(POINT, 4326) NOT NULL,
    location_name VARCHAR(255),
    radius INTEGER DEFAULT 100, -- in meters
    category VARCHAR(50) DEFAULT 'Chill' CHECK (category IN ('Study', 'Event', 'Chill', 'Food', 'Sports', 'Gaming', 'Music', 'Other')),
    template VARCHAR(50),
    vibe_tags TEXT[],
    max_members INTEGER DEFAULT 50,
    is_private BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create spatial index for circles
CREATE INDEX idx_circles_location ON circles USING GIST(location);
CREATE INDEX idx_circles_expires_at ON circles(expires_at);
CREATE INDEX idx_circles_category ON circles(category);
CREATE INDEX idx_circles_creator_id ON circles(creator_id);

-- ============================================
-- CIRCLE MEMBERS TABLE
-- ============================================
CREATE TABLE circle_members (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    circle_id UUID NOT NULL REFERENCES circles(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role VARCHAR(50) DEFAULT 'member' CHECK (role IN ('creator', 'admin', 'member')),
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_seen_at TIMESTAMP WITH TIME ZONE,
    is_muted BOOLEAN DEFAULT FALSE,
    UNIQUE(circle_id, user_id)
);

CREATE INDEX idx_circle_members_circle_id ON circle_members(circle_id);
CREATE INDEX idx_circle_members_user_id ON circle_members(user_id);

-- ============================================
-- MESSAGES TABLE
-- ============================================
CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    circle_id UUID NOT NULL REFERENCES circles(id) ON DELETE CASCADE,
    sender_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    message_type VARCHAR(50) DEFAULT 'text' CHECK (message_type IN ('text', 'image', 'video', 'audio', 'vibe_card', 'poll', 'location', 'link')),
    visibility VARCHAR(50) DEFAULT 'public' CHECK (visibility IN ('public', 'inner_circle', 'private')),
    metadata JSONB,
    reply_to_id UUID REFERENCES messages(id) ON DELETE SET NULL,
    is_edited BOOLEAN DEFAULT FALSE,
    is_deleted BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_messages_circle_id ON messages(circle_id);
CREATE INDEX idx_messages_sender_id ON messages(sender_id);
CREATE INDEX idx_messages_created_at ON messages(created_at DESC);

-- ============================================
-- MESSAGE REACTIONS TABLE
-- ============================================
CREATE TABLE message_reactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    message_id UUID NOT NULL REFERENCES messages(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    emoji VARCHAR(10) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(message_id, user_id, emoji)
);

CREATE INDEX idx_message_reactions_message_id ON message_reactions(message_id);

-- ============================================
-- SAVED CIRCLES TABLE
-- ============================================
CREATE TABLE saved_circles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    circle_id UUID NOT NULL REFERENCES circles(id) ON DELETE CASCADE,
    saved_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, circle_id)
);

CREATE INDEX idx_saved_circles_user_id ON saved_circles(user_id);

-- ============================================
-- FOLLOWS TABLE (User Following)
-- ============================================
CREATE TABLE follows (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    follower_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    following_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(follower_id, following_id),
    CHECK (follower_id != following_id)
);

CREATE INDEX idx_follows_follower_id ON follows(follower_id);
CREATE INDEX idx_follows_following_id ON follows(following_id);

-- ============================================
-- NOTIFICATIONS TABLE
-- ============================================
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL CHECK (type IN ('circle_invite', 'new_message', 'new_follower', 'badge_earned', 'circle_expiring', 'mention', 'reaction')),
    title VARCHAR(255) NOT NULL,
    message TEXT,
    data JSONB,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_is_read ON notifications(is_read);
CREATE INDEX idx_notifications_created_at ON notifications(created_at DESC);

-- ============================================
-- SCRAPBOOK ENTRIES TABLE
-- ============================================
CREATE TABLE scrapbook_entries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    circle_id UUID REFERENCES circles(id) ON DELETE SET NULL,
    title VARCHAR(255),
    content TEXT,
    media_urls TEXT[],
    location GEOGRAPHY(POINT, 4326),
    location_name VARCHAR(255),
    tags TEXT[],
    mood VARCHAR(50),
    is_public BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_scrapbook_user_id ON scrapbook_entries(user_id);
CREATE INDEX idx_scrapbook_created_at ON scrapbook_entries(created_at DESC);

-- ============================================
-- REPORTS TABLE (User/Content Reporting)
-- ============================================
CREATE TABLE reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    reporter_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    reported_user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    reported_circle_id UUID REFERENCES circles(id) ON DELETE CASCADE,
    reported_message_id UUID REFERENCES messages(id) ON DELETE CASCADE,
    reason VARCHAR(100) NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'resolved', 'dismissed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    resolved_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX idx_reports_status ON reports(status);
CREATE INDEX idx_reports_created_at ON reports(created_at DESC);

-- ============================================
-- BLOCKED USERS TABLE
-- ============================================
CREATE TABLE blocked_users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    blocker_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    blocked_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(blocker_id, blocked_id),
    CHECK (blocker_id != blocked_id)
);

CREATE INDEX idx_blocked_users_blocker_id ON blocked_users(blocker_id);

-- ============================================
-- ACTIVITY LOG TABLE
-- ============================================
CREATE TABLE activity_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    activity_type VARCHAR(100) NOT NULL,
    entity_type VARCHAR(50),
    entity_id UUID,
    metadata JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_activity_log_user_id ON activity_log(user_id);
CREATE INDEX idx_activity_log_created_at ON activity_log(created_at DESC);

-- ============================================
-- TRIGGERS FOR UPDATED_AT
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_profiles_updated_at BEFORE UPDATE ON user_profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_circles_updated_at BEFORE UPDATE ON circles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_messages_updated_at BEFORE UPDATE ON messages
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_scrapbook_entries_updated_at BEFORE UPDATE ON scrapbook_entries
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- FUNCTION TO AUTO-EXPIRE CIRCLES
-- ============================================
CREATE OR REPLACE FUNCTION expire_old_circles()
RETURNS void AS $$
BEGIN
    UPDATE circles
    SET is_active = FALSE
    WHERE expires_at < NOW() AND is_active = TRUE;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- VIEWS
-- ============================================

-- View for active circles with member count
CREATE OR REPLACE VIEW active_circles_with_stats AS
SELECT 
    c.*,
    COUNT(DISTINCT cm.user_id) as member_count,
    u.username as creator_username,
    u.avatar as creator_avatar
FROM circles c
LEFT JOIN circle_members cm ON c.id = cm.circle_id
LEFT JOIN users u ON c.creator_id = u.id
WHERE c.is_active = TRUE AND c.expires_at > NOW()
GROUP BY c.id, u.username, u.avatar;

-- View for user statistics
CREATE OR REPLACE VIEW user_stats AS
SELECT 
    u.id,
    u.username,
    u.email,
    u.avatar,
    COUNT(DISTINCT c.id) as circles_created,
    COUNT(DISTINCT cm.circle_id) as circles_joined,
    COUNT(DISTINCT m.id) as messages_sent,
    COUNT(DISTINCT f1.following_id) as following_count,
    COUNT(DISTINCT f2.follower_id) as followers_count,
    COUNT(DISTINCT ub.badge_id) as badges_count
FROM users u
LEFT JOIN circles c ON u.id = c.creator_id
LEFT JOIN circle_members cm ON u.id = cm.user_id
LEFT JOIN messages m ON u.id = m.sender_id
LEFT JOIN follows f1 ON u.id = f1.follower_id
LEFT JOIN follows f2 ON u.id = f2.following_id
LEFT JOIN user_badges ub ON u.id = ub.user_id
GROUP BY u.id;

-- ============================================
-- SEED DATA FOR BADGES
-- ============================================
INSERT INTO badges (name, description, icon_url, criteria) VALUES
('Early Adopter', 'One of the first users of Halo', '/badges/early-adopter.svg', '{"type": "signup_date", "before": "2026-03-01"}'::jsonb),
('Social Butterfly', 'Joined 10+ circles', '/badges/social-butterfly.svg', '{"type": "circles_joined", "count": 10}'::jsonb),
('Circle Creator', 'Created 5+ circles', '/badges/circle-creator.svg', '{"type": "circles_created", "count": 5}'::jsonb),
('Chatterbox', 'Sent 100+ messages', '/badges/chatterbox.svg', '{"type": "messages_sent", "count": 100}'::jsonb),
('Night Owl', 'Active after midnight', '/badges/night-owl.svg', '{"type": "activity_time", "after": "00:00"}'::jsonb),
('Explorer', 'Visited 5+ different locations', '/badges/explorer.svg', '{"type": "locations_visited", "count": 5}'::jsonb);

-- ============================================
-- COMMENTS
-- ============================================
COMMENT ON TABLE users IS 'Core user accounts and authentication';
COMMENT ON TABLE circles IS 'Location-based temporary groups (Halos)';
COMMENT ON TABLE messages IS 'Messages sent within circles';
COMMENT ON TABLE notifications IS 'User notifications for various events';
COMMENT ON TABLE scrapbook_entries IS 'User memory entries and moments';
COMMENT ON COLUMN circles.expires_at IS 'Timestamp when the circle automatically expires';
COMMENT ON COLUMN users.is_ghost_mode IS 'When true, user location is hidden from others';

-- ============================================
-- HALO PROJECT - SEED DATA
-- Project ID: zndeldrivkvugliqduvz
-- ============================================

-- Clear existing data (be careful in production!)
-- TRUNCATE TABLE activity_log, blocked_users, reports, scrapbook_entries, 
--   notifications, saved_circles, message_reactions, messages, circle_members, 
--   circles, user_badges, user_profiles, follows, users, badges 
-- CASCADE;

-- ============================================
-- SAMPLE USERS
-- ============================================
INSERT INTO users (id, username, email, avatar, bio, is_ghost_mode, last_location, created_at) VALUES
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'alex_chen', 'alex@example.com', 'https://i.pravatar.cc/150?img=1', 'Coffee enthusiast ☕ | Always down for spontaneous adventures', false, ST_SetSRID(ST_MakePoint(-122.4194, 37.7749), 4326)::geography, NOW() - INTERVAL '30 days'),
('b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'sarah_j', 'sarah@example.com', 'https://i.pravatar.cc/150?img=2', 'CS major 💻 | Study group organizer', false, ST_SetSRID(ST_MakePoint(-122.4184, 37.7739), 4326)::geography, NOW() - INTERVAL '25 days'),
('c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'mike_wilson', 'mike@example.com', 'https://i.pravatar.cc/150?img=3', 'Foodie 🍕 | Let''s find the best spots in town', false, ST_SetSRID(ST_MakePoint(-122.4204, 37.7759), 4326)::geography, NOW() - INTERVAL '20 days'),
('d3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', 'emma_davis', 'emma@example.com', 'https://i.pravatar.cc/150?img=4', 'Art student 🎨 | Music lover', false, ST_SetSRID(ST_MakePoint(-122.4174, 37.7729), 4326)::geography, NOW() - INTERVAL '15 days'),
('e4eebc99-9c0b-4ef8-bb6d-6bb9bd380a55', 'james_brown', 'james@example.com', 'https://i.pravatar.cc/150?img=5', 'Basketball player 🏀 | Gym rat', false, ST_SetSRID(ST_MakePoint(-122.4214, 37.7769), 4326)::geography, NOW() - INTERVAL '10 days');

-- ============================================
-- USER PROFILES
-- ============================================
INSERT INTO user_profiles (user_id, college_name, graduation_year, major, interests, social_links) VALUES
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'Stanford University', 2026, 'Computer Science', ARRAY['coding', 'coffee', 'hiking', 'photography'], '{"instagram": "@alex_chen", "twitter": "@alexc"}'::jsonb),
('b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'UC Berkeley', 2025, 'Computer Science', ARRAY['algorithms', 'machine learning', 'reading', 'yoga'], '{"linkedin": "sarah-johnson", "github": "sarahj"}'::jsonb),
('c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'San Francisco State', 2026, 'Business', ARRAY['food', 'travel', 'cooking', 'music'], '{"instagram": "@mike_eats"}'::jsonb),
('d3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', 'California College of the Arts', 2027, 'Fine Arts', ARRAY['painting', 'music', 'concerts', 'vintage fashion'], '{"instagram": "@emma.art", "spotify": "emma_davis"}'::jsonb),
('e4eebc99-9c0b-4ef8-bb6d-6bb9bd380a55', 'University of San Francisco', 2025, 'Sports Management', ARRAY['basketball', 'fitness', 'gaming', 'sports'], '{"instagram": "@jbrown_hoops"}'::jsonb);

-- ============================================
-- FOLLOWS (Social Connections)
-- ============================================
INSERT INTO follows (follower_id, following_id) VALUES
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22'),
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33'),
('b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'd3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44'),
('c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'),
('d3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', 'e4eebc99-9c0b-4ef8-bb6d-6bb9bd380a55'),
('e4eebc99-9c0b-4ef8-bb6d-6bb9bd380a55', 'd3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44');

-- ============================================
-- CIRCLES (Active Halos)
-- ============================================
INSERT INTO circles (id, name, description, creator_id, location, location_name, radius, category, vibe_tags, max_members, expires_at) VALUES
('f5eebc99-9c0b-4ef8-bb6d-6bb9bd380a66', 'Late Night Study Session', 'Cramming for finals together! Bring your laptop and good vibes', 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', ST_SetSRID(ST_MakePoint(-122.4194, 37.7749), 4326)::geography, 'Main Library', 50, 'Study', ARRAY['focused', 'quiet', 'productive'], 20, NOW() + INTERVAL '4 hours'),
('g6eebc99-9c0b-4ef8-bb6d-6bb9bd380a77', 'Coffee & Chat', 'Grabbing coffee at Blue Bottle, join us!', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', ST_SetSRID(ST_MakePoint(-122.4184, 37.7739), 4326)::geography, 'Blue Bottle Coffee', 30, 'Chill', ARRAY['casual', 'friendly', 'coffee'], 10, NOW() + INTERVAL '2 hours'),
('h7eebc99-9c0b-4ef8-bb6d-6bb9bd380a88', 'Pickup Basketball', 'Need 2 more for a full court game 🏀', 'e4eebc99-9c0b-4ef8-bb6d-6bb9bd380a55', ST_SetSRID(ST_MakePoint(-122.4204, 37.7759), 4326)::geography, 'Golden Gate Park Courts', 100, 'Sports', ARRAY['active', 'competitive', 'fun'], 10, NOW() + INTERVAL '3 hours'),
('i8eebc99-9c0b-4ef8-bb6d-6bb9bd380a99', 'Taco Tuesday 🌮', 'Best tacos in the mission! Let''s eat', 'c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', ST_SetSRID(ST_MakePoint(-122.4174, 37.7729), 4326)::geography, 'La Taqueria', 25, 'Food', ARRAY['tacos', 'social', 'delicious'], 15, NOW() + INTERVAL '1 hour'),
('j9eebc99-9c0b-4ef8-bb6d-6bb9bd380aaa', 'Art Gallery Opening', 'New exhibit opening tonight! Free wine and cheese', 'd3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', ST_SetSRID(ST_MakePoint(-122.4214, 37.7769), 4326)::geography, 'SFMOMA', 75, 'Event', ARRAY['art', 'culture', 'networking'], 50, NOW() + INTERVAL '5 hours');

-- ============================================
-- CIRCLE MEMBERS
-- ============================================
INSERT INTO circle_members (circle_id, user_id, role, joined_at) VALUES
-- Late Night Study Session
('f5eebc99-9c0b-4ef8-bb6d-6bb9bd380a66', 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'creator', NOW() - INTERVAL '30 minutes'),
('f5eebc99-9c0b-4ef8-bb6d-6bb9bd380a66', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'member', NOW() - INTERVAL '25 minutes'),
('f5eebc99-9c0b-4ef8-bb6d-6bb9bd380a66', 'd3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', 'member', NOW() - INTERVAL '20 minutes'),
-- Coffee & Chat
('g6eebc99-9c0b-4ef8-bb6d-6bb9bd380a77', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'creator', NOW() - INTERVAL '15 minutes'),
('g6eebc99-9c0b-4ef8-bb6d-6bb9bd380a77', 'c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'member', NOW() - INTERVAL '10 minutes'),
-- Pickup Basketball
('h7eebc99-9c0b-4ef8-bb6d-6bb9bd380a88', 'e4eebc99-9c0b-4ef8-bb6d-6bb9bd380a55', 'creator', NOW() - INTERVAL '45 minutes'),
('h7eebc99-9c0b-4ef8-bb6d-6bb9bd380a88', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'member', NOW() - INTERVAL '40 minutes'),
('h7eebc99-9c0b-4ef8-bb6d-6bb9bd380a88', 'c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'member', NOW() - INTERVAL '35 minutes'),
-- Taco Tuesday
('i8eebc99-9c0b-4ef8-bb6d-6bb9bd380a99', 'c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'creator', NOW() - INTERVAL '20 minutes'),
('i8eebc99-9c0b-4ef8-bb6d-6bb9bd380a99', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'member', NOW() - INTERVAL '18 minutes'),
('i8eebc99-9c0b-4ef8-bb6d-6bb9bd380a99', 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'member', NOW() - INTERVAL '15 minutes'),
('i8eebc99-9c0b-4ef8-bb6d-6bb9bd380a99', 'e4eebc99-9c0b-4ef8-bb6d-6bb9bd380a55', 'member', NOW() - INTERVAL '12 minutes'),
-- Art Gallery Opening
('j9eebc99-9c0b-4ef8-bb6d-6bb9bd380aaa', 'd3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', 'creator', NOW() - INTERVAL '60 minutes'),
('j9eebc99-9c0b-4ef8-bb6d-6bb9bd380aaa', 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'member', NOW() - INTERVAL '55 minutes');

-- ============================================
-- MESSAGES
-- ============================================
INSERT INTO messages (circle_id, sender_id, content, message_type, visibility, created_at) VALUES
-- Late Night Study Session messages
('f5eebc99-9c0b-4ef8-bb6d-6bb9bd380a66', 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'Hey everyone! I''ll be at the 3rd floor, near the windows', 'text', 'public', NOW() - INTERVAL '25 minutes'),
('f5eebc99-9c0b-4ef8-bb6d-6bb9bd380a66', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'Perfect! On my way with coffee ☕', 'text', 'public', NOW() - INTERVAL '24 minutes'),
('f5eebc99-9c0b-4ef8-bb6d-6bb9bd380a66', 'd3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', 'Can someone help me with calculus? 😅', 'text', 'public', NOW() - INTERVAL '20 minutes'),
-- Coffee & Chat messages
('g6eebc99-9c0b-4ef8-bb6d-6bb9bd380a77', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'Just ordered! Anyone want anything?', 'text', 'public', NOW() - INTERVAL '12 minutes'),
('g6eebc99-9c0b-4ef8-bb6d-6bb9bd380a77', 'c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'I''ll take a cappuccino!', 'text', 'public', NOW() - INTERVAL '11 minutes'),
-- Pickup Basketball messages
('h7eebc99-9c0b-4ef8-bb6d-6bb9bd380a88', 'e4eebc99-9c0b-4ef8-bb6d-6bb9bd380a55', 'Court 2 is open! Let''s go', 'text', 'public', NOW() - INTERVAL '40 minutes'),
('h7eebc99-9c0b-4ef8-bb6d-6bb9bd380a88', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'Be there in 5!', 'text', 'public', NOW() - INTERVAL '38 minutes'),
-- Taco Tuesday messages
('i8eebc99-9c0b-4ef8-bb6d-6bb9bd380a99', 'c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'This place has the BEST carnitas 🌮', 'text', 'public', NOW() - INTERVAL '18 minutes'),
('i8eebc99-9c0b-4ef8-bb6d-6bb9bd380a99', 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'I''m getting 3 tacos, who''s with me?', 'text', 'public', NOW() - INTERVAL '16 minutes'),
('i8eebc99-9c0b-4ef8-bb6d-6bb9bd380a99', 'e4eebc99-9c0b-4ef8-bb6d-6bb9bd380a55', 'Make that 4! 😂', 'text', 'public', NOW() - INTERVAL '15 minutes');

-- ============================================
-- MESSAGE REACTIONS
-- ============================================
INSERT INTO message_reactions (message_id, user_id, emoji) 
SELECT m.id, 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', '👍'
FROM messages m WHERE m.content LIKE '%calculus%';

INSERT INTO message_reactions (message_id, user_id, emoji) 
SELECT m.id, 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', '😂'
FROM messages m WHERE m.content LIKE '%4!%';

-- ============================================
-- SAVED CIRCLES
-- ============================================
INSERT INTO saved_circles (user_id, circle_id) VALUES
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'f5eebc99-9c0b-4ef8-bb6d-6bb9bd380a66'),
('b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'j9eebc99-9c0b-4ef8-bb6d-6bb9bd380aaa');

-- ============================================
-- USER BADGES (Award some badges)
-- ============================================
INSERT INTO user_badges (user_id, badge_id, earned_at)
SELECT 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', id, NOW() - INTERVAL '10 days'
FROM badges WHERE name = 'Early Adopter';

INSERT INTO user_badges (user_id, badge_id, earned_at)
SELECT 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', id, NOW() - INTERVAL '5 days'
FROM badges WHERE name = 'Social Butterfly';

INSERT INTO user_badges (user_id, badge_id, earned_at)
SELECT 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', id, NOW() - INTERVAL '8 days'
FROM badges WHERE name = 'Early Adopter';

-- ============================================
-- SCRAPBOOK ENTRIES
-- ============================================
INSERT INTO scrapbook_entries (user_id, circle_id, title, content, location, location_name, tags, mood, is_public) VALUES
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'g6eebc99-9c0b-4ef8-bb6d-6bb9bd380a77', 'Perfect Coffee Morning', 'Found my new favorite spot! The vibes here are immaculate ✨', ST_SetSRID(ST_MakePoint(-122.4184, 37.7739), 4326)::geography, 'Blue Bottle Coffee', ARRAY['coffee', 'morning', 'vibes'], 'happy', true),
('d3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', 'j9eebc99-9c0b-4ef8-bb6d-6bb9bd380aaa', 'Amazing Art Night', 'The new exhibit was mind-blowing! Met so many cool people', ST_SetSRID(ST_MakePoint(-122.4214, 37.7769), 4326)::geography, 'SFMOMA', ARRAY['art', 'culture', 'inspiration'], 'inspired', true),
('e4eebc99-9c0b-4ef8-bb6d-6bb9bd380a55', 'h7eebc99-9c0b-4ef8-bb6d-6bb9bd380a88', 'Epic Basketball Game', 'We won by 2 points in the last second! What a game 🏀', ST_SetSRID(ST_MakePoint(-122.4204, 37.7759), 4326)::geography, 'Golden Gate Park', ARRAY['basketball', 'sports', 'victory'], 'excited', true);

-- ============================================
-- NOTIFICATIONS
-- ============================================
INSERT INTO notifications (user_id, type, title, message, data, is_read) VALUES
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'new_follower', 'New Follower', 'sarah_j started following you', '{"follower_id": "b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22"}'::jsonb, false),
('b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'new_message', 'New Message', 'alex_chen sent a message in Late Night Study Session', '{"circle_id": "f5eebc99-9c0b-4ef8-bb6d-6bb9bd380a66"}'::jsonb, false),
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'badge_earned', 'Badge Earned!', 'You earned the Social Butterfly badge!', '{"badge_id": "social_butterfly"}'::jsonb, false),
('d3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', 'circle_invite', 'Circle Invitation', 'You were invited to Late Night Study Session', '{"circle_id": "f5eebc99-9c0b-4ef8-bb6d-6bb9bd380a66"}'::jsonb, true);

-- ============================================
-- ACTIVITY LOG
-- ============================================
INSERT INTO activity_log (user_id, activity_type, entity_type, entity_id, metadata) VALUES
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'circle_joined', 'circle', 'f5eebc99-9c0b-4ef8-bb6d-6bb9bd380a66', '{"circle_name": "Late Night Study Session"}'::jsonb),
('b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'circle_created', 'circle', 'f5eebc99-9c0b-4ef8-bb6d-6bb9bd380a66', '{"circle_name": "Late Night Study Session"}'::jsonb),
('c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'message_sent', 'message', NULL, '{"circle_id": "g6eebc99-9c0b-4ef8-bb6d-6bb9bd380a77"}'::jsonb),
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'user_followed', 'user', 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', '{"followed_username": "sarah_j"}'::jsonb);

-- ============================================
-- VERIFICATION
-- ============================================
-- Check row counts
SELECT 'users' as table_name, COUNT(*) as count FROM users
UNION ALL
SELECT 'circles', COUNT(*) FROM circles
UNION ALL
SELECT 'messages', COUNT(*) FROM messages
UNION ALL
SELECT 'circle_members', COUNT(*) FROM circle_members
UNION ALL
SELECT 'follows', COUNT(*) FROM follows
UNION ALL
SELECT 'badges', COUNT(*) FROM badges
UNION ALL
SELECT 'notifications', COUNT(*) FROM notifications
UNION ALL
SELECT 'scrapbook_entries', COUNT(*) FROM scrapbook_entries;

-- Test the views
SELECT * FROM active_circles_with_stats;
SELECT * FROM user_stats LIMIT 5;

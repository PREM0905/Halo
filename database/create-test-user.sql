-- ============================================
-- TEST USER FOR HALO DEVELOPMENT
-- Run this in Supabase SQL Editor
-- ============================================

-- First ensure the users table has all required columns
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_location GEOGRAPHY(POINT, 4326);
ALTER TABLE users ADD COLUMN IF NOT EXISTS auth_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;

-- Insert test user directly into users table
INSERT INTO users (
    id, 
    username, 
    email, 
    avatar, 
    bio,
    is_ghost_mode,
    last_location,
    created_at,
    updated_at
) VALUES (
    '12345678-1234-1234-1234-123456789012',
    'test_dev_user',
    'test@halodev.com',
    'https://i.pravatar.cc/150?img=1',
    '🧪 Test user for development - Full access to all features',
    false,
    ST_SetSRID(ST_MakePoint(-122.4194, 37.7749), 4326)::geography,
    NOW(),
    NOW()
) ON CONFLICT (username) DO UPDATE SET
    email = EXCLUDED.email,
    updated_at = NOW();

-- Insert test user profile
INSERT INTO user_profiles (
    user_id,
    college_name,
    graduation_year,
    major,
    interests,
    social_links,
    created_at,
    updated_at
) VALUES (
    '12345678-1234-1234-1234-123456789012',
    'Dev University',
    2024,
    'Computer Science',
    ARRAY['testing', 'development', 'debugging', 'halo'],
    '{"github": "testuser", "twitter": "@testuser"}'::jsonb,
    NOW(),
    NOW()
) ON CONFLICT (user_id) DO UPDATE SET
    updated_at = NOW();

-- Verify the test user was created
SELECT 
    id,
    username,
    email,
    avatar,
    bio,
    created_at
FROM users 
WHERE username = 'test_dev_user';
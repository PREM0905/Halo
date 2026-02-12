-- Test Login Setup
-- Run this in Supabase SQL Editor to create a test user

-- 1. Check if test user already exists
SELECT id, email, confirmed_at 
FROM auth.users 
WHERE email = 'test@example.com';

-- 2. If user doesn't exist, create one manually
-- Note: This creates a user in auth.users table
-- You'll need to set password via Supabase Dashboard or use signUp in app

-- 3. Check if user profile exists
SELECT id, username, email, auth_id, created_at
FROM users
WHERE email = 'test@example.com';

-- 4. If profile doesn't exist, create it manually
INSERT INTO users (id, auth_id, username, email, avatar, created_at, updated_at)
SELECT 
    au.id,
    au.id,
    'testuser',
    'test@example.com',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=testuser',
    NOW(),
    NOW()
FROM auth.users au
WHERE au.email = 'test@example.com'
AND NOT EXISTS (SELECT 1 FROM users WHERE email = 'test@example.com')
RETURNING *;

-- 5. Verify everything is set up
SELECT 
    au.id as auth_id,
    au.email as auth_email,
    au.confirmed_at,
    u.id as user_id,
    u.username,
    u.auth_id as user_auth_id
FROM auth.users au
LEFT JOIN users u ON u.auth_id = au.id
WHERE au.email = 'test@example.com';

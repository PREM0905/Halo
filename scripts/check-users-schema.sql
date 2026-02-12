-- ============================================
-- DIAGNOSTIC: Check Users Table Schema
-- Run this in Supabase SQL Editor to see actual columns
-- ============================================

-- Get all columns in users table with their data types
SELECT 
    column_name, 
    data_type,
    is_nullable,
    column_default
FROM information_schema.columns 
WHERE table_schema = 'public' 
  AND table_name = 'users'
ORDER BY ordinal_position;

-- Check if users table exists
SELECT EXISTS (
    SELECT FROM information_schema.tables 
    WHERE table_schema = 'public' 
    AND table_name = 'users'
) AS users_table_exists;

-- Show a sample user row (if any exist)
SELECT * FROM users LIMIT 1;

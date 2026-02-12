-- ============================================
-- OPTIONAL: Add Extended User Profile Columns
-- ============================================
-- Run this ONLY if you need location-based features,
-- verification badges, ghost mode, etc.
--
-- This script is IDEMPOTENT (safe to run multiple times)
-- ============================================

-- Add optional user columns (only if they don't exist)
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS phone_number VARCHAR(20);

ALTER TABLE users 
ADD COLUMN IF NOT EXISTS date_of_birth DATE;

ALTER TABLE users 
ADD COLUMN IF NOT EXISTS is_ghost_mode BOOLEAN DEFAULT false;

ALTER TABLE users 
ADD COLUMN IF NOT EXISTS is_verified BOOLEAN DEFAULT false;

ALTER TABLE users 
ADD COLUMN IF NOT EXISTS last_active_at TIMESTAMPTZ DEFAULT NOW();

-- Add location column (requires PostGIS extension)
-- This uses GEOGRAPHY type for accurate distance calculations
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS last_location GEOGRAPHY(POINT, 4326);

-- Create index on location for fast nearby queries
CREATE INDEX IF NOT EXISTS users_last_location_idx 
ON users USING GIST (last_location);

-- Create index on last_active_at for filtering active users
CREATE INDEX IF NOT EXISTS users_last_active_at_idx 
ON users (last_active_at DESC);

-- Add comment explaining the columns
COMMENT ON COLUMN users.last_location IS 'User''s last known location as PostGIS GEOGRAPHY point (longitude, latitude)';
COMMENT ON COLUMN users.is_ghost_mode IS 'When true, user is invisible to nearby searches';
COMMENT ON COLUMN users.is_verified IS 'Verified user badge (e.g., college email verified)';
COMMENT ON COLUMN users.last_active_at IS 'Last time user was active in the app';

-- Verify the columns were added
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_schema = 'public' 
  AND table_name = 'users'
  AND column_name IN (
    'phone_number', 
    'date_of_birth', 
    'is_ghost_mode', 
    'is_verified', 
    'last_location', 
    'last_active_at'
  )
ORDER BY column_name;

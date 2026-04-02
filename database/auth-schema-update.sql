-- ============================================
-- HALO PROJECT - AUTH SCHEMA FIX
-- Run this ONCE in Supabase SQL Editor
-- ============================================

-- 1. Add auth_id column (links users table to Supabase auth)
ALTER TABLE users
ADD COLUMN IF NOT EXISTS auth_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;

CREATE UNIQUE INDEX IF NOT EXISTS users_auth_id_idx ON users(auth_id);

-- 2. Fix RLS policies on users table
--    INSERT: allow authenticated users to insert a row where auth_id = their uid
--    UPDATE: allow users to update only their own row
DROP POLICY IF EXISTS "Users can view all profiles" ON users;
DROP POLICY IF EXISTS "Users can insert own profile" ON users;
DROP POLICY IF EXISTS "Users can update own profile" ON users;

CREATE POLICY "Users can view all profiles" ON users
    FOR SELECT USING (true);

CREATE POLICY "Users can insert own profile" ON users
    FOR INSERT WITH CHECK (auth.uid() = auth_id);

CREATE POLICY "Users can update own profile" ON users
    FOR UPDATE USING (auth.uid() = auth_id);

-- 3. Trigger function: auto-create user row on magic link signup
--    ONLY inserts columns that actually exist in the users table.
--    Does NOT reference last_location, lat, lng, status, or any other missing column.
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
    base_username TEXT;
    final_username TEXT;
    suffix INT := 0;
BEGIN
    base_username := COALESCE(
        NEW.raw_user_meta_data->>'username',
        split_part(NEW.email, '@', 1)
    );
    final_username := base_username;

    WHILE EXISTS (SELECT 1 FROM public.users WHERE username = final_username) LOOP
        suffix := suffix + 1;
        final_username := base_username || '_' || suffix::text;
    END LOOP;

    INSERT INTO public.users (id, auth_id, username, email, avatar, created_at, updated_at)
    VALUES (
        gen_random_uuid(),
        NEW.id,
        final_username,
        NEW.email,
        'https://i.pravatar.cc/150?u=' || NEW.id::text,
        NOW(),
        NOW()
    )
    ON CONFLICT (email) DO UPDATE SET
        auth_id    = EXCLUDED.auth_id,
        updated_at = NOW();

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 4. Attach trigger to auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- 5. Fix user_profiles RLS policies
DROP POLICY IF EXISTS "Users can view all user profiles" ON user_profiles;
DROP POLICY IF EXISTS "Users can insert own user profile" ON user_profiles;
DROP POLICY IF EXISTS "Users can update own user profile" ON user_profiles;
DROP POLICY IF EXISTS "Profiles are viewable by everyone" ON user_profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON user_profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON user_profiles;

CREATE POLICY "Users can view all user profiles" ON user_profiles
    FOR SELECT USING (true);

CREATE POLICY "Users can insert own user profile" ON user_profiles
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.users
            WHERE users.id = user_profiles.user_id
            AND users.auth_id = auth.uid()
        )
    );

CREATE POLICY "Users can update own user profile" ON user_profiles
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM public.users
            WHERE users.id = user_profiles.user_id
            AND users.auth_id = auth.uid()
        )
    );

-- 6. Verify: check columns that exist on users table
SELECT column_name, data_type
FROM information_schema.columns
WHERE table_schema = 'public' AND table_name = 'users'
ORDER BY ordinal_position;
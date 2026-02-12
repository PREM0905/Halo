# Supabase Setup Instructions for Halo

**Project ID:** `zndeldrivkvugliqduvz`  
**Project URL:** `https://zndeldrivkvugliqduvz.supabase.co`

## Step 1: Access Supabase Dashboard

1. Go to [https://supabase.com/dashboard](https://supabase.com/dashboard)
2. Sign in to your account
3. Select your project: **zndeldrivkvugliqduvz**

## Step 2: Enable PostGIS Extension

1. In the Supabase dashboard, go to **Database** → **Extensions**
2. Search for `postgis`
3. Click **Enable** on the PostGIS extension
4. Wait for it to activate (should take a few seconds)

## Step 3: Run the Database Schema

1. Go to **SQL Editor** in the left sidebar
2. Click **New Query**
3. Open the file `database/supabase-setup.sql` from your project
4. Copy the entire contents
5. Paste into the SQL Editor
6. Click **Run** (or press Ctrl+Enter / Cmd+Enter)
7. Wait for all tables to be created (you should see success messages)

## Step 4: Verify Tables Were Created

1. Go to **Table Editor** in the left sidebar
2. You should see all these tables:
   - users
   - user_profiles
   - circles
   - circle_members
   - messages
   - message_reactions
   - follows
   - badges
   - user_badges
   - saved_circles
   - notifications
   - scrapbook_entries
   - reports
   - blocked_users
   - activity_log

## Step 5: Enable Realtime (Optional but Recommended)

For live chat and notifications:

1. Go to **Database** → **Replication**
2. Enable realtime for these tables:
   - ✅ messages
   - ✅ circle_members
   - ✅ notifications
   - ✅ message_reactions
3. Click **Save**

## Step 6: Configure Storage (for images/media)

1. Go to **Storage** in the left sidebar
2. Click **Create a new bucket**
3. Create these buckets:
   - **avatars** (Public bucket)
   - **circle-media** (Public bucket)
   - **scrapbook-media** (Public bucket)
   - **message-attachments** (Private bucket)

### Bucket Policies:

For **avatars** bucket:
```sql
-- Allow public read access
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING ( bucket_id = 'avatars' );

-- Allow authenticated users to upload
CREATE POLICY "Authenticated users can upload"
ON storage.objects FOR INSERT
WITH CHECK ( bucket_id = 'avatars' AND auth.role() = 'authenticated' );

-- Allow users to update their own avatars
CREATE POLICY "Users can update own avatar"
ON storage.objects FOR UPDATE
USING ( bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1] );
```

## Step 7: Test the Connection

1. In your project terminal, run:
   ```bash
   npm run dev
   ```

2. The app should start on `http://localhost:3002`

3. Check the console for any connection errors

## Step 8: Verify Environment Variables

Make sure your `.env.local` file contains:

```env
NEXT_PUBLIC_SUPABASE_URL=https://zndeldrivkvugliqduvz.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_6SpadNLfAraovkvfsvGiJw_iE-ICs2_
```

## Step 9: Create Custom SQL Functions (Optional)

For finding nearby circles, add this function in SQL Editor:

```sql
CREATE OR REPLACE FUNCTION find_nearby_circles(
  user_lng FLOAT,
  user_lat FLOAT,
  radius_meters INT DEFAULT 5000
)
RETURNS TABLE (
  id UUID,
  name VARCHAR,
  description TEXT,
  creator_id UUID,
  location_name VARCHAR,
  category VARCHAR,
  vibe_tags TEXT[],
  expires_at TIMESTAMPTZ,
  distance_meters FLOAT,
  member_count BIGINT
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    c.id,
    c.name,
    c.description,
    c.creator_id,
    c.location_name,
    c.category,
    c.vibe_tags,
    c.expires_at,
    ST_Distance(
      c.location,
      ST_SetSRID(ST_MakePoint(user_lng, user_lat), 4326)::geography
    ) as distance_meters,
    COUNT(DISTINCT cm.user_id) as member_count
  FROM circles c
  LEFT JOIN circle_members cm ON c.id = cm.circle_id
  WHERE c.is_active = TRUE
    AND c.expires_at > NOW()
    AND ST_DWithin(
      c.location,
      ST_SetSRID(ST_MakePoint(user_lng, user_lat), 4326)::geography,
      radius_meters
    )
  GROUP BY c.id
  ORDER BY distance_meters ASC;
END;
$$ LANGUAGE plpgsql;
```

## Step 10: Seed Sample Data (Optional)

If you want sample data for testing:

1. Go to **SQL Editor**
2. Open `database/seed.sql`
3. Copy and paste the contents
4. Click **Run**

This will create:
- 5 sample users
- 5 sample circles
- Sample messages and interactions

## Troubleshooting

### Error: "relation does not exist"
- Make sure you ran the `supabase-setup.sql` file completely
- Check that all tables were created in the Table Editor

### Error: "PostGIS extension not found"
- Go back to Database → Extensions
- Enable PostGIS extension
- Re-run the schema setup

### Error: "permission denied"
- Check Row Level Security policies
- Make sure you're authenticated when testing

### Connection timeout
- Verify your Supabase project URL is correct
- Check that your anon key is valid
- Ensure your internet connection is stable

## Next Steps

Once setup is complete:

1. ✅ Test user registration/login
2. ✅ Create a test circle
3. ✅ Send a test message
4. ✅ Test location-based features
5. ✅ Verify realtime updates work

## Support

If you encounter issues:
1. Check the Supabase logs: Dashboard → Logs
2. Check browser console for errors
3. Verify all environment variables are set
4. Ensure PostGIS is enabled

## Database Maintenance

Run these periodically:

```sql
-- Expire old circles (run daily)
SELECT expire_old_circles();

-- Clean old activity logs (run monthly)
DELETE FROM activity_log 
WHERE created_at < NOW() - INTERVAL '90 days';

-- Vacuum database (run weekly)
VACUUM ANALYZE;
```

You can set up these as Supabase Edge Functions or cron jobs.

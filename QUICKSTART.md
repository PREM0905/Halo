# Halo - Quick Start Guide

Welcome to Halo! This guide will help you get your project up and running with Supabase.

## 🎯 Project Information

- **Project Name:** Halo
- **Project ID:** `zndeldrivkvugliqduvz`
- **Supabase URL:** `https://zndeldrivkvugliqduvz.supabase.co`
- **Local Dev Port:** `3002`

## ✅ Prerequisites

- Node.js 18+ installed
- Supabase account
- Access to project `zndeldrivkvugliqduvz`

## 🚀 Setup Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Your `.env.local` file has been created with:

```env
NEXT_PUBLIC_SUPABASE_URL=https://zndeldrivkvugliqduvz.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_6SpadNLfAraovkvfsvGiJw_iE-ICs2_
```

✅ This is already configured!

### 3. Setup Supabase Database

Follow the detailed instructions in: **`database/SETUP_INSTRUCTIONS.md`**

Quick summary:
1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Select project `zndeldrivkvugliqduvz`
3. Enable PostGIS extension (Database → Extensions)
4. Run the schema (SQL Editor → Copy from `database/supabase-setup.sql`)
5. (Optional) Run seed data (`database/seed.sql`)

### 4. Test Connection

```bash
npm run test:supabase
```

Or visit: `http://localhost:3002/api/test-connection` after starting the dev server.

### 5. Start Development Server

```bash
npm run dev
```

Visit: `http://localhost:3002`

## 📁 Project Structure

```
halo-new/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── circles/           # Circle pages
│   ├── home/              # Home pages
│   └── profile/           # Profile pages
├── components/            # React components
├── lib/                   # Utilities and configs
│   ├── supabase.ts       # Supabase client ✨
│   ├── supabase-helpers.ts # Helper functions ✨
│   └── types/            # TypeScript types
│       └── supabase.ts   # Database types ✨
├── database/              # Database files ✨
│   ├── schema.sql        # Full PostgreSQL schema
│   ├── supabase-setup.sql # Supabase-specific setup
│   ├── seed.sql          # Sample data
│   ├── queries.sql       # Common queries
│   ├── README.md         # Database documentation
│   └── SETUP_INSTRUCTIONS.md # Setup guide
└── .env.local            # Environment variables ✨

✨ = New/Updated files for Supabase integration
```

## 🗄️ Database Tables

Your Halo database includes:

### Core Tables
- **users** - User accounts and profiles
- **user_profiles** - Extended user information
- **circles** - Location-based groups (Halos)
- **circle_members** - Circle membership
- **messages** - Chat messages
- **message_reactions** - Emoji reactions

### Social Features
- **follows** - User following relationships
- **badges** - Achievement badges
- **user_badges** - Earned badges
- **saved_circles** - Bookmarked circles

### Content
- **scrapbook_entries** - User memories
- **notifications** - System notifications
- **reports** - Content reporting
- **blocked_users** - User blocking
- **activity_log** - Activity tracking

## 🔧 Available Helper Functions

Located in `lib/supabase-helpers.ts`:

### Circles
- `findNearbyCircles(lng, lat, radius)` - Find circles near location
- `getCircleWithMembers(circleId)` - Get circle details
- `joinCircle(circleId, userId)` - Join a circle
- `leaveCircle(circleId, userId)` - Leave a circle
- `createCircle(data)` - Create new circle

### Messages
- `getCircleMessages(circleId, limit, offset)` - Get messages
- `sendMessage(data)` - Send a message
- `addReaction(messageId, userId, emoji)` - Add reaction
- `removeReaction(messageId, userId, emoji)` - Remove reaction

### Users
- `getUserProfile(userId)` - Get user profile
- `updateUserProfile(userId, updates)` - Update profile
- `followUser(followerId, followingId)` - Follow user
- `unfollowUser(followerId, followingId)` - Unfollow user
- `getUserFollowers(userId)` - Get followers
- `getUserFollowing(userId)` - Get following

### Notifications
- `getUserNotifications(userId, limit)` - Get notifications
- `markNotificationsAsRead(notificationIds)` - Mark as read
- `getUnreadNotificationCount(userId)` - Get unread count

### Realtime
- `subscribeToCircleMessages(circleId, callback)` - Live messages
- `subscribeToNotifications(userId, callback)` - Live notifications
- `subscribeToCircleMembers(circleId, callback)` - Live members

## 🔥 Realtime Features

Enable realtime in Supabase Dashboard (Database → Replication):
- ✅ messages
- ✅ circle_members
- ✅ notifications
- ✅ message_reactions

## 📝 Example Usage

### Creating a Circle

```typescript
import { createCircle } from '@/lib/supabase-helpers';

const { circle, error } = await createCircle({
  name: 'Study Session',
  description: 'Let\'s study together!',
  creator_id: userId,
  longitude: -122.4194,
  latitude: 37.7749,
  location_name: 'Main Library',
  category: 'Study',
  vibe_tags: ['focused', 'quiet'],
  expires_at: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(), // 4 hours
});
```

### Sending a Message

```typescript
import { sendMessage } from '@/lib/supabase-helpers';

const { message, error } = await sendMessage({
  circle_id: circleId,
  sender_id: userId,
  content: 'Hello everyone!',
  message_type: 'text',
});
```

### Finding Nearby Circles

```typescript
import { findNearbyCircles } from '@/lib/supabase-helpers';

const { circles, error } = await findNearbyCircles(
  -122.4194, // longitude
  37.7749,   // latitude
  5000       // 5km radius
);
```

### Subscribing to Live Messages

```typescript
import { subscribeToCircleMessages } from '@/lib/supabase-helpers';

const subscription = subscribeToCircleMessages(circleId, (newMessage) => {
  console.log('New message:', newMessage);
  // Update your UI
});

// Cleanup
subscription.unsubscribe();
```

## 🧪 Testing

### Test Supabase Connection

```bash
npm run test:supabase
```

### Test via API

Start the dev server and visit:
```
http://localhost:3002/api/test-connection
```

## 🐛 Troubleshooting

### "Cannot connect to Supabase"
- Check `.env.local` has correct values
- Verify project ID is `zndeldrivkvugliqduvz`
- Ensure you have internet connection

### "Table does not exist"
- Run the database setup: `database/supabase-setup.sql`
- Check Supabase Dashboard → Table Editor

### "PostGIS extension not found"
- Enable PostGIS in Supabase Dashboard
- Database → Extensions → Enable PostGIS

### "Permission denied"
- Check Row Level Security policies
- Ensure user is authenticated

## 📚 Documentation

- **Database Schema:** `database/README.md`
- **Setup Guide:** `database/SETUP_INSTRUCTIONS.md`
- **Common Queries:** `database/queries.sql`
- **Supabase Docs:** [https://supabase.com/docs](https://supabase.com/docs)

## 🎨 Features

- 📍 Location-based circles (Halos)
- 💬 Real-time chat
- 👥 Social following
- 🏆 Achievement badges
- 📸 Scrapbook memories
- 🔔 Live notifications
- 🎯 Auto-expiring circles
- 🌙 Ghost mode (hide location)

## 🚢 Deployment

When ready to deploy:

1. Set environment variables on your hosting platform
2. Run database migrations on production Supabase
3. Configure storage buckets
4. Enable realtime for production
5. Set up edge functions (optional)

## 💡 Tips

- Use the helper functions in `lib/supabase-helpers.ts`
- Check `database/queries.sql` for complex queries
- Enable realtime for live features
- Use TypeScript types from `lib/types/supabase.ts`
- Monitor usage in Supabase Dashboard

## 🆘 Need Help?

- Check `database/SETUP_INSTRUCTIONS.md`
- Review Supabase logs in Dashboard
- Check browser console for errors
- Verify all environment variables

## 🎉 You're Ready!

Your Halo project is now connected to Supabase with project ID `zndeldrivkvugliqduvz`.

Start building amazing location-based social experiences! 🚀

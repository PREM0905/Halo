# 🌟 HALO (NowCircles)

**Live in the Now.**  
HALO is a hyper-local, ephemeral social experience designed to connect you with the vibe of your immediate surroundings. No history, no pressure—just the raw energy of the moment.

---

## 🎯 Project Information

- **Project ID:** `zndeldrivkvugliqduvz`
- **Supabase URL:** `https://zndeldrivkvugliqduvz.supabase.co`
- **Local Dev Port:** `3002`
- **Status:** ✅ Supabase Integration Complete

## 🌟 Features

### 👻 Ghost Mode
Observe the vibes without being seen. Lurk in peace and gauge the energy of the room before you jump in.

### ⏳ Time Travel (Ephemeral Circles)
Circles aren't forever. They expire in a few hours. Be there to experience the moment, or miss it forever.

### ⚡ Vibe Checks
Instant polls and reactions allow you to feel the room's energy in real-time.

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Database:** Supabase (PostgreSQL + PostGIS)
- **Real-time:** Supabase Realtime
- **Icons:** Lucide React
- **TypeScript:** Full type safety

## 🚀 Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/PREM0905/HALO_NEW.git
   cd "halo new"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Setup** — create `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://zndeldrivkvugliqduvz.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   ```

4. **Setup Supabase Database:**
   - Run `database/supabase-setup.sql` in Supabase SQL Editor
   - Run `database/auth-schema-update.sql` to fix auth flow

5. **Run the development server:**
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3002](http://localhost:3002)

## 🔧 Available Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## 🗄️ Database

### Tables
- **Core:** users, user_profiles, circles, circle_members, messages, message_reactions
- **Social:** follows, badges, user_badges, saved_circles
- **Content:** scrapbook_entries, notifications, reports, blocked_users, activity_log

### Features
- ✅ PostGIS for location-based queries
- ✅ Row Level Security (RLS)
- ✅ Real-time subscriptions
- ✅ Auto-expiring circles
- ✅ Magic link authentication

---

*Built with ❤️ for the Hackathon. Powered by Supabase 🚀*

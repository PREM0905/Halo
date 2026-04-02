<<<<<<< HEAD
# 🌟 HALO (NowCircles)
=======
# HALO (NowCircles)
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08

**Live in the Now.**  
HALO is a hyper-local, ephemeral social experience designed to connect you with the vibe of your immediate surroundings. No history, no pressure—just the raw energy of the moment.

![HALO Banner](public/halo_banner.png) 
*(Note: You might want to add a banner image to `public/` later)*

<<<<<<< HEAD
---

## 🎯 Project Information

- **Project ID:** `zndeldrivkvugliqduvz`
- **Supabase URL:** `https://zndeldrivkvugliqduvz.supabase.co`
- **Local Dev Port:** `3002`
- **Status:** ✅ Supabase Integration Complete

=======
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
## 🌟 Features

### 👻 Ghost Mode
Observe the vibes without being seen. Lurk in peace and gauge the energy of the room before you jump in.

### ⏳ Time Travel (Ephemeral Circles)
Circles aren't forever. They expire in a few hours. Be there to experience the moment, or miss it forever. This drives genuine, "now-or-never" interaction.

### ⚡ Vibe Checks
Instant polls and reactions allow you to feel the room's energy in real-time. What's the mood? Hype? Chill? Chaos? Vote and see.

## 🛠️ Tech Stack

Built with a focus on performance, aesthetics, and real-time interaction.

<<<<<<< HEAD
-   **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
-   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
-   **Animations:** [Framer Motion](https://www.framer.com/motion/)
-   **Database:** [Supabase](https://supabase.com/) (PostgreSQL + PostGIS)
-   **Real-time:** Supabase Realtime
-   **Icons:** [Lucide React](https://lucide.dev/)
-   **3D Graphics:** [Three.js](https://threejs.org/)
-   **TypeScript:** Full type safety
=======
-   **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
-   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
-   **Animations:** [Framer Motion](https://www.framer.com/motion/)
-   **Backend/Database:** [Supabase](https://supabase.com/) & [Mongoose](https://mongoosejs.com/)
-   **Icons:** [Lucide React](https://lucide.dev/)
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08

## 🚀 Getting Started

Follow these steps to get HALO running locally on your machine.

### Prerequisites

-   Node.js (v18 or higher)
-   npm or yarn
<<<<<<< HEAD
-   Supabase account (free tier works!)

### Quick Start

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/PREM0905/Halo.git
    cd "halo new"
=======

### Installation

1.  **Clone the repository:**
    ```bash
   [ git clone https://github.com/PREM0905/Halo.
    cd HALO -main
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
    ```

2.  **Install dependencies:**
    ```bash
    npm install
<<<<<<< HEAD
    ```

3.  **Environment Setup:**
    Your `.env.local` file is already configured with:
    ```env
    NEXT_PUBLIC_SUPABASE_URL=https://zndeldrivkvugliqduvz.supabase.co
    NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_6SpadNLfAraovkvfsvGiJw_iE-ICs2_
    ```

4.  **Setup Supabase Database:**
    Follow the detailed guide: **[database/SETUP_INSTRUCTIONS.md](database/SETUP_INSTRUCTIONS.md)**
    
    Quick steps:
    - Go to [Supabase Dashboard](https://supabase.com/dashboard)
    - Select project `zndeldrivkvugliqduvz`
    - Enable PostGIS extension
    - Run `database/supabase-setup.sql` in SQL Editor

5.  **Test the connection:**
    ```bash
    npm run test:supabase
    ```

6.  **Run the development server:**
=======
    # or
    yarn install
    ```

3.  **Environment Setup:**
    Create a `.env.local` file in the root directory and add your environment variables (Supabase keys, MongoDB URI, etc.):
    ```env
    NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
    MONGODB_URI=your_mongodb_uri
    ```

4.  **Run the development server:**
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
    ```bash
    npm run dev
    ```

<<<<<<< HEAD
7.  **Open the app:**
    Navigate to [http://localhost:3002](http://localhost:3002) in your browser.

### 📚 Documentation

- **[QUICKSTART.md](QUICKSTART.md)** - Quick start guide
- **[INTEGRATION_SUMMARY.md](INTEGRATION_SUMMARY.md)** - What's been set up
- **[database/SETUP_INSTRUCTIONS.md](database/SETUP_INSTRUCTIONS.md)** - Database setup
- **[database/README.md](database/README.md)** - Database documentation
- **[database/DATABASE_STRUCTURE.md](database/DATABASE_STRUCTURE.md)** - Visual structure

## 📁 Project Structure

```
halo-new/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   └── test-connection/ # Supabase connection test
│   ├── auth/              # Authentication pages
│   ├── circles/           # Circle pages
│   ├── home/              # Home pages
│   └── profile/           # Profile pages
├── components/            # React components
├── lib/                   # Utilities and configs
│   ├── supabase.ts       # Supabase client
│   ├── supabase-helpers.ts # 21+ helper functions
│   └── types/            # TypeScript types
├── database/              # Database files
│   ├── schema.sql        # Full PostgreSQL schema
│   ├── supabase-setup.sql # Supabase setup with RLS
│   ├── seed.sql          # Sample data
│   ├── queries.sql       # Common queries
│   └── *.md              # Documentation
├── scripts/               # Utility scripts
└── .env.local            # Environment variables
```

## 🗄️ Database

### 15 Tables
- **Core:** users, user_profiles, circles, circle_members, messages, message_reactions
- **Social:** follows, badges, user_badges, saved_circles
- **Content:** scrapbook_entries, notifications, reports, blocked_users, activity_log

### Features
- ✅ PostGIS for location-based queries
- ✅ Row Level Security (RLS)
- ✅ Real-time subscriptions
- ✅ Auto-expiring circles
- ✅ 30+ indexes for performance
- ✅ TypeScript types

## 🔧 Available Commands

```bash
npm run dev              # Start development server
npm run build            # Build for production
npm run start            # Start production server
npm run test:supabase    # Test Supabase connection
npm run lint             # Run ESLint
```

## 🎨 Key Features Implemented

### Location-Based
- 📍 Find circles near you (PostGIS)
- 🗺️ Distance calculations
- 📌 Location tracking
- 🌍 Geographic search

### Real-Time
- 💬 Live chat messages
- 🔔 Instant notifications
- 👥 Member updates
- ❤️ Message reactions

### Social
- 👤 User profiles
- 👥 Follow/unfollow
- 🏆 Achievement badges
- 📸 Scrapbook memories

### Privacy
- 👻 Ghost mode
- 🔒 Row Level Security
- 🚫 User blocking
- 📝 Content reporting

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
=======
5.  **Open the app:**
    Navigate to [http://localhost:3000](http://localhost:3000) in your browser.
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08

## 🤝 Contributing

We welcome vibes of all kinds! If you have ideas for new features or improvements:

1.  Fork the repo.
2.  Create a fresh branch (`git checkout -b feature/new-vibe`).
3.  Commit your changes.
4.  Push to the branch.
5.  Open a Pull Request.

<<<<<<< HEAD
## 🐛 Troubleshooting

### "Cannot connect to Supabase"
- Check `.env.local` has correct values
- Verify internet connection
- Check Supabase project status

### "Table does not exist"
- Run `database/supabase-setup.sql` in Supabase SQL Editor
- Check Table Editor in Supabase Dashboard

### "PostGIS extension not found"
- Enable PostGIS in Supabase Dashboard
- Database → Extensions → Enable PostGIS

See **[database/SETUP_INSTRUCTIONS.md](database/SETUP_INSTRUCTIONS.md)** for more help.

=======
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

<<<<<<< HEAD
## 🎉 What's New

### ✨ Supabase Integration Complete!
- ✅ 15 database tables with full relationships
- ✅ 21+ helper functions for easy development
- ✅ Complete TypeScript type definitions
- ✅ Row Level Security policies
- ✅ Real-time subscriptions
- ✅ PostGIS for location features
- ✅ Comprehensive documentation

### 📚 New Documentation
- [QUICKSTART.md](QUICKSTART.md) - Get started in 5 minutes
- [INTEGRATION_SUMMARY.md](INTEGRATION_SUMMARY.md) - See what's been added
- [database/SETUP_INSTRUCTIONS.md](database/SETUP_INSTRUCTIONS.md) - Database setup guide

---

*Built with ❤️ for the Hackathon.*  
*Powered by Supabase 🚀*
=======
*Built with ❤️ for the Hackathon.*
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08

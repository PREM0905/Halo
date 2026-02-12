"use client";

import React, { useState, useMemo, useEffect } from 'react';

import { useRouter } from 'next/navigation';

import { motion, AnimatePresence } from 'framer-motion';

import { useTheme } from '@/components/ThemeProvider';

import { Sun, Moon, CircleDot } from 'lucide-react';

import { useJoinedHaloContext } from '@/app/home/JoinedHaloProvider';

import Header from './Header';

import StoriesRow from './StoriesRow';

import FeedCard from './FeedCard';

import BottomNavBar from './BottomNavBar';

import Reels from './Reels';



const mockReels = [

  {

    id: 1,

    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',

    thumbnailUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',

    user: 'aurora',

    caption: 'Golden hour vibes ✨',

    likes: 1234,

    comments: 89,

  },

  {

    id: 2,

    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',

    thumbnailUrl: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&q=80',

    user: 'kai',

    caption: 'Nature is amazing 🌿',

    likes: 892,

    comments: 45,

  },

  {

    id: 3,

    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',

    thumbnailUrl: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80',

    user: 'lila',

    caption: 'Living my best life 💫',

    likes: 2341,

    comments: 167,

  },

  {

    id: 4,

    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',

    thumbnailUrl: 'https://images.unsplash.com/photo-1612810806695-30f7a8258391?w=800&q=80',

    user: 'max_speed',

    caption: 'Red Bull F1 behind the scenes 🏎️ #MaxVerstappen',

    likes: 5847,

    comments: 291,

  },

  {

    id: 5,

    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',

    thumbnailUrl: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=800&q=80',

    user: 'crypto_king',

    caption: 'Bitcoin hitting new ATH 🚀💎',

    likes: 3456,

    comments: 412,

  },

  {

    id: 6,

    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',

    thumbnailUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80',

    user: 'gamer_elite',

    caption: 'Epic gameplay moment! 🎮 GG EZ',

    likes: 2198,

    comments: 156,

  },

  {

    id: 7,

    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',

    thumbnailUrl: 'https://images.unsplash.com/photo-1446776871955-921416ce1e56?w=800&q=80',

    user: 'space_explorer',

    caption: 'Galaxy vibes from the ISS 🌌🚀',

    likes: 4201,

    comments: 278,

  },

  {

    id: 8,

    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',

    thumbnailUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80',

    user: 'eco_warrior',

    caption: 'Saving our planet one step at a time 🌍💚',

    likes: 1876,

    comments: 89,

  },

];



const mockPosts = [

  {

    id: 1,

    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',

    account: 'sarah_chen',

    avatar: '👩',

    caption: 'Golden hour hitting different at quad today ✨ Can\'t believe this view is free!',

    likes: 2847,

    comments: 142,

    shares: 89,

    isLiked: true,

    isSaved: false,

  },

  {

    id: 2,

    imageUrl: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&q=80',

    account: 'mike_adventures',

    avatar: '🧑‍🎤',

    caption: 'Mountain adventures never get old 🏔️ Living my best life up here',

    likes: 1923,

    comments: 87,

    shares: 45,

    isLiked: false,

    isSaved: true,

  },

  {

    id: 3,

    imageUrl: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80',

    account: 'luna_wanderlust',

    avatar: '👩‍🎨',

    caption: 'Chasing sunsets and dreams 🌅 Every ending is a new beginning',

    likes: 3421,

    comments: 234,

    shares: 156,

    isLiked: false,

    isSaved: false,

  },

  {

    id: 4,

    imageUrl: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&q=80',

    account: 'alex_explorer',

    avatar: '🧑‍🚀',

    caption: 'Lost in the right direction 🧭 Sometimes you need to get lost to find yourself',

    likes: 892,

    comments: 45,

    shares: 23,

    isLiked: true,

    isSaved: false,

  },

  {

    id: 5,

    imageUrl: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=800&q=80',

    account: 'emma_creates',

    avatar: '👩‍🌿',

    caption: 'Creating my own sunshine ☀️ Positive vibes only',

    likes: 1567,

    comments: 98,

    shares: 67,

    isLiked: false,

    isSaved: true,

  },

  {

    id: 6,

    imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80',

    account: 'noah_vibes',

    avatar: '🧑‍🎸',

    caption: 'Good music and good company 🎵 Life doesn\'t get better than this',

    likes: 2234,

    comments: 156,

    shares: 89,

    isLiked: true,

    isSaved: false,

  },

  {

    id: 7,

    imageUrl: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=80',

    account: 'sophia_dreams',

    avatar: '👩‍✨',

    caption: 'Dreaming in pastel colors 🌸 Soft moments, hard memories',

    likes: 987,

    comments: 67,

    shares: 34,

    isLiked: false,

    isSaved: false,

  },

  {

    id: 8,

    imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80',

    account: 'liam_wild',

    avatar: '🧑‍🌲',

    caption: 'Into the wild I go 🌲 Nature is my therapy',

    likes: 3456,

    comments: 289,

    shares: 178,

    isLiked: true,

    isSaved: true,

  },

  {

    id: 9,

    imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80',

    account: 'olivia_style',

    avatar: '👩‍👗',

    caption: 'Fashion is my passion 💫 Wearing confidence today',

    likes: 1876,

    comments: 123,

    shares: 56,

    isLiked: false,

    isSaved: false,

  },

  {

    id: 10,

    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80',

    account: 'ethan_foodie',

    avatar: '🧑‍🍳',

    caption: 'Cooking up some magic 🍳 Good food, good mood',

    likes: 2567,

    comments: 189,

    shares: 98,

    isLiked: true,

    isSaved: false,

  },

  {

    id: 11,

    imageUrl: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80',

    account: 'ava_minimal',

    avatar: '👩‍🎯',

    caption: 'Less is more ✨ Finding beauty in simplicity',

    likes: 1234,

    comments: 78,

    shares: 45,

    isLiked: false,

    isSaved: true,

  },

  {

    id: 12,

    imageUrl: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&q=80',

    account: 'lucas_energy',

    avatar: '🧑‍⚡',

    caption: 'High energy days only ⚡ Making every moment count',

    likes: 2890,

    comments: 201,

    shares: 134,

    isLiked: true,

    isSaved: false,

  },

  {

    id: 13,

    imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80',

    account: 'mia_serene',

    avatar: '👩‍🧘',

    caption: 'Finding peace in chaos 🧘 Meditation and mountain air',

    likes: 1678,

    comments: 145,

    shares: 67,

    isLiked: false,

    isSaved: false,

  },

  {

    id: 14,

    imageUrl: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&q=80',

    account: 'james_focus',

    avatar: '🧑‍📸',

    caption: 'Capturing moments that matter 📸 Every picture tells a story',

    likes: 3123,

    comments: 267,

    shares: 189,

    isLiked: true,

    isSaved: true,

  },

];



const FeedPage = () => {

  const router = useRouter();

  const { theme, setTheme } = useTheme();

  const [menuOpen, setMenuOpen] = useState(false);

  const [activeView, setActiveView] = useState<'feed' | 'reels'>('feed');

  const [mounted, setMounted] = useState(false);

  const { joined } = useJoinedHaloContext();



  // Local multi-profile state for account switcher modal

  type LocalProfile = {

    id: string;

    username: string;

    email: string;

    password: string;

    avatarUrl?: string;

  };



  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const [profiles, setProfiles] = useState<LocalProfile[]>([]);

  const [selectedProfileId, setSelectedProfileId] = useState<string | null>(null);

  const [profilePassword, setProfilePassword] = useState('');

  const [profileError, setProfileError] = useState('');

  const [newProfile, setNewProfile] = useState({ username: '', email: '', password: '' });

  const [profileTab, setProfileTab] = useState<'switch' | 'add'>('switch');



  const [currentUsername, setCurrentUsername] = useState<string>('');

  const [currentEmail, setCurrentEmail] = useState<string>('');

  const [currentAvatarUrl, setCurrentAvatarUrl] = useState<string>('');



  const isDark = theme === 'dark';

  const ensureAvatarUrl = (p: LocalProfile): LocalProfile => {
    if (p.avatarUrl) return p;
    const seed = (p.id || p.email || p.username || '0').toString();
    let hash = 0;
    for (let i = 0; i < seed.length; i += 1) {
      hash = (hash * 31 + seed.charCodeAt(i)) % 100000;
    }
    const img = (Math.abs(hash) % 70) + 1;
    return { ...p, avatarUrl: `https://i.pravatar.cc/150?img=${img}` };
  };



  useEffect(() => {

    setMounted(true);



    // Load any device-local profiles for account switching

    try {

      const u = typeof window !== 'undefined' ? window.localStorage.getItem('username') : null;

      const e = typeof window !== 'undefined' ? window.localStorage.getItem('email') : null;

      const a = typeof window !== 'undefined' ? window.localStorage.getItem('avatarUrl') : null;

      const userId = typeof window !== 'undefined' ? window.localStorage.getItem('userId') : null;

      setCurrentUsername(u || '');

      setCurrentEmail(e || '');

      setCurrentAvatarUrl(a || '');



      const raw = typeof window !== 'undefined' ? window.localStorage.getItem('haloLocalProfiles') : null;

      if (raw) {

        const parsed = JSON.parse(raw) as LocalProfile[];

        if (Array.isArray(parsed)) {

          const next = parsed.map(ensureAvatarUrl);
          setProfiles(next);

          const changed = next.some((p, idx) => p.avatarUrl !== parsed[idx]?.avatarUrl);
          if (changed) {
            window.localStorage.setItem('haloLocalProfiles', JSON.stringify(next));
          }

          if (!a && userId) {
            const current = next.find(p => p.id === userId);
            if (current?.avatarUrl) {
              setCurrentAvatarUrl(current.avatarUrl);
              window.localStorage.setItem('avatarUrl', current.avatarUrl);
            }
          }

        }

      }

    } catch (e) {

      console.error('Failed to load local profiles', e);

    }

  }, []);



  const persistProfiles = (next: LocalProfile[]) => {

    setProfiles(next);

    try {

      window.localStorage.setItem('haloLocalProfiles', JSON.stringify(next));

    } catch (e) {

      console.error('Failed to save local profiles', e);

    }

  };



  const handleAddProfile = (e: React.FormEvent) => {

    e.preventDefault();

    setProfileError('');

    const username = newProfile.username.trim();

    const email = newProfile.email.trim();

    const password = newProfile.password.trim();

    if (!username || !email || !password) return;



    const id = `local_${Date.now()}_${Math.floor(Math.random() * 9999)}`;

    const avatarUrl = `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`;

    const profile: LocalProfile = { id, username, email, password, avatarUrl };

    const next = [...profiles, profile];

    persistProfiles(next);

    setNewProfile({ username: '', email: '', password: '' });

  };



  const handleProfileLogin = (e: React.FormEvent) => {

    e.preventDefault();

    if (!selectedProfileId) return;

    const profile = profiles.find(p => p.id === selectedProfileId);

    if (!profile) {

      setProfileError('Profile not found');

      return;

    }

    if (profilePassword !== profile.password) {

      setProfileError('Incorrect password');

      return;

    }



    try {

      window.localStorage.setItem('userId', profile.id);

      window.localStorage.setItem('username', profile.username);

      window.localStorage.setItem('email', profile.email);

      if (profile.avatarUrl) {
        window.localStorage.setItem('avatarUrl', profile.avatarUrl);
      }

    } catch (e) {

      console.error('Failed to persist current user', e);

    }



    setCurrentUsername(profile.username);

    setCurrentEmail(profile.email);

    setCurrentAvatarUrl(profile.avatarUrl || '');



    setProfileError('');

    setProfilePassword('');

    setProfileModalOpen(false);

    router.push('/home');

  };



  return (

    <div className="relative min-h-screen h-screen overflow-hidden animate-fade-in">

      {/* Black background for dark mode or reels */}

      {mounted && (isDark || activeView === 'reels') && (

        <div className="absolute inset-0 bg-black" />

      )}

      

      {/* Background with custom gradient - only show in light mode and feed view */}

      {mounted && !isDark && activeView === 'feed' && (

        <>

          <div 
            className="absolute inset-0" 
            style={{
              background: 'linear-gradient(to bottom, #0D1D25 0%, #104C64 20%, #C6C6D0 40%, #D59D80 60%, #C0754D 80%, #B6410F 100%)'
            }}
          />

          {/* Glass effect layer */}
          <div className="absolute inset-0 backdrop-blur-3xl bg-white/5" />
          
          <div className="absolute inset-0 bg-gradient-radial from-white/10 via-transparent to-black/20" />

          <div 

            className="absolute inset-0 opacity-[0.06] mix-blend-overlay pointer-events-none"

            style={{ 

              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` 

            }}

          />

        </>

      )}

      

      {/* Content */}

      <div className="relative z-10 h-full flex flex-col">

        {/* Header with menu and theme toggle */}

        <div className="fixed top-0 left-0 right-0 z-50 flex justify-between items-start px-4 pt-8 pb-4">

          <div className="flex flex-col items-start gap-2">

            {mounted && activeView === 'feed' && (

              <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-sm ${isDark ? 'bg-gray-900 border-gray-700 text-gray-300' : 'bg-white/25 backdrop-blur-xl border-black/10 text-[#1a1a1a]'}`}>

                <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse" />

                <span className="font-bold">9,515 active</span>

              </div>

            )}

            {mounted && activeView === 'feed' && (

              <button

                onClick={() => setTheme(theme === 'dark' || theme === 'default' ? 'light' : 'dark')}

                className={`w-10 h-10 rounded-full border shadow flex items-center justify-center ${isDark ? 'bg-gray-900 border-gray-700 text-gray-200' : 'bg-white/25 backdrop-blur-xl border-black/10 text-[#1a1a1a]'}`}

                aria-label="Toggle dark mode"

                title={theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}

              >

                {theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}

              </button>

            )}

          </div>

          <div className="relative justify-self-end">

            {mounted && (

              <button

                onClick={() => setMenuOpen(v => !v)}

                className={`w-12 h-12 rounded-full border shadow flex items-center justify-center ${activeView === 'reels' ? 'bg-black/40 backdrop-blur-xl border-white/20' : isDark ? 'bg-gray-900 border-gray-700' : 'bg-white/25 backdrop-blur-xl border-black/10'}`}

                aria-haspopup="menu"

                aria-expanded={menuOpen}

              >

                {currentAvatarUrl ? (
                  <img src={currentAvatarUrl} alt="Profile" className="w-full h-full object-cover rounded-full" />
                ) : (
                  <span className={`font-black ${isDark || activeView === 'reels' ? 'text-white' : 'text-[#1a1a1a]'}`}>☺</span>
                )}

              </button>

            )}

            {mounted && menuOpen && (

              <div

                role="menu"

                className={`absolute right-0 mt-2 w-60 rounded-2xl border shadow-lg overflow-hidden z-50 ${

                  isDark ? 'bg-gray-900/95 border-gray-700' : 'bg-white/90 border-black/10'

                }`}

              >

                <div className={`${isDark ? 'text-gray-100' : 'text-[#1a1a1a]'} px-4 py-3`}>

                  <div className="text-sm opacity-70">Signed in as</div>

                  <div className="font-bold truncate">{currentUsername || 'Guest'}</div>

                  {currentEmail && <div className="text-xs opacity-70 truncate">{currentEmail}</div>}

                </div>

                <div className={`${isDark ? 'border-gray-700' : 'border-black/10'} border-t`} />

                <button

                  onClick={() => { setMenuOpen(false); router.push('/profile/me'); }}

                  className={`${isDark ? 'text-gray-100 hover:bg-white/5' : 'text-[#1a1a1a] hover:bg-black/5'} w-full text-left px-4 py-3 text-sm transition-colors`}

                >

                  Profile

                </button>

                <button

                  onClick={() => { setMenuOpen(false); router.push('/settings'); }}

                  className={`${isDark ? 'text-gray-100 hover:bg-white/5' : 'text-[#1a1a1a] hover:bg-black/5'} w-full text-left px-4 py-3 text-sm transition-colors`}

                >

                  Settings

                </button>

                <button

                  onClick={() => { setMenuOpen(false); router.push('/help'); }}

                  className={`${isDark ? 'text-gray-100 hover:bg-white/5' : 'text-[#1a1a1a] hover:bg-black/5'} w-full text-left px-4 py-3 text-sm transition-colors`}

                >

                  Help & Support

                </button>

                <div className={`${isDark ? 'border-gray-700' : 'border-black/10'} border-t`} />

                <button

                  onClick={() => { setMenuOpen(false); router.push('/#hero'); }}

                  className={`w-full text-left px-4 py-3 text-sm font-bold transition-colors ${

                    isDark ? 'text-red-400 hover:bg-red-500/10' : 'text-red-600 hover:bg-red-500/5'

                  }`}

                >

                  Sign out

                </button>

              </div>

            )}

          </div>

        </div>



        <Header activeView={activeView} />

        

        <main className="flex-1 overflow-hidden">

          {activeView === 'feed' ? (

            <div className="h-full overflow-y-auto pb-32 px-4 scrollbar-hide">

              <div className="max-w-md mx-auto space-y-6">

                <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>

                  <StoriesRow />

                </div>

                {mockPosts.map((post, index) => (

                  <div 

                    key={post.id} 

                    className="animate-fade-in" 

                    style={{ animationDelay: `${0.2 + index * 0.1}s` }}

                  >

                    <FeedCard post={post} />

                  </div>

                ))}

              </div>

            </div>

          ) : (

            <div className="h-full">

              <Reels reels={mockReels} />

            </div>

          )}

        </main>



        <BottomNavBar 

          activeView={activeView}

          onViewChange={setActiveView}

        />

      </div>



      {/* Floating profile switcher button in bottom-right */}

      {mounted && (

        <button

          onClick={() => {

            setProfileModalOpen(true);

            setProfileError('');

            setSelectedProfileId(null);

            setProfilePassword('');

            setProfileTab('switch');

          }}

          className="fixed bottom-28 right-6 z-40 w-14 h-14 rounded-full shadow-2xl border-2 border-white/80 bg-gradient-to-br from-[#F6D6B8] via-[#F2B8A2] to-[#EFAF93] flex items-center justify-center hover:scale-105 transition-transform"

          aria-label="Switch profile"

        >

          <span className="font-black text-[#1a1a1a] text-xl">☺</span>

        </button>

      )}



      {/* Profile switcher modal */}

      <AnimatePresence>

        {profileModalOpen && (

          <>

            <motion.div

              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"

              initial={{ opacity: 0 }}

              animate={{ opacity: 1 }}

              exit={{ opacity: 0 }}

              onClick={() => setProfileModalOpen(false)}

            />

            <motion.div

              className="fixed inset-0 flex items-center justify-center z-50 px-4"

              initial={{ opacity: 0, scale: 0.9 }}

              animate={{ opacity: 1, scale: 1 }}

              exit={{ opacity: 0, scale: 0.9 }}

              transition={{ type: 'spring', stiffness: 220, damping: 24 }}

            >

              <div

                className={`w-full max-w-md rounded-3xl border shadow-2xl p-6 space-y-4 ${

                  isDark

                    ? 'bg-[#05060A]/95 border-white/10'

                    : 'bg-gradient-to-b from-[#1F2430] via-[#1A1E28] to-[#10141E] border-white/15'

                }`}

                onClick={(e) => e.stopPropagation()}

              >

                <div className="flex items-center justify-between mb-2">

                  <div>

                    <h2 className="text-lg font-bold">Switch profile</h2>

                    <p className="text-xs opacity-70">Profiles are stored only on this device.</p>

                  </div>

                  <button

                    onClick={() => setProfileModalOpen(false)}

                    className="w-8 h-8 rounded-full flex items-center justify-center border border-white/20 hover:bg-white/10 text-sm"

                  >

                    ✕

                  </button>

                </div>



                {/* Tabs */}

                <div className="flex items-center gap-2">

                  <button

                    type="button"

                    onClick={() => {

                      setProfileTab('switch');

                      setProfileError('');

                    }}

                    className={`flex-1 py-2 rounded-xl border text-sm font-semibold transition-colors ${

                      profileTab === 'switch'

                        ? 'bg-white/10 border-white/30 text-white'

                        : 'bg-black/10 border-white/10 text-white/70 hover:text-white'

                    }`}

                  >

                    Switch profile

                  </button>

                  <button

                    type="button"

                    onClick={() => {

                      setProfileTab('add');

                      setSelectedProfileId(null);

                      setProfilePassword('');

                      setProfileError('');

                    }}

                    className={`flex-1 py-2 rounded-xl border text-sm font-semibold transition-colors ${

                      profileTab === 'add'

                        ? 'bg-white/10 border-white/30 text-white'

                        : 'bg-black/10 border-white/10 text-white/70 hover:text-white'

                    }`}

                  >

                    Add user

                  </button>

                </div>



                {profileTab === 'switch' ? (

                  <>

                    {/* Existing profiles list */}

                    {profiles.length > 0 ? (

                      <div className="space-y-2">

                        {profiles.map((p) => (

                          <button

                            key={p.id}

                            type="button"

                            onClick={() => {

                              setSelectedProfileId(p.id);

                              setProfilePassword('');

                              setProfileError('');

                            }}

                            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl border text-sm transition-colors ${

                              selectedProfileId === p.id

                                ? 'bg-white/10 border-white/30 text-white'

                                : 'bg-black/10 border-white/10 text-white/80 hover:border-white/25 hover:text-white'

                            }`}

                          >

                            <div className="flex items-center gap-3 flex-1 min-w-0">
                            {p.avatarUrl ? (
                              <img src={p.avatarUrl} alt={p.username} className="w-8 h-8 rounded-full object-cover border border-white/20" />
                            ) : (
                              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white text-xs font-bold">
                                {p.username[0]?.toUpperCase()}
                              </div>
                            )}
                            <div className="flex-1 min-w-0 text-left">
                              <div className="font-semibold truncate">{p.username}</div>
                              <div className="text-xs opacity-70 truncate">{p.email}</div>
                            </div>
                          </div>

                          </button>

                        ))}

                      </div>

                    ) : (

                      <p className="text-xs text-white/70">No profiles saved on this device yet. Use the Add user tab.</p>

                    )}



                    {/* Password entry for selected profile */}

                    {selectedProfileId && (

                      <form onSubmit={handleProfileLogin} className="space-y-2 pt-2">

                        <input

                          type="password"

                          placeholder="Enter password to unlock"

                          value={profilePassword}

                          onChange={(e) => setProfilePassword(e.target.value)}

                          className="w-full px-3 py-2 rounded-xl border text-sm bg-black/20 border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-orange-500/60"

                          required

                        />

                        {profileError && (

                          <p className="text-xs text-red-400">{profileError}</p>

                        )}

                        <button

                          type="submit"

                          className="w-full py-2 rounded-xl bg-gradient-to-r from-orange-400 to-pink-400 text-white text-sm font-semibold hover:shadow-md hover:scale-[1.01] transition-transform"

                        >

                          Continue as this profile

                        </button>

                      </form>

                    )}

                  </>

                ) : (

                  <form onSubmit={handleAddProfile} className="space-y-2">

                    <p className="text-xs text-white/70">Add a profile saved on this device.</p>

                    <input

                      type="text"

                      placeholder="Username"

                      value={newProfile.username}

                      onChange={(e) => setNewProfile(prev => ({ ...prev, username: e.target.value }))}

                      className="w-full px-3 py-2 rounded-xl border text-sm bg-black/20 border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-orange-500/60"

                      required

                    />

                    <input

                      type="email"

                      placeholder="Email"

                      value={newProfile.email}

                      onChange={(e) => setNewProfile(prev => ({ ...prev, email: e.target.value }))}

                      className="w-full px-3 py-2 rounded-xl border text-sm bg-black/20 border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-orange-500/60"

                      required

                    />

                    <input

                      type="password"

                      placeholder="Password (for this device only)"

                      value={newProfile.password}

                      onChange={(e) => setNewProfile(prev => ({ ...prev, password: e.target.value }))}

                      className="w-full px-3 py-2 rounded-xl border text-sm bg-black/20 border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-orange-500/60"

                      required

                    />

                    <button

                      type="submit"

                      className="w-full py-2 rounded-xl bg-white text-black text-sm font-semibold hover:bg-stone-100 transition-colors"

                    >

                      Save profile on this device

                    </button>

                  </form>

                )}

              </div>

            </motion.div>

          </>

        )}

      </AnimatePresence>



    </div>

  );

};



export default FeedPage;


'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Image from 'next/image';
import { TrendingUp, Flame, Zap, Code, Trophy, BookOpen, Rocket, UtensilsCrossed, MessageCircle, ArrowLeft } from 'lucide-react';
import { getUserPersona, isValidUserPersona } from '@/lib/userPersonas';
import { useTheme } from '@/components/ThemeProvider';

export default function UserTrendingPage() {
  const params = useParams();
  const router = useRouter();
  const username = params.username as string;
  const { theme } = useTheme();

  // Validate username
  useEffect(() => {
    if (!username || !isValidUserPersona(username)) {
      router.push('/trending');
    }
  }, [username, router]);

  const userPersona = getUserPersona(username);

  if (!userPersona) {
    return null;
  }

  // Personalized trending topics based on user
  const getTrendingTopics = () => {
    switch (username.toLowerCase()) {
      case 'aryan':
        return [
          { id: 1, title: 'Premier League Tactical Analysis', category: 'Football', icon: Trophy, trend: '+245%', posts: '15.2K', color: 'from-green-500 to-emerald-600', image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&q=80' },
          { id: 2, title: 'JavaScript Framework Wars 2026', category: 'Coding', icon: Code, trend: '+189%', posts: '12.8K', color: 'from-blue-500 to-cyan-600', image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80' },
          { id: 3, title: 'xG Statistics & Advanced Metrics', category: 'Football', icon: Trophy, trend: '+167%', posts: '9.4K', color: 'from-green-600 to-teal-600', image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80' },
          { id: 4, title: 'AI Code Generation Tools', category: 'Coding', icon: Code, trend: '+234%', posts: '18.7K', color: 'from-purple-500 to-indigo-600', image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80' },
          { id: 5, title: 'Formation Tactics Deep Dive', category: 'Football', icon: Trophy, trend: '+145%', posts: '7.9K', color: 'from-green-500 to-lime-600', image: 'https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=800&q=80' },
          { id: 6, title: 'TypeScript 5.5 Updates', category: 'Coding', icon: Code, trend: '+178%', posts: '11.3K', color: 'from-blue-600 to-indigo-600', image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800&q=80' }
        ];
      
      case 'yash':
        return [
          { id: 1, title: 'India vs Australia LIVE!', category: 'Cricket', icon: Flame, trend: '+892%', posts: '45.2K', color: 'from-red-500 to-orange-600', live: true, image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&q=80' },
          { id: 2, title: 'Monaco GP Race Highlights', category: 'F1', icon: Zap, trend: '+678%', posts: '38.9K', color: 'from-red-600 to-pink-600', live: true, image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800&q=80' },
          { id: 3, title: 'Virat Kohli Century Watch', category: 'Cricket', icon: Trophy, trend: '+445%', posts: '29.1K', color: 'from-blue-500 to-cyan-600', image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&q=80' },
          { id: 4, title: 'Verstappen vs Hamilton Battle', category: 'F1', icon: Zap, trend: '+534%', posts: '31.5K', color: 'from-purple-500 to-pink-600', image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&q=80' },
          { id: 5, title: 'IPL 2026 Mega Auction', category: 'Cricket', icon: Flame, trend: '+389%', posts: '22.7K', color: 'from-orange-500 to-red-600', image: 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=800&q=80' },
          { id: 6, title: 'F1 Qualifying Results', category: 'F1', icon: Trophy, trend: '+267%', posts: '19.4K', color: 'from-indigo-500 to-purple-600', image: 'https://images.unsplash.com/photo-1510284876186-b1a84b94a318?w=800&q=80' }
        ];
      
      case 'amisha':
        return [
          { id: 1, title: 'SpaceX Starship Launch Today', category: 'Space', icon: Rocket, trend: '+756%', posts: '42.3K', color: 'from-purple-500 to-pink-600', live: true, image: 'https://images.unsplash.com/photo-1516849677043-ef67c9557e16?w=800&q=80' },
          { id: 2, title: 'Booker Prize 2026 Shortlist', category: 'Books', icon: BookOpen, trend: '+234%', posts: '18.9K', color: 'from-amber-500 to-orange-600', image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800&q=80' },
          { id: 3, title: 'James Webb Space Telescope Discovery', category: 'Space', icon: Rocket, trend: '+589%', posts: '35.7K', color: 'from-indigo-500 to-purple-600', image: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=800&q=80' },
          { id: 4, title: 'Authentic Italian Pasta Recipes', category: 'Food', icon: UtensilsCrossed, trend: '+312%', posts: '21.2K', color: 'from-red-500 to-pink-600', image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80' },
          { id: 5, title: 'Must-Read Books 2026', category: 'Books', icon: BookOpen, trend: '+445%', posts: '28.1K', color: 'from-yellow-500 to-amber-600', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&q=80' },
          { id: 6, title: 'Exoplanet in Habitable Zone Found', category: 'Space', icon: Rocket, trend: '+423%', posts: '25.8K', color: 'from-blue-500 to-purple-600', image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800&q=80' }
        ];
      
      case 'chaitanya':
        return [
          { id: 1, title: 'Who Wins El Clásico? Fan Poll', category: 'Football', icon: MessageCircle, trend: '+823%', posts: '52.1K', color: 'from-green-500 to-teal-600', live: true, image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&q=80' },
          { id: 2, title: 'Dhoni vs Kohli: Greatest Captain?', category: 'Cricket', icon: MessageCircle, trend: '+667%', posts: '41.5K', color: 'from-blue-500 to-cyan-600', image: 'https://images.unsplash.com/photo-1593341646782-e0b495cff86d?w=800&q=80' },
          { id: 3, title: 'IPL vs BBL vs PSL - Debate', category: 'Cricket', icon: Trophy, trend: '+445%', posts: '28.9K', color: 'from-orange-500 to-red-600', image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800&q=80' },
          { id: 4, title: 'Messi vs Ronaldo: 2026 Edition', category: 'Football', icon: Flame, trend: '+578%', posts: '36.2K', color: 'from-purple-500 to-pink-600', image: 'https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=800&q=80' },
          { id: 5, title: 'Best Premier League Signing?', category: 'Football', icon: MessageCircle,trend: '+389%', posts: '24.7K', color: 'from-green-600 to-emerald-600', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&q=80' },
          { id: 6, title: 'India Tour Squad Selection Debate', category: 'Cricket', icon: MessageCircle, trend: '+312%', posts: '19.8K', color: 'from-blue-600 to-indigo-600', image: 'https://images.unsplash.com/photo-1628779238951-d748a6c6e0d2?w=800&q=80' }
        ];
      
      default:
        return [];
    }
  };

  const trendingTopics = getTrendingTopics();

  return (
    <div className="min-h-screen pb-24 overflow-x-hidden relative">
      {/* Background with gradient - different for light/dark mode */}
      {theme === 'light' ? (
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
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-gradient-to-b from-[#F6D6B8] via-[#F2B8A2] to-black" />
          <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/20" />
        </>
      )}
      <div 
        className="absolute inset-0 opacity-[0.04] mix-blend-overlay pointer-events-none"
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` 
        }}
      />
      
      {/* Content */}
      <div className="relative z-10">
        {/* Back Button */}
        <div className="px-4 pt-6">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-xl border-2 border-white/20 rounded-full text-white font-semibold hover:bg-white/20 transition-all shadow-lg"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>
        </div>
        
        {/* Hero Section */}
        <div className="px-4 pt-6 pb-8">
          <div className="relative max-w-6xl mx-auto bg-white/10 backdrop-blur-xl rounded-3xl border-2 border-orange-500/30 shadow-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-transparent to-orange-500/10 pointer-events-none" />
            
            <div className="relative p-8 md:p-12">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-2xl font-black text-white">
                    {userPersona.name[0]}
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-white">
                      {userPersona.name}&apos;s Trending
                    </h2>
                    <p className="text-white/70 text-sm">
                      {userPersona.description} • {userPersona.style}
                    </p>
                  </div>
                </div>
                
                <h1 className="text-4xl md:text-5xl font-black text-white leading-tight pt-4">
                  Personalized Just<br/>For You.
                </h1>
                
                <p className="text-white/80 text-lg">
                  Discover what&apos;s trending in {userPersona.interests.join(', ')}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {userPersona.interests.map((interest) => (
                    <span 
                      key={interest}
                      className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-semibold"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trending Topics Grid */}
        <div className="px-4 pb-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-black text-white flex items-center gap-2">
                <TrendingUp className="w-6 h-6" />
                Hot Right Now
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {trendingTopics.map((topic, index) => {
                const Icon = topic.icon;
                return (
                  <div
                    key={topic.id}
                    className="group relative bg-white/10 backdrop-blur-xl rounded-2xl border-2 border-white/20 overflow-hidden hover:bg-white/15 hover:border-orange-500/50 transition-all cursor-pointer"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {topic.live && (
                      <div className="absolute top-4 right-4 z-10">
                        <span className="px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-full flex items-center gap-1 animate-pulse">
                          <span className="w-2 h-2 bg-white rounded-full animate-ping" />
                          LIVE
                        </span>
                      </div>
                    )}

                    {/* Image Section */}
                    <div className="relative h-48 overflow-hidden">
                      <Image 
                        src={topic.image} 
                        alt={topic.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                      <div className={`absolute bottom-4 left-4 w-12 h-12 rounded-xl bg-gradient-to-br ${topic.color} flex items-center justify-center shadow-lg`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-6">

                      <h3 className="text-white font-bold text-lg mb-2 group-hover:text-orange-300 transition-colors">
                        {topic.title}
                      </h3>

                      <div className="flex items-center gap-3 text-sm">
                        <span className="px-2 py-1 bg-white/10 rounded-full text-white/80 font-medium">
                          {topic.category}
                        </span>
                        <span className="text-green-400 font-bold flex items-center gap-1">
                          <TrendingUp className="w-4 h-4" />
                          {topic.trend}
                        </span>
                      </div>

                      <div className="mt-3 text-white/60 text-sm">
                        {topic.posts} posts
                      </div>
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500/0 via-orange-500/5 to-orange-500/0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Back to Home */}
        <div className="px-4 pb-8">
          <div className="max-w-6xl mx-auto text-center">
            <button
              onClick={() => router.push('/home')}
              className="px-6 py-3 bg-white/10 backdrop-blur-xl border-2 border-white/20 rounded-full text-white font-semibold hover:bg-white/20 hover:border-orange-500/50 transition-all"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

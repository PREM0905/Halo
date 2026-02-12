'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { TrendingUp, Globe, Rocket, Heart, Gamepad, User, Zap, Atom, Bitcoin, Cloud, Activity, Camera, Film, CircleDot, MessageSquare, Flame } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';

export default function TrendingPage() {
  const router = useRouter();
  const { theme } = useTheme();

  const trendingTopics = [
    { id: 'crypto', label: 'Crypto', icon: Bitcoin, color: 'from-yellow-500 to-orange-500', image: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=400&q=80' },
    { id: 'climate', label: 'Climate', icon: Cloud, color: 'from-green-500 to-emerald-500', image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&q=80' },
    { id: 'space', label: 'Space', icon: Rocket, color: 'from-purple-500 to-pink-500', image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&q=80' },
    { id: 'health', label: 'Health', icon: Activity, color: 'from-red-500 to-pink-500', image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=80' },
    { id: 'gaming', label: 'Gaming', icon: Gamepad, color: 'from-blue-500 to-cyan-500', image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&q=80' },
    { id: 'politics', label: 'Politics', icon: User, color: 'from-indigo-500 to-purple-500', image: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=400&q=80' },
    { id: 'energy', label: 'Energy', icon: Zap, color: 'from-yellow-400 to-orange-400', image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=400&q=80' },
    { id: 'future', label: 'Future', icon: Atom, color: 'from-cyan-500 to-blue-500', image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80' }
  ];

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
        {/* Hero Section */}
        <div className="px-4 pt-12 pb-8">
          <div className="relative max-w-6xl mx-auto bg-white/10 backdrop-blur-xl rounded-3xl border-2 border-orange-500/30 shadow-2xl overflow-hidden">
            {/* Orange Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-transparent to-orange-500/10 pointer-events-none" />
            
            <div className="relative p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center">
              {/* Left Content */}
              <div className="space-y-6">
                <p className="text-white text-sm uppercase tracking-wider font-bold bg-gradient-to-r from-transparent via-white to-transparent bg-clip-text text-transparent bg-gradient-to-r from-[#FFB89A] via-[#FFD700] to-[#FF6B6B] bg-clip-text">
  <span className="text-white">Latest Trends & News</span>
</p>
                <h1 className="text-5xl md:text-6xl font-black text-white leading-tight">
                  Global Trends.<br/>
                  Breaking News.
                </h1>
                <p className="text-white/80 text-lg">
                  Real-time updates on technology, finance, and culture.
                </p>

                {/* Stats */}
                <div className="flex gap-6 pt-4">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full bg-white/5 backdrop-blur-md border-2 border-orange-500 flex flex-col items-center justify-center">
                      <span className="text-white font-bold text-sm">LIVE</span>
                      <span className="text-white/60 text-[10px]">Stories</span>
                    </div>
                    <div className="absolute inset-0 rounded-full border-2 border-orange-500 animate-ping opacity-20" />
                  </div>
                  <div className="w-20 h-20 rounded-full bg-white/5 backdrop-blur-md border-2 border-orange-500 flex flex-col items-center justify-center">
                    <span className="text-white font-bold text-sm">24/7</span>
                    <span className="text-white/60 text-[10px]">Coverage</span>
                  </div>
                  <div className="w-20 h-20 rounded-full bg-white/5 backdrop-blur-md border-2 border-orange-500 flex flex-col items-center justify-center">
                    <span className="text-white font-bold text-sm">1M+</span>
                    <span className="text-white/60 text-[10px]">Readers</span>
                  </div>
                </div>

                <button className="px-8 py-3 bg-white/10 backdrop-blur-md border border-orange-500/50 rounded-full text-white font-semibold hover:bg-white/20 transition-all hover:scale-105 shadow-lg">
                  Read Top Story
                </button>
              </div>

              {/* Right Image Collage */}
              <div className="relative h-80 md:h-96">
                <div className="absolute right-0 top-0 w-full h-full">
                  <img 
                    src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&q=80" 
                    alt="Digital Data"
                    className="absolute top-0 right-0 w-48 h-56 object-cover rounded-2xl shadow-2xl border border-orange-500/30 transform rotate-3"
                  />
                  <img 
                    src="https://images.unsplash.com/photo-1612810806695-30f7a8258391?w=600&q=80" 
                    alt="Red Bull F1 Racing Car"
                    className="absolute top-20 right-20 w-48 h-56 object-cover rounded-2xl shadow-2xl border border-orange-500/30 transform -rotate-6"
                  />
                  <img 
                    src="https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=600&q=80" 
                    alt="globe"
                    className="absolute bottom-0 right-8 w-40 h-48 object-cover rounded-2xl shadow-2xl border border-orange-500/30"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

      {/* Featured & Grid Section */}
      <div className="px-4 pb-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {/* Left: Three Feature Cards */}
          <div className="md:col-span-2 space-y-4">
            {/* AI Card */}
            <div className="relative bg-black backdrop-blur-xl rounded-2xl border-2 border-black overflow-hidden hover:scale-[1.02] transition-all group">
              <div className="absolute inset-0 bg-gradient-to-r from-[#F2B8A2]/20 to-transparent pointer-events-none" />
              <div className="flex items-center gap-4 p-6">
                <img 
                  src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&q=80" 
                  alt="AI"
                  className="w-24 h-24 object-cover rounded-xl"
                />
                <div className="flex-1">
                  <h3 className="text-white font-bold text-xl mb-2">The AI Revolution</h3>
                  <p className="text-white/60 text-sm mb-3">Neural networks reshaping industries</p>
                  <button className="px-6 py-2 bg-[#F2B8A2] backdrop-blur-md border border-black rounded-full text-black text-sm font-semibold hover:bg-[#FFB89A] transition-all">
                    Read
                  </button>
                </div>
              </div>
            </div>

            {/* Finance Card */}
            <div className="relative bg-black backdrop-blur-xl rounded-2xl border-2 border-black overflow-hidden hover:scale-[1.02] transition-all group">
              <div className="absolute inset-0 bg-gradient-to-r from-[#F2B8A2]/20 to-transparent pointer-events-none" />
              <div className="flex items-center gap-4 p-6">
                <img 
                  src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&q=80" 
                  alt="Finance"
                  className="w-24 h-24 object-cover rounded-xl"
                />
                <div className="flex-1">
                  <h3 className="text-white font-bold text-xl mb-2">Market Watch</h3>
                  <p className="text-white/60 text-sm mb-3">Global markets surge to new heights</p>
                  <button className="px-6 py-2 bg-[#F2B8A2] backdrop-blur-md border border-black rounded-full text-black text-sm font-semibold hover:bg-[#FFB89A] transition-all">
                    Read
                  </button>
                </div>
              </div>
            </div>

            {/* Art Card */}
            <div className="relative bg-black backdrop-blur-xl rounded-2xl border-2 border-black overflow-hidden hover:scale-[1.02] transition-all group">
              <div className="absolute inset-0 bg-gradient-to-r from-[#F2B8A2]/20 to-transparent pointer-events-none" />
              <div className="flex items-center gap-4 p-6">
                <img 
                  src="https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=400&q=80" 
                  alt="Art"
                  className="w-24 h-24 object-cover rounded-xl"
                />
                <div className="flex-1">
                  <h3 className="text-white font-bold text-xl mb-2">Cultural Shift</h3>
                  <p className="text-white/60 text-sm mb-3">Digital art transforms galleries</p>
                  <button className="px-6 py-2 bg-[#F2B8A2] backdrop-blur-md border border-black rounded-full text-black text-sm font-semibold hover:bg-[#FFB89A] transition-all">
                    Read
                  </button>
                </div>
              </div>
            </div>

            {/* Red Bull F1 Card */}
            <div className="relative bg-black backdrop-blur-xl rounded-2xl border-2 border-black overflow-hidden hover:scale-[1.02] transition-all group">
              <div className="absolute inset-0 bg-gradient-to-r from-[#F2B8A2]/20 to-transparent pointer-events-none" />
              <div className="flex items-center gap-4 p-6">
                <img 
                  src="https://images.unsplash.com/photo-1612810806695-30f7a8258391?w=400&q=80" 
                  alt="Red Bull F1"
                  className="w-24 h-24 object-cover rounded-xl"
                />
                <div className="flex-1">
                  <h3 className="text-white font-bold text-xl mb-2">Max Verstappen Dominance</h3>
                  <p className="text-white/60 text-sm mb-3">Red Bull F1 sets new championship records</p>
                  <button className="px-6 py-2 bg-[#F2B8A2] backdrop-blur-md border border-black rounded-full text-black text-sm font-semibold hover:bg-[#FFB89A] transition-all">
                    Read
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Trending Grid */}
          <div className="bg-black backdrop-blur-xl rounded-2xl border-2 border-black p-6">
            <h2 className="text-white font-extrabold text-3xl mb-6 flex items-center gap-2 drop-shadow-lg">
              <Flame className="w-6 h-6 text-orange-500" />
              Trending Now
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {trendingTopics.map((topic) => {
                const Icon = topic.icon;
                return (
                  <button
                    key={topic.id}
                    className="aspect-square bg-[#F2B8A2] backdrop-blur-md rounded-xl border-2 border-black hover:bg-[#FFB89A] hover:scale-105 transition-all group relative overflow-hidden"
                  >
                    {/* Background Image */}
                    <img 
                      src={topic.image}
                      alt={topic.label}
                      className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-50 transition-opacity"
                    />
                    
                    <div className="relative h-full flex flex-col items-center justify-center gap-2 p-3 z-10">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${topic.color} flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-black text-xs font-bold drop-shadow-lg">{topic.label}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50">
        <div className="max-w-md mx-auto px-6 py-4 bg-black/40 backdrop-blur-2xl border-t border-white/10 rounded-t-3xl">
          <div className="flex items-center justify-around">
            <button onClick={() => router.push('/home')} className="flex flex-col items-center space-y-1 text-white/70 hover:text-white transition-colors">
              <Film className="w-6 h-6" />
              <span className="text-xs font-medium">Reels</span>
            </button>
            <button className="flex flex-col items-center space-y-1 text-orange-500">
              <div className="relative">
                <Flame className="w-6 h-6" />
                <div className="absolute inset-0 animate-pulse">
                  <Flame className="w-6 h-6 text-orange-500/50" />
                </div>
              </div>
              <span className="text-xs font-medium">Trending</span>
            </button>
            <button onClick={() => router.push('/camera')} className="relative -mt-8">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-peach-500 flex items-center justify-center shadow-2xl border-4 border-black/20 hover:scale-110 transition-transform">
                <Camera className="w-8 h-8 text-white" />
              </div>
              <div className="absolute inset-0 rounded-full border-4 border-orange-500/30 animate-ping" />
            </button>
            <button onClick={() => router.push('/orbits')} className="flex flex-col items-center space-y-1 text-white/70 hover:text-white transition-colors">
              <CircleDot className="w-6 h-6" />
              <span className="text-xs font-medium">Orbits</span>
            </button>
            <button onClick={() => router.push('/messages')} className="flex flex-col items-center space-y-1 text-white/70 hover:text-white transition-colors">
              <MessageSquare className="w-6 h-6" />
              <span className="text-xs font-medium">Messages</span>
            </button>
          </div>
        </div>
      </nav>
    </div>
    </div>
  );
}

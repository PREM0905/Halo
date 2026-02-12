'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { Compass, TrendingUp, Camera, Circle, MessageSquare, Home } from 'lucide-react';
import { useCurrentUser } from '@/hooks/useCurrentUser';

interface BottomNavBarProps {
  onOrbitClick?: () => void;
  activeView?: 'feed' | 'reels';
  onViewChange?: (view: 'feed' | 'reels') => void;
}

const BottomNavBar = ({ onOrbitClick, activeView, onViewChange }: BottomNavBarProps) => {
  const router = useRouter();
  const { username } = useCurrentUser();

  const handleCameraClick = () => {
    // Open camera instantly
    console.log('Opening camera');
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[60]">
      <div className="w-full max-w-md mx-auto bg-[rgba(255, 220, 200, 0.55)] backdrop-blur-xl rounded-t-3xl border-t border-black/10 shadow-lg">
        <div className="flex items-center justify-around py-3">
          <button 
            onClick={() => onViewChange?.(activeView === 'feed' ? 'reels' : 'feed')} 
            className={`flex flex-col items-center transition-colors active:scale-95 ${(activeView === 'reels' || activeView === 'feed') ? 'text-[#1E1E1E]' : 'text-[#1E1E1E]/70 hover:text-[#1E1E1E]/70'}`}
          >
            {activeView === 'reels' ? (
              <>
                <Home className="w-6 h-6" />
                <span className="text-xs font-medium mt-1">Home</span>
              </>
            ) : (
              <>
                <Compass className="w-6 h-6" />
                <span className="text-xs font-medium mt-1">Reels</span>
              </>
            )}
          </button>
          <button 
            onClick={() => router.push(`/${username}/trending`)} 
            className="flex flex-col items-center text-[#1E1E1E] hover:text-[#1E1E1E]/70 transition-colors active:scale-95"
          >
            <TrendingUp className="w-6 h-6" />
            <span className="text-xs font-medium mt-1">Trending</span>
          </button>
          <button 
            onClick={handleCameraClick}
            className="relative active:scale-95 transition-transform"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-[#FF6B6B] to-[#F6D6B8] rounded-full flex items-center justify-center -translate-y-2 shadow-xl hover:shadow-2xl hover:scale-105 transition-all border-4 border-white/50 animate-pulse-slow">
              <Camera className="w-8 h-8 text-white" />
            </div>
          </button>
          <button 
            onClick={() => (onOrbitClick ? onOrbitClick() : router.push('/orbits'))}
            className="flex flex-col items-center text-[#1E1E1E] hover:text-[#1E1E1E]/70 transition-colors active:scale-95"
          >
            <Circle className="w-6 h-6" />
            <span className="text-xs font-medium mt-1">Orbits</span>
          </button>
          <button 
            onClick={() => router.push('/messages')} 
            className="flex flex-col items-center text-[#1E1E1E] hover:text-[#1E1E1E]/70 transition-colors active:scale-95"
          >
            <MessageSquare className="w-6 h-6" />
            <span className="text-xs font-medium mt-1">Messages</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BottomNavBar;

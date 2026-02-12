"use client";
import React, { useState, useRef, useEffect } from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Volume2, VolumeX, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Reel {
  id: number;
  videoUrl: string;
  user: string;
  caption: string;
  likes: number;
  comments: number;
  avatar?: string;
}

interface ReelsProps {
  reels: Reel[];
}

const Reels = ({ reels }: ReelsProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [pausedVideos, setPausedVideos] = useState<{ [key: number]: boolean }>({});
  const [likedVideos, setLikedVideos] = useState<{ [key: number]: boolean }>({});
  const [savedVideos, setSavedVideos] = useState<{ [key: number]: boolean }>({});
  const videoRefs = useRef<{ [key: number]: HTMLVideoElement | null }>({});
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartY = useRef<number>(0);
  const touchEndY = useRef<number>(0);

  // Initialize all videos as muted by default (Instagram style)
  const [mutedVideos, setMutedVideos] = useState<{ [key: number]: boolean }>(() => {
    const initialMuted: { [key: number]: boolean } = {};
    reels.forEach(reel => {
      initialMuted[reel.id] = true;
    });
    return initialMuted;
  });

  // Handle video playback based on current index
  useEffect(() => {
    Object.keys(videoRefs.current).forEach(key => {
      const id = parseInt(key);
      const video = videoRefs.current[id];
      if (video) {
        if (id === reels[currentIndex]?.id && !pausedVideos[id]) {
          video.play().catch(err => console.log('Play error:', err));
        } else {
          video.pause();
        }
      }
    });
  }, [currentIndex, pausedVideos, reels]);

  const handleScroll = () => {
    if (!containerRef.current) return;
    const scrollTop = containerRef.current.scrollTop;
    const containerHeight = containerRef.current.clientHeight;
    const newIndex = Math.round(scrollTop / containerHeight);
    if (newIndex !== currentIndex && newIndex >= 0 && newIndex < reels.length) {
      setCurrentIndex(newIndex);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = () => {
    const diff = touchStartY.current - touchEndY.current;
    if (Math.abs(diff) < 50) return; // Ignore small movements

    const containerHeight = containerRef.current?.clientHeight || 0;
    if (diff > 0 && currentIndex < reels.length - 1) {
      // Swipe up - next video
      containerRef.current?.scrollTo({
        top: (currentIndex + 1) * containerHeight,
        behavior: 'smooth'
      });
    } else if (diff < 0 && currentIndex > 0) {
      // Swipe down - previous video
      containerRef.current?.scrollTo({
        top: (currentIndex - 1) * containerHeight,
        behavior: 'smooth'
      });
    }
  };

  const toggleMute = (reelId: number) => {
    setMutedVideos(prev => ({ ...prev, [reelId]: !prev[reelId] }));
  };

  const togglePlayPause = (reelId: number) => {
    setPausedVideos(prev => ({ ...prev, [reelId]: !prev[reelId] }));
  };

  const toggleLike = (reelId: number) => {
    setLikedVideos(prev => ({ ...prev, [reelId]: !prev[reelId] }));
  };

  const toggleSave = (reelId: number) => {
    setSavedVideos(prev => ({ ...prev, [reelId]: !prev[reelId] }));
  };

  return (
    <div
      ref={containerRef}
      className="h-full w-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide bg-black"
      onScroll={handleScroll}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
    >
      {reels.map((reel) => {
        const isMuted = mutedVideos[reel.id] !== false;
        const isPaused = pausedVideos[reel.id] === true;
        const isLiked = likedVideos[reel.id] === true;
        const isSaved = savedVideos[reel.id] === true;

        return (
          <div 
            key={reel.id} 
            className="relative h-full w-full snap-start snap-always"
          >
            {/* Video */}
            <video
              ref={(el) => { videoRefs.current[reel.id] = el; }}
              className="absolute inset-0 w-full h-full object-cover"
              src={reel.videoUrl}
              loop
              playsInline
              muted={isMuted}
              onClick={() => togglePlayPause(reel.id)}
            />

            {/* Play/Pause Overlay */}
            <AnimatePresence>
              {isPaused && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                >
                  <div className="w-20 h-20 bg-black/50 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <Play className="w-10 h-10 text-white ml-1" fill="white" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Top gradient overlay */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/40 to-transparent pointer-events-none" />

            {/* Bottom content overlay */}
            <div className="absolute bottom-0 left-0 right-0 pb-4 px-4 bg-gradient-to-t from-black/60 via-black/30 to-transparent">
              <div className="flex items-end justify-between">
                {/* Left side - User info and caption */}
                <div className="flex-1 pb-4">
                  {/* User info */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-orange-400 p-0.5">
                      <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center text-white font-bold text-sm">
                        {reel.user[0].toUpperCase()}
                      </div>
                    </div>
                    <span className="text-white font-semibold text-sm">{reel.user}</span>
                    <button className="px-4 py-1 bg-transparent border border-white rounded-lg text-white text-xs font-semibold hover:bg-white/10 transition-colors">
                      Follow
                    </button>
                  </div>

                  {/* Caption */}
                  <p className="text-white text-sm mb-2 line-clamp-2">
                    {reel.caption}
                  </p>

                  {/* Audio info */}
                  <div className="flex items-center gap-2 text-white text-xs">
                    <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
                    </svg>
                    <span className="truncate">Original audio - {reel.user}</span>
                  </div>
                </div>

                {/* Right side - Action buttons */}
                <div className="flex flex-col items-center gap-6 pb-4 ml-2">
                  {/* Like button */}
                  <button 
                    onClick={() => toggleLike(reel.id)}
                    className="flex flex-col items-center gap-1 active:scale-90 transition-transform"
                  >
                    <div className={`transition-all ${isLiked ? 'animate-like' : ''}`}>
                      <Heart 
                        className={`w-7 h-7 ${isLiked ? 'text-red-500 fill-red-500' : 'text-white'}`}
                        strokeWidth={2}
                      />
                    </div>
                    <span className="text-white text-xs font-medium">
                      {isLiked ? reel.likes + 1 : reel.likes}
                    </span>
                  </button>

                  {/* Comment button */}
                  <button className="flex flex-col items-center gap-1 active:scale-90 transition-transform">
                    <MessageCircle className="w-7 h-7 text-white" strokeWidth={2} />
                    <span className="text-white text-xs font-medium">{reel.comments}</span>
                  </button>

                  {/* Share button */}
                  <button className="flex flex-col items-center gap-1 active:scale-90 transition-transform">
                    <Send className="w-7 h-7 text-white" strokeWidth={2} />
                  </button>

                  {/* Save button */}
                  <button 
                    onClick={() => toggleSave(reel.id)}
                    className="flex flex-col items-center gap-1 active:scale-90 transition-transform"
                  >
                    <Bookmark 
                      className={`w-7 h-7 text-white ${isSaved ? 'fill-white' : ''}`}
                      strokeWidth={2}
                    />
                  </button>

                  {/* More button */}
                  <button className="active:scale-90 transition-transform">
                    <MoreHorizontal className="w-7 h-7 text-white" strokeWidth={2} />
                  </button>

                  {/* Mute/Unmute button */}
                  <button 
                    onClick={() => toggleMute(reel.id)}
                    className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center active:scale-90 transition-transform"
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4 text-white" strokeWidth={2} />
                    ) : (
                      <Volume2 className="w-4 h-4 text-white" strokeWidth={2} />
                    )}
                  </button>

                  {/* Album cover (animated) */}
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500 to-orange-400 p-0.5 animate-spin-slow">
                    <div className="w-full h-full rounded-lg bg-gray-800 flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>


          </div>
        );
      })}

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        @keyframes like {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.2);
          }
        }
        .animate-like {
          animation: like 0.3s ease-in-out;
        }
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Reels;

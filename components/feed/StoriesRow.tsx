'use client';
import React from 'react';
import { Plus } from 'lucide-react';

const StoriesRow = () => {
  const handleYourStoryClick = () => {
    // Open camera
    console.log('Opening camera for your story');
  };

  const handleStoryClick = (username: string) => {
    // Open story viewer
    console.log(`Opening story for ${username}`);
  };

  return (
    <div className="w-full mb-6 pt-20">
      <div className="px-4 py-4 rounded-3xl bg-[rgba(255, 220, 200, 0.55)] backdrop-blur-xl border border-black/10 shadow-lg">
        <div className="flex items-center space-x-4 overflow-x-auto scrollbar-hide">
          {/* Your Story */}
          <div className="flex-shrink-0 flex flex-col items-center space-y-2">
            <div 
              onClick={handleYourStoryClick}
              className="w-16 h-16 rounded-full bg-gradient-to-br from-[#F6D6B8] to-[#F2B8A2] flex items-center justify-center cursor-pointer border-2 border-white/30 shadow-md hover:scale-105 transition-transform"
            >
              <span className="text-2xl text-white">+</span>
            </div>
            <span className="text-xs text-white font-medium">Your Story</span>
          </div>

          {/* Other Stories */}
          {['aurora', 'kai', 'lila', 'ryker', 'seraphina'].map((username, idx) => (
            <div key={username} className="flex-shrink-0 flex flex-col items-center space-y-2">
              <div 
                onClick={() => handleStoryClick(username)}
                className="w-16 h-16 rounded-full p-0.5 bg-gradient-to-tr from-[#FF6B6B] to-[#FF8E53] shadow-md hover:scale-105 transition-transform cursor-pointer"
              >
                <div className="w-full h-full bg-white rounded-full p-0.5">
                  <div className="w-full h-full rounded-full overflow-hidden">
                    <img 
                      src={`https://i.pravatar.cc/150?img=${idx + 15}`}
                      alt={username}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
              <span className="text-xs text-white font-medium">{username}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StoriesRow;

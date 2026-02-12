'use client';
import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, Bookmark } from 'lucide-react';

interface FeedCardProps {
  post: {
    id: number;
    imageUrl: string;
    account?: string;
    avatar?: string;
    caption?: string;
    likes: number;
    comments: number;
    shares?: number;
    isLiked: boolean;
    isSaved?: boolean;
  };
}

const FeedCard = ({ post }: FeedCardProps) => {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [isSaved, setIsSaved] = useState(post.isSaved || false);
  const [likeCount, setLikeCount] = useState(post.likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
  };

  const handleComment = () => {
    console.log('Opening comments for post', post.id);
  };

  const handleShare = () => {
    console.log('Sharing post', post.id);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
    console.log(isSaved ? 'Unsaved post' : 'Saved post', post.id);
  };

  return (
    <div className="mb-6 rounded-[32px] shadow-2xl overflow-hidden bg-black border-2 border-black">
      {/* Polaroid Style Post */}
      <div className="w-full aspect-[4/5] relative overflow-hidden">
        {/* Background Image */}
        <img
          src={post.imageUrl}
          alt={`Post ${post.id}`}
          className="w-full h-full object-cover transition-opacity duration-500"
          loading="lazy"
        />
        
        {/* Polaroid Header Overlay - Profile & Caption */}
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/80 via-black/50 to-transparent p-4 pb-20">
          <div className="flex items-start gap-3 mb-3">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-lg flex-shrink-0">
              <img 
                src={`https://i.pravatar.cc/150?img=${post.id}`}
                alt={post.account || 'User'}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-bold text-white text-base mb-1 drop-shadow-lg">
                @{post.account || 'unknown'}
              </div>
              {post.caption && (
                <div className="text-white text-sm leading-relaxed drop-shadow-lg line-clamp-3">
                  {post.caption}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interaction Bar */}
      <div className="p-4">
        {/* Interaction Pills */}
        <div className="flex items-center justify-around bg-[#F2B8A2] rounded-full px-6 py-3 shadow-lg">
          {/* Like Button */}
          <button 
            onClick={handleLike}
            className="flex items-center space-x-2 text-[#1E1E1E] hover:scale-110 transition-transform active:scale-95"
          >
            <span className="text-xl">❤️</span>
            <span className="text-sm font-semibold">{likeCount}</span>
          </button>

          {/* Comment Button */}
          <button 
            onClick={handleComment}
            className="flex items-center space-x-2 text-[#1E1E1E] hover:scale-110 transition-transform active:scale-95"
          >
            <span className="text-xl">💬</span>
            <span className="text-sm font-semibold">{post.comments}</span>
          </button>

          {/* Share Button */}
          <button 
            onClick={handleShare}
            className="flex items-center space-x-2 text-[#1E1E1E] hover:scale-110 transition-transform active:scale-95"
          >
            <span className="text-xl">✈️</span>
            <span className="text-sm font-semibold">{post.shares || 0}</span>
          </button>

          {/* Save Button */}
          <button 
            onClick={handleSave}
            className="text-[#1E1E1E] hover:scale-110 transition-transform active:scale-95"
          >
            <span className="text-xl">🔖</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedCard;

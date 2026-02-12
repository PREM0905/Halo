import React, { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark } from 'lucide-react';

interface InteractionBarProps {
  post: {
    likes: number;
    comments: number;
    shares: number;
    isLiked: boolean;
    isSaved: boolean;
  };
}

const InteractionBar: React.FC<InteractionBarProps> = ({ post }) => {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [isSaved, setIsSaved] = useState(post.isSaved);
  const [likes, setLikes] = useState(post.likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
  };

  return (
    <div className="flex items-center justify-around bg-[#FFDAB9]/80 backdrop-blur-md rounded-full px-6 py-3 shadow-lg border border-black/10">
      <button 
        onClick={handleLike} 
        className="flex items-center space-x-2 text-[#1a1a1a] hover:scale-110 transition-transform active:scale-95 group"
      >
        <Heart 
          className={`w-5 h-5 transition-colors ${isLiked ? 'text-red-500 fill-current' : 'group-hover:text-red-400'}`} 
        />
        <span className="text-sm font-semibold">{likes}</span>
      </button>
      <button 
        onClick={() => console.log('Comment clicked')} 
        className="flex items-center space-x-2 text-[#1a1a1a] hover:scale-110 transition-transform active:scale-95"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="text-sm font-semibold">{post.comments}</span>
      </button>
      <button 
        onClick={() => console.log('Share clicked')} 
        className="flex items-center space-x-2 text-[#1a1a1a] hover:scale-110 transition-transform active:scale-95"
      >
        <Send className="w-5 h-5" />
        <span className="text-sm font-semibold">{post.shares}</span>
      </button>
      <button 
        onClick={handleSave} 
        className="text-[#1a1a1a] hover:scale-110 transition-transform active:scale-95 group"
      >
        <Bookmark 
          className={`w-5 h-5 transition-colors ${isSaved ? 'text-amber-600 fill-current' : 'group-hover:text-amber-500'}`} 
        />
      </button>
    </div>
  );
};

export default InteractionBar;

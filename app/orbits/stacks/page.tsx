"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Plus, 
  Camera, 
  Users, 
  Heart, 
  MessageCircle, 
  Download, 
  Clock, 
  X,
  Image as ImageIcon,
  Send
} from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';

interface StackPhoto {
  id: string;
  url: string;
  userId: string;
  userName: string;
  userAvatar: string;
  timestamp: Date;
  reactions: { [key: string]: string[] }; // emoji -> user IDs
}

interface Stack {
  id: string;
  title: string;
  createdBy: string;
  createdAt: Date;
  expiresAt: Date;
  photos: StackPhoto[];
  participants: string[];
  isExpired: boolean;
}

export default function StacksPage() {
  const router = useRouter();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  
  const [stacks, setStacks] = useState<Stack[]>([]);
  const [selectedStack, setSelectedStack] = useState<Stack | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showPhotoLibrary, setShowPhotoLibrary] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<StackPhoto | null>(null);
  const [newStackTitle, setNewStackTitle] = useState('');
  const [mounted, setMounted] = useState(false);

  // Mock current user
  const currentUser = {
    id: 'user1',
    name: 'You',
    avatar: 'https://i.pravatar.cc/150?img=1'
  };

  useEffect(() => {
    setMounted(true);
    // Initialize with some mock stacks
    initializeStacks();
    
    // Set up timer to check for expired stacks
    const timer = setInterval(checkExpiredStacks, 60000); // Check every minute
    return () => clearInterval(timer);
  }, []);

  const initializeStacks = () => {
    const now = new Date();
    const mockStacks: Stack[] = [
      {
        id: '1',
        title: '🏖️ Beach Trip',
        createdBy: 'user1',
        createdAt: new Date(now.getTime() - 6 * 60 * 60 * 1000), // 6 hours ago
        expiresAt: new Date(now.getTime() + 18 * 60 * 60 * 1000), // 18 hours from now
        participants: ['user1', 'user2', 'user3'],
        isExpired: false,
        photos: [
          {
            id: 'p1',
            url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
            userId: 'user1',
            userName: 'You',
            userAvatar: 'https://i.pravatar.cc/150?img=1',
            timestamp: new Date(now.getTime() - 5 * 60 * 60 * 1000),
            reactions: { '🔥': ['user2', 'user3'], '😍': ['user2'] }
          },
          {
            id: 'p2',
            url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
            userId: 'user2',
            userName: 'Sarah',
            userAvatar: 'https://i.pravatar.cc/150?img=2',
            timestamp: new Date(now.getTime() - 4 * 60 * 60 * 1000),
            reactions: { '❤️': ['user1', 'user3'] }
          },
          {
            id: 'p3',
            url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80',
            userId: 'user3',
            userName: 'Alex',
            userAvatar: 'https://i.pravatar.cc/150?img=3',
            timestamp: new Date(now.getTime() - 2 * 60 * 60 * 1000),
            reactions: { '🌊': ['user1'], '📸': ['user2'] }
          },
          {
            id: 'p4',
            url: 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=800&q=80',
            userId: 'user2',
            userName: 'Sarah',
            userAvatar: 'https://i.pravatar.cc/150?img=2',
            timestamp: new Date(now.getTime() - 3 * 60 * 60 * 1000),
            reactions: { '🏄‍♀️': ['user1', 'user3'] }
          }
        ]
      },
      {
        id: '2',
        title: '🎉 Party Night',
        createdBy: 'user2',
        createdAt: new Date(now.getTime() - 10 * 60 * 60 * 1000),
        expiresAt: new Date(now.getTime() + 14 * 60 * 60 * 1000),
        participants: ['user1', 'user2', 'user4'],
        isExpired: false,
        photos: [
          {
            id: 'p5',
            url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80',
            userId: 'user2',
            userName: 'Sarah',
            userAvatar: 'https://i.pravatar.cc/150?img=2',
            timestamp: new Date(now.getTime() - 8 * 60 * 60 * 1000),
            reactions: { '🎊': ['user1', 'user4'] }
          },
          {
            id: 'p6',
            url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80',
            userId: 'user4',
            userName: 'Mike',
            userAvatar: 'https://i.pravatar.cc/150?img=4',
            timestamp: new Date(now.getTime() - 7 * 60 * 60 * 1000),
            reactions: { '💃': ['user1'], '🕺': ['user2'] }
          },
          {
            id: 'p7',
            url: 'https://images.unsplash.com/photo-1551316679-9c6ae9dec224?w=800&q=80',
            userId: 'user1',
            userName: 'You',
            userAvatar: 'https://i.pravatar.cc/150?img=1',
            timestamp: new Date(now.getTime() - 6 * 60 * 60 * 1000),
            reactions: { '🥳': ['user2', 'user4'] }
          }
        ]
      },
      {
        id: '3',
        title: '🍕 Food Adventures',
        createdBy: 'user3',
        createdAt: new Date(now.getTime() - 8 * 60 * 60 * 1000),
        expiresAt: new Date(now.getTime() + 16 * 60 * 60 * 1000),
        participants: ['user1', 'user2', 'user3', 'user5'],
        isExpired: false,
        photos: [
          {
            id: 'p8',
            url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800&q=80',
            userId: 'user3',
            userName: 'Alex',
            userAvatar: 'https://i.pravatar.cc/150?img=3',
            timestamp: new Date(now.getTime() - 7 * 60 * 60 * 1000),
            reactions: { '😋': ['user1', 'user2'], '🤤': ['user5'] }
          },
          {
            id: 'p9',
            url: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&q=80',
            userId: 'user5',
            userName: 'Emma',
            userAvatar: 'https://i.pravatar.cc/150?img=5',
            timestamp: new Date(now.getTime() - 5 * 60 * 60 * 1000),
            reactions: { '🍔': ['user1'], '👌': ['user3'] }
          },
          {
            id: 'p10',
            url: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=800&q=80',
            userId: 'user1',
            userName: 'You',
            userAvatar: 'https://i.pravatar.cc/150?img=1',
            timestamp: new Date(now.getTime() - 4 * 60 * 60 * 1000),
            reactions: { '🔥': ['user2', 'user3', 'user5'] }
          },
          {
            id: 'p11',
            url: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80',
            userId: 'user2',
            userName: 'Sarah',
            userAvatar: 'https://i.pravatar.cc/150?img=2',
            timestamp: new Date(now.getTime() - 3 * 60 * 60 * 1000),
            reactions: { '🍝': ['user1'], '😍': ['user3'] }
          }
        ]
      },
      {
        id: '4',
        title: '🏔️ Mountain Hike',
        createdBy: 'user4',
        createdAt: new Date(now.getTime() - 12 * 60 * 60 * 1000),
        expiresAt: new Date(now.getTime() + 12 * 60 * 60 * 1000),
        participants: ['user1', 'user3', 'user4', 'user6'],
        isExpired: false,
        photos: [
          {
            id: 'p12',
            url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
            userId: 'user4',
            userName: 'Mike',
            userAvatar: 'https://i.pravatar.cc/150?img=4',
            timestamp: new Date(now.getTime() - 10 * 60 * 60 * 1000),
            reactions: { '⛰️': ['user1', 'user3'], '🥾': ['user6'] }
          },
          {
            id: 'p13',
            url: 'https://images.unsplash.com/photo-1464822759844-d150baec528c?w=800&q=80',
            userId: 'user6',
            userName: 'Lisa',
            userAvatar: 'https://i.pravatar.cc/150?img=6',
            timestamp: new Date(now.getTime() - 9 * 60 * 60 * 1000),
            reactions: { '🌄': ['user1'], '📸': ['user4'] }
          },
          {
            id: 'p14',
            url: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80',
            userId: 'user1',
            userName: 'You',
            userAvatar: 'https://i.pravatar.cc/150?img=1',
            timestamp: new Date(now.getTime() - 8 * 60 * 60 * 1000),
            reactions: { '🏃‍♂️': ['user3', 'user4'], '💪': ['user6'] }
          },
          {
            id: 'p15',
            url: 'https://images.unsplash.com/photo-1486496572940-2bb2341fdbdf?w=800&q=80',
            userId: 'user3',
            userName: 'Alex',
            userAvatar: 'https://i.pravatar.cc/150?img=3',
            timestamp: new Date(now.getTime() - 7 * 60 * 60 * 1000),
            reactions: { '🌲': ['user1'], '🦌': ['user4'] }
          }
        ]
      },
      {
        id: '5',
        title: '☕ Coffee Crawl',
        createdBy: 'user5',
        createdAt: new Date(now.getTime() - 4 * 60 * 60 * 1000),
        expiresAt: new Date(now.getTime() + 20 * 60 * 60 * 1000),
        participants: ['user1', 'user2', 'user5'],
        isExpired: false,
        photos: [
          {
            id: 'p16',
            url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
            userId: 'user5',
            userName: 'Emma',
            userAvatar: 'https://i.pravatar.cc/150?img=5',
            timestamp: new Date(now.getTime() - 3 * 60 * 60 * 1000),
            reactions: { '☕': ['user1', 'user2'], '❤️': ['user1'] }
          },
          {
            id: 'p17',
            url: 'https://images.unsplash.com/photo-1542181961-9590d0c79dab?w=800&q=80',
            userId: 'user2',
            userName: 'Sarah',
            userAvatar: 'https://i.pravatar.cc/150?img=2',
            timestamp: new Date(now.getTime() - 2 * 60 * 60 * 1000),
            reactions: { '🥐': ['user5'], '😋': ['user1'] }
          },
          {
            id: 'p18',
            url: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800&q=80',
            userId: 'user1',
            userName: 'You',
            userAvatar: 'https://i.pravatar.cc/150?img=1',
            timestamp: new Date(now.getTime() - 1 * 60 * 60 * 1000),
            reactions: { '🎨': ['user2'], '📷': ['user5'] }
          }
        ]
      },
      {
        id: '6',
        title: '🎵 Concert Vibes',
        createdBy: 'user6',
        createdAt: new Date(now.getTime() - 14 * 60 * 60 * 1000),
        expiresAt: new Date(now.getTime() + 10 * 60 * 60 * 1000),
        participants: ['user1', 'user4', 'user6', 'user7'],
        isExpired: false,
        photos: [
          {
            id: 'p19',
            url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
            userId: 'user6',
            userName: 'Lisa',
            userAvatar: 'https://i.pravatar.cc/150?img=6',
            timestamp: new Date(now.getTime() - 12 * 60 * 60 * 1000),
            reactions: { '🎤': ['user1', 'user4'], '🎶': ['user7'] }
          },
          {
            id: 'p20',
            url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
            userId: 'user7',
            userName: 'David',
            userAvatar: 'https://i.pravatar.cc/150?img=7',
            timestamp: new Date(now.getTime() - 11 * 60 * 60 * 1000),
            reactions: { '🔥': ['user1'], '🙌': ['user6'] }
          },
          {
            id: 'p21',
            url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
            userId: 'user4',
            userName: 'Mike',
            userAvatar: 'https://i.pravatar.cc/150?img=4',
            timestamp: new Date(now.getTime() - 10 * 60 * 60 * 1000),
            reactions: { '🎸': ['user6'], '😎': ['user7'] }
          },
          {
            id: 'p22',
            url: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=800&q=80',
            userId: 'user1',
            userName: 'You',
            userAvatar: 'https://i.pravatar.cc/150?img=1',
            timestamp: new Date(now.getTime() - 9 * 60 * 60 * 1000),
            reactions: { '🤘': ['user4', 'user6'], '💫': ['user7'] }
          }
        ]
      },
      {
        id: '7',
        title: '🌮 Taco Tuesday',
        createdBy: 'user2',
        createdAt: new Date(now.getTime() - 22 * 60 * 60 * 1000),
        expiresAt: new Date(now.getTime() + 2 * 60 * 60 * 1000),
        participants: ['user1', 'user2', 'user3', 'user5', 'user8'],
        isExpired: false,
        photos: [
          {
            id: 'p23',
            url: 'https://images.unsplash.com/photo-1565299585323-38174c26c83b?w=800&q=80',
            userId: 'user2',
            userName: 'Sarah',
            userAvatar: 'https://i.pravatar.cc/150?img=2',
            timestamp: new Date(now.getTime() - 20 * 60 * 60 * 1000),
            reactions: { '🌮': ['user1', 'user3', 'user5'], '🔥': ['user8'] }
          },
          {
            id: 'p24',
            url: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=800&q=80',
            userId: 'user8',
            userName: 'Carlos',
            userAvatar: 'https://i.pravatar.cc/150?img=8',
            timestamp: new Date(now.getTime() - 19 * 60 * 60 * 1000),
            reactions: { '🥑': ['user1'], '🌶️': ['user2'] }
          },
          {
            id: 'p25',
            url: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800&q=80',
            userId: 'user5',
            userName: 'Emma',
            userAvatar: 'https://i.pravatar.cc/150?img=5',
            timestamp: new Date(now.getTime() - 18 * 60 * 60 * 1000),
            reactions: { '🧀': ['user2'], '😋': ['user3'] }
          }
        ]
      }
    ];
    setStacks(mockStacks);
  };

  const checkExpiredStacks = () => {
    setStacks(prev => prev.map(stack => ({
      ...stack,
      isExpired: new Date() > stack.expiresAt
    })));
  };

  const createNewStack = () => {
    if (!newStackTitle.trim()) return;

    const now = new Date();
    const newStack: Stack = {
      id: Date.now().toString(),
      title: newStackTitle,
      createdBy: currentUser.id,
      createdAt: now,
      expiresAt: new Date(now.getTime() + 24 * 60 * 60 * 1000), // 24 hours from now
      participants: [currentUser.id],
      photos: [],
      isExpired: false
    };

    setStacks(prev => [newStack, ...prev]);
    setNewStackTitle('');
    setShowCreateModal(false);
  };

  const addPhotoToStack = (stackId: string, photoUrl: string) => {
    const now = new Date();
    const newPhoto: StackPhoto = {
      id: Date.now().toString(),
      url: photoUrl,
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      timestamp: now,
      reactions: {}
    };

    setStacks(prev => prev.map(stack => 
      stack.id === stackId 
        ? { ...stack, photos: [...stack.photos, newPhoto] }
        : stack
    ));
  };

  const addReaction = (stackId: string, photoId: string, emoji: string) => {
    setStacks(prev => prev.map(stack => 
      stack.id === stackId 
        ? {
            ...stack,
            photos: stack.photos.map(photo => 
              photo.id === photoId 
                ? {
                    ...photo,
                    reactions: {
                      ...photo.reactions,
                      [emoji]: photo.reactions[emoji] 
                        ? (photo.reactions[emoji].includes(currentUser.id)
                            ? photo.reactions[emoji].filter(id => id !== currentUser.id)
                            : [...photo.reactions[emoji], currentUser.id])
                        : [currentUser.id]
                    }
                  }
                : photo
            )
          }
        : stack
    ));
  };

  const savePhoto = async (photoUrl: string, photoId: string) => {
    try {
      // In a real app, this would download the image
      const link = document.createElement('a');
      link.href = photoUrl;
      link.download = `stack-photo-${photoId}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error saving photo:', error);
    }
  };

  const getTimeRemaining = (expiresAt: Date) => {
    const now = new Date();
    const remaining = expiresAt.getTime() - now.getTime();
    
    if (remaining <= 0) return 'Expired';
    
    const hours = Math.floor(remaining / (1000 * 60 * 60));
    const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 0) {
      return `${hours}h ${minutes}m left`;
    } else if (minutes > 0) {
      return `${minutes}m left`;
    } else {
      return 'Less than 1m left';
    }
  };

  if (!mounted) return null;

  return (
    <div className="relative min-h-screen h-screen overflow-hidden">
      {isDark ? (
        <div className="absolute inset-0 bg-black" />
      ) : (
        <>
          <div 
            className="absolute inset-0" 
            style={{
              background: 'linear-gradient(to bottom, #0D1D25 0%, #104C64 20%, #C6C6D0 40%, #D59D80 60%, #C0754D 80%, #B6410F 100%)'
            }}
          />
          <div className="absolute inset-0 backdrop-blur-3xl bg-white/5" />
          <div className="absolute inset-0 bg-gradient-radial from-white/10 via-transparent to-black/20" />
        </>
      )}

      <div className="relative z-10 h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-4 pt-8 pb-4">
          <button
            onClick={() => router.push('/orbits')}
            className={`w-11 h-11 rounded-full border shadow flex items-center justify-center ${
              isDark ? 'bg-gray-900 border-gray-700' : 'bg-white/25 backdrop-blur-xl border-black/10'
            }`}
          >
            <ArrowLeft className={`w-5 h-5 ${isDark ? 'text-white' : 'text-[#1a1a1a]'}`} />
          </button>
          
          <div className={`text-lg font-black ${isDark ? 'text-white' : 'text-[#1a1a1a]'}`}>
            Stacks
          </div>
          
          <button
            onClick={() => setShowCreateModal(true)}
            className={`w-11 h-11 rounded-full shadow-lg flex items-center justify-center ${
              isDark ? 'bg-gray-900 border border-gray-700' : 'bg-white/25 backdrop-blur-xl border border-black/10'
            }`}
          >
            <Plus className={`w-5 h-5 ${isDark ? 'text-white' : 'text-[#1a1a1a]'}`} />
          </button>
        </div>

        {/* Stacks Grid */}
        <div className="flex-1 px-4 pb-8 overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {stacks.map((stack) => (
              <motion.div
                key={stack.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.1 * parseInt(stack.id) }}
                className={`relative rounded-2xl overflow-hidden ${
                  stack.isExpired ? 'opacity-50' : ''
                } ${
                  isDark ? 'bg-gray-900/90 backdrop-blur-xl border border-gray-700/90' 
                         : 'bg-white/60 backdrop-blur-xl border border-white/60 shadow-lg'
                }`}
              >
                {/* Stack Preview */}
                <div className="relative h-48">
                  {stack.photos.length > 0 ? (
                    <div className="relative w-full h-full">
                      <img 
                        src={stack.photos[stack.photos.length - 1].url} 
                        alt={stack.title}
                        className="w-full h-full object-cover"
                      />
                      {stack.photos.length > 1 && (
                        <div className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
                          +{stack.photos.length - 1}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500">
                      <Camera className="w-12 h-12 text-white/80" />
                    </div>
                  )}
                  
                  {stack.isExpired && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="text-white font-semibold">Expired</span>
                    </div>
                  )}
                </div>

                {/* Stack Info */}
                <div className="p-4">
                  <h3 className={`font-bold text-lg mb-2 ${isDark ? 'text-white' : 'text-[#1a1a1a]'}`}>
                    {stack.title}
                  </h3>
                  
                  <div className="flex items-center justify-between text-sm mb-3">
                    <div className="flex items-center gap-2">
                      <Users className={`w-4 h-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
                      <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>
                        {stack.participants.length} participants
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-1">
                      <Clock className={`w-4 h-4 ${stack.isExpired ? 'text-red-500' : (isDark ? 'text-gray-400' : 'text-gray-600')}`} />
                      <span className={`text-xs ${stack.isExpired ? 'text-red-500' : (isDark ? 'text-gray-400' : 'text-gray-600')}`}>
                        {getTimeRemaining(stack.expiresAt)}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setSelectedStack(stack);
                        setShowPhotoLibrary(true);
                      }}
                      className={`flex-1 py-2 px-3 text-sm font-semibold rounded-lg hover:opacity-90 transition ${
                        isDark ? 'bg-white text-gray-900' : 'bg-[#1a1a1a] text-white'
                      }`}
                    >
                      View Stack
                    </button>
                    
                    {!stack.isExpired && (
                      <button
                        onClick={() => {
                          // Mock adding a photo - in real app this would open camera/gallery
                          const mockPhotoUrl = `https://picsum.photos/800/600?random=${Date.now()}`;
                          addPhotoToStack(stack.id, mockPhotoUrl);
                        }}
                        className={`p-2 rounded-lg border-2 ${
                          isDark ? 'border-gray-600 hover:bg-gray-800' 
                                 : 'border-gray-300 hover:bg-white/20'
                        } transition`}
                      >
                        <Camera className={`w-4 h-4 ${isDark ? 'text-gray-300' : 'text-gray-700'}`} />
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Create Stack Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            onClick={() => setShowCreateModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className={`w-full max-w-md rounded-2xl p-6 ${
                isDark ? 'bg-gray-900 border border-gray-700' : 'bg-white/90 backdrop-blur-xl border border-white/30'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  Create New Stack
                </h2>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className={`p-1 rounded-full ${isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}
                >
                  <X className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
                </button>
              </div>

              <div className="mb-6">
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Stack Title
                </label>
                <input
                  type="text"
                  value={newStackTitle}
                  onChange={(e) => setNewStackTitle(e.target.value)}
                  placeholder="e.g. Summer Vacation, Birthday Party..."
                  className={`w-full px-4 py-3 rounded-xl border ${
                    isDark ? 'bg-gray-800 border-gray-600 text-white' 
                           : 'bg-white/50 border-gray-300 text-gray-900'
                  } focus:outline-none focus:ring-2 focus:ring-purple-500`}
                  maxLength={50}
                />
              </div>

              <button
                onClick={createNewStack}
                disabled={!newStackTitle.trim()}
                className={`w-full py-3 px-4 rounded-xl font-semibold transition ${
                  newStackTitle.trim()
                    ? (isDark ? 'bg-white text-gray-900 hover:bg-gray-100' : 'bg-[#1a1a1a] text-white hover:bg-gray-800')
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Create Stack
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Photo Library Modal */}
      <AnimatePresence mode="wait">
        {showPhotoLibrary && selectedStack && (
          <motion.div
            key="photo-library"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50"
          >
            <motion.div 
              className="h-full flex flex-col"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            >
              {/* Library Header */}
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <button
                  onClick={() => {
                    setShowPhotoLibrary(false);
                    setSelectedPhoto(null);
                  }}
                  className="p-2 rounded-full hover:bg-white/10"
                >
                  <X className="w-6 h-6 text-white" />
                </button>
                
                <div className="text-center">
                  <h2 className="text-white text-lg font-bold">{selectedStack.title}</h2>
                  <p className="text-white/60 text-sm">
                    {selectedStack.photos.length} photos • {getTimeRemaining(selectedStack.expiresAt)}
                  </p>
                </div>
                
                <div className="flex items-center gap-2">
                  {!selectedStack.isExpired && (
                    <button
                      onClick={() => {
                        const mockPhotoUrl = `https://picsum.photos/800/600?random=${Date.now()}`;
                        addPhotoToStack(selectedStack.id, mockPhotoUrl);
                      }}
                      className={`p-2 rounded-full ${
                        isDark ? 'bg-white text-gray-900' : 'bg-[#1a1a1a] text-white'
                      }`}
                    >
                      <Camera className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Photos Grid */}
              <motion.div 
                className="flex-1 overflow-y-auto p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {selectedStack.photos.map((photo, index) => (
                    <motion.div
                      key={photo.id}
                      initial={{ opacity: 0, scale: 0.8, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ 
                        duration: 0.4, 
                        delay: 0.3 + (index * 0.05),
                        ease: [0.16, 1, 0.3, 1]
                      }}
                      className="relative group cursor-pointer"
                      onClick={() => setSelectedPhoto(photo)}
                    >
                      <div className="aspect-square rounded-xl overflow-hidden">
                        <img 
                          src={photo.url} 
                          alt="Stack photo" 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      
                      {/* Photo Info Overlay */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex flex-col justify-between p-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <img 
                              src={photo.userAvatar} 
                              alt={photo.userName}
                              className="w-6 h-6 rounded-full border border-white/30"
                            />
                            <span className="text-white text-xs font-medium">{photo.userName}</span>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              savePhoto(photo.url, photo.id);
                            }}
                            className="p-1 rounded-full bg-black/60 hover:bg-black/80"
                          >
                            <Download className="w-3 h-3 text-white" />
                          </button>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          {/* Reactions */}
                          <div className="flex gap-1">
                            {Object.entries(photo.reactions).filter(([_, userIds]) => userIds.length > 0).map(([emoji, userIds]) => (
                              <button
                                key={emoji}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  addReaction(selectedStack.id, photo.id, emoji);
                                }}
                                className={`px-2 py-1 rounded-full text-xs ${
                                  userIds.includes(currentUser.id) 
                                    ? (isDark ? 'bg-white text-gray-900' : 'bg-[#1a1a1a] text-white')
                                    : 'bg-black/60 text-white/80'
                                }`}
                              >
                                {emoji} {userIds.length}
                              </button>
                            ))}
                          </div>
                          
                          {/* Quick Reactions */}
                          <div className="flex gap-1">
                            {['❤️', '🔥', '😍', '👏'].map(emoji => (
                              <button
                                key={emoji}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  addReaction(selectedStack.id, photo.id, emoji);
                                }}
                                className="text-lg hover:scale-110 transition-transform"
                              >
                                {emoji}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Individual Photo View Modal */}
      <AnimatePresence mode="wait">
        {selectedPhoto && (
          <motion.div
            key="individual-photo"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-black/95 backdrop-blur-sm z-60 flex items-center justify-center"
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-4xl max-h-[90vh] m-4"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedPhoto.url} 
                alt="Stack photo" 
                className="w-full h-full object-contain rounded-xl"
              />
              
              {/* Photo Actions */}
              <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-xl rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <img 
                      src={selectedPhoto.userAvatar} 
                      alt={selectedPhoto.userName}
                      className="w-8 h-8 rounded-full border border-white/30"
                    />
                    <div>
                      <div className="text-white font-medium">{selectedPhoto.userName}</div>
                      <div className="text-white/60 text-xs">
                        {selectedPhoto.timestamp.toLocaleDateString()} at {selectedPhoto.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => savePhoto(selectedPhoto.url, selectedPhoto.id)}
                    className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
                  >
                    <Download className="w-5 h-5 text-white" />
                  </button>
                </div>
                
                {/* Reactions */}
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    {Object.entries(selectedPhoto.reactions).filter(([_, userIds]) => userIds.length > 0).map(([emoji, userIds]) => (
                      <button
                        key={emoji}
                        onClick={() => selectedStack && addReaction(selectedStack.id, selectedPhoto.id, emoji)}
                        className={`px-3 py-1 rounded-full text-sm ${
                          userIds.includes(currentUser.id) 
                            ? (isDark ? 'bg-white text-gray-900' : 'bg-[#1a1a1a] text-white')
                            : 'bg-white/10 text-white/80'
                        } hover:opacity-80 transition`}
                      >
                        {emoji} {userIds.length}
                      </button>
                    ))}
                  </div>
                  
                  <div className="ml-auto flex gap-2">
                    {['❤️', '🔥', '😍', '👏', '🎉', '🤩'].map(emoji => (
                      <button
                        key={emoji}
                        onClick={() => selectedStack && addReaction(selectedStack.id, selectedPhoto.id, emoji)}
                        className="text-xl hover:scale-125 transition-transform"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
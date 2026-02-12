'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Loader2, Users, RefreshCw, MessageCircle } from 'lucide-react';
import { getMockSuggestedUsers, type MockUser } from '@/mocks/suggestedUsers';
import UserProfileModal from './UserProfileModal';
import PrivateChat from './PrivateChat';

interface SuggestedUsersProps {
  circleId?: string;
}

export default function SuggestedUsers({ circleId }: SuggestedUsersProps) {
  const [users, setUsers] = useState<MockUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [followingIds, setFollowingIds] = useState<Set<string>>(new Set());
  const [followLoading, setFollowLoading] = useState<Set<string>>(new Set());
  const [selectedUser, setSelectedUser] = useState<MockUser | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPrivateChatOpen, setIsPrivateChatOpen] = useState(false);

  const fetchSuggestedUsers = useCallback(async () => {
    try {
      setLoading(true);
      const mockUsers = await getMockSuggestedUsers(circleId);
      setUsers(mockUsers);
    } catch (error) {
      console.error('Failed to fetch suggested users:', error);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }, [circleId]);

  useEffect(() => {
    fetchSuggestedUsers();
  }, [fetchSuggestedUsers]);

  const handleUserClick = (user: MockUser) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  const handleClosePrivateChat = () => {
    setIsPrivateChatOpen(false);
  };

  const handleFollow = async (userId: string) => {
    setFollowLoading(prev => new Set(prev).add(userId));
    
    try {
      // Mock follow action - just update UI state
      await new Promise(resolve => setTimeout(resolve, 500));
      setFollowingIds(prev => new Set(prev).add(userId));
    } catch (error) {
      console.error('Failed to follow user:', error);
    } finally {
      setFollowLoading(prev => {
        const newSet = new Set(prev);
        newSet.delete(userId);
        return newSet;
      });
    }
  };

  const handleUnfollow = async (userId: string) => {
    setFollowLoading(prev => new Set(prev).add(userId));
    
    try {
      // Mock unfollow action - just update UI state
      await new Promise(resolve => setTimeout(resolve, 500));
      setFollowingIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(userId);
        return newSet;
      });
    } catch (error) {
      console.error('Failed to unfollow user:', error);
    } finally {
      setFollowLoading(prev => {
        const newSet = new Set(prev);
        newSet.delete(userId);
        return newSet;
      });
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-center py-8">
          <Loader2 className="w-6 h-6 animate-spin text-orange-500" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      <div className="px-4 py-3 border-b bg-gray-50 flex items-center justify-between">
        <h2 className="font-semibold text-gray-900 flex items-center gap-2">
          <Users className="w-5 h-5" />
          Suggested for You
        </h2>
        <button
          onClick={fetchSuggestedUsers}
          className="p-1 hover:bg-gray-200 rounded-lg"
        >
          <RefreshCw className="w-4 h-4 text-gray-600" />
        </button>
      </div>
      
      <div className="divide-y">
        {users.map((user, index) => (
          <motion.div
            key={user.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-4 hover:bg-gray-50"
          >
            <div className="flex items-center gap-3">
              <div 
                className="w-12 h-12 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center text-white font-bold relative cursor-pointer hover:scale-105 transition-transform"
                onClick={() => handleUserClick(user)}
              >
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="w-full h-full rounded-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling!.style.display = 'flex';
                  }}
                />
                <div className="w-full h-full rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-white font-bold absolute inset-0" style={{display: 'none'}}>
                  {user.name.charAt(0).toUpperCase()}
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 
                    className="font-semibold text-gray-900 truncate cursor-pointer hover:text-orange-600 transition-colors"
                    onClick={() => handleUserClick(user)}
                  >
                    {user.name}
                  </h3>
                  <span className="text-sm text-gray-500">@{user.username}</span>
                  {user.status === 'online' && (
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  )}
                </div>
                
                {user.bio && (
                  <p className="text-sm text-gray-600 truncate mt-1">{user.bio}</p>
                )}
                
                <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                  <span className="capitalize">{user.status || 'offline'}</span>
                </div>
              </div>
              
              <button
                onClick={() => followingIds.has(user.id) ? handleUnfollow(user.id) : handleFollow(user.id)}
                disabled={followLoading.has(user.id)}
                className={`px-3 py-2 rounded-xl font-medium text-sm transition-colors disabled:opacity-50 ${
                  followingIds.has(user.id)
                    ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    : 'bg-orange-500 text-white hover:bg-orange-600'
                }`}
              >
                {followLoading.has(user.id) ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : followingIds.has(user.id) ? (
                  'Following'
                ) : (
                  <>
                    <UserPlus className="w-4 h-4 inline mr-1" />
                    Connect
                  </>
                )}
              </button>
              
              <button
                onClick={() => {
                  setSelectedUser(user);
                  setIsPrivateChatOpen(true);
                }}
                className="p-2 text-orange-500 hover:bg-orange-50 rounded-xl transition-colors"
                title="Send message"
              >
                <MessageCircle className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
      
      <UserProfileModal 
        user={selectedUser}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        setSelectedUser={setSelectedUser}
        setIsPrivateChatOpen={setIsPrivateChatOpen}
      />
      
      {selectedUser && (
        <PrivateChat
          otherUserId={selectedUser.id}
          otherUserName={selectedUser.name}
          otherUserAvatar={selectedUser.avatarUrl}
          isOpen={isPrivateChatOpen}
          onClose={handleClosePrivateChat}
        />
      )}
    </div>
  );
}
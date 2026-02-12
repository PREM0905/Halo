'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Search, Loader2, UserPlus, UserMinus, Check } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { followersAPI, usersAPI } from '@/lib/api';

export default function FollowersPage() {
  const router = useRouter();
  const params = useParams();
  const userId = params.id as string;
  const { user: currentUser, isAuthenticated } = useAuth();
  
  const [followers, setFollowers] = useState<any[]>([]);
  const [following, setFollowing] = useState<any[]>([]);
  const [tab, setTab] = useState<'followers' | 'following'>('followers');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [followingIds, setFollowingIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadData();
  }, [userId]);

  const loadData = async () => {
    setIsLoading(true);
    const [followersRes, followingRes] = await Promise.all([
      followersAPI.getFollowers(userId),
      followersAPI.getFollowing(userId),
    ]);

    if (followersRes.success && followersRes.data) {
      setFollowers(followersRes.data);
    }
    if (followingRes.success && followingRes.data) {
      setFollowing(followingRes.data);
    }

    // Check who current user is following
    if (currentUser?.id) {
      const myFollowing = await followersAPI.getFollowing(currentUser.id);
      if (myFollowing.success && myFollowing.data) {
        setFollowingIds(new Set(myFollowing.data.map((u: any) => u.id)));
      }
    }

    setIsLoading(false);
  };

  const handleFollow = async (targetUserId: string) => {
    if (followingIds.has(targetUserId)) {
      await followersAPI.unfollow(targetUserId);
      setFollowingIds(prev => {
        const next = new Set(prev);
        next.delete(targetUserId);
        return next;
      });
    } else {
      await followersAPI.follow(targetUserId);
      setFollowingIds(prev => new Set(prev).add(targetUserId));
    }
  };

  const displayList = tab === 'followers' ? followers : following;
  const filteredList = displayList.filter(u =>
    u.username?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200 px-4 py-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <button onClick={() => router.back()} className="p-2 hover:bg-gray-100 rounded-xl">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-bold">
              {userId === currentUser?.id ? 'Your ' : ''}Connections
            </h1>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setTab('followers')}
              className={`flex-1 py-2 rounded-xl text-sm font-medium transition ${
                tab === 'followers'
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              Followers ({followers.length})
            </button>
            <button
              onClick={() => setTab('following')}
              className={`flex-1 py-2 rounded-xl text-sm font-medium transition ${
                tab === 'following'
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              Following ({following.length})
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className="w-full pl-12 pr-4 py-3 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-2xl mx-auto px-4 py-6">
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
          </div>
        ) : filteredList.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            <p>{tab === 'followers' ? 'No followers yet' : 'Not following anyone yet'}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredList.map((person, index) => (
              <motion.div
                key={person.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm"
              >
                <button
                  onClick={() => router.push(`/profile/${person.id}`)}
                  className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-400 to-pink-400 flex items-center justify-center text-white font-bold flex-shrink-0"
                >
                  {person.avatar ? (
                    <img src={person.avatar} alt="" className="w-full h-full rounded-full object-cover" />
                  ) : (
                    person.username?.[0]?.toUpperCase() || '?'
                  )}
                </button>

                <div
                  className="flex-1 min-w-0 cursor-pointer"
                  onClick={() => router.push(`/profile/${person.id}`)}
                >
                  <p className="font-semibold text-gray-900 truncate">@{person.username}</p>
                  {person.bio && (
                    <p className="text-sm text-gray-500 truncate">{person.bio}</p>
                  )}
                </div>

                {currentUser?.id !== person.id && (
                  <button
                    onClick={() => handleFollow(person.id)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition ${
                      followingIds.has(person.id)
                        ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        : 'bg-orange-500 text-white hover:bg-orange-600'
                    }`}
                  >
                    {followingIds.has(person.id) ? (
                      <>
                        <Check className="w-4 h-4" />
                        Following
                      </>
                    ) : (
                      <>
                        <UserPlus className="w-4 h-4" />
                        Follow
                      </>
                    )}
                  </button>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

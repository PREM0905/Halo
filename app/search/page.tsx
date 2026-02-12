'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search, User, Users, MapPin, Loader2, ArrowLeft, X, UserPlus, Check } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { usersAPI, circlesAPI, followersAPI } from '@/lib/api';

type SearchTab = 'users' | 'circles';

export default function SearchPage() {
  const router = useRouter();
  const { user: currentUser, isAuthenticated } = useAuth();
  
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState<SearchTab>('users');
  const [users, setUsers] = useState<any[]>([]);
  const [circles, setCircles] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [followingIds, setFollowingIds] = useState<Set<string>>(new Set());
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  useEffect(() => {
    // Load recent searches from localStorage
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
    
    // Load following IDs
    loadFollowingIds();
  }, []);

  useEffect(() => {
    if (query.length >= 2) {
      const timer = setTimeout(() => search(), 300);
      return () => clearTimeout(timer);
    } else {
      setUsers([]);
      setCircles([]);
    }
  }, [query, tab]);

  const loadFollowingIds = async () => {
    if (currentUser?.id) {
      const result = await followersAPI.getFollowing(currentUser.id);
      if (result.success && result.data) {
        setFollowingIds(new Set(result.data.map((u: any) => u.id)));
      }
    }
  };

  const search = async () => {
    setIsLoading(true);
    
    if (tab === 'users') {
      const result = await usersAPI.search(query);
      if (result.success && result.data) {
        setUsers(result.data);
      }
    } else {
      // For circles, we'll use nearby with a large radius or category search
      const result = await circlesAPI.getByCategory(query);
      if (result.success && result.data) {
        setCircles(result.data);
      }
    }
    
    setIsLoading(false);
  };

  const handleSearch = () => {
    if (query.trim()) {
      // Save to recent searches
      const updated = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
      setRecentSearches(updated);
      localStorage.setItem('recentSearches', JSON.stringify(updated));
      search();
    }
  };

  const handleFollow = async (userId: string) => {
    if (followingIds.has(userId)) {
      await followersAPI.unfollow(userId);
      setFollowingIds(prev => {
        const next = new Set(prev);
        next.delete(userId);
        return next;
      });
    } else {
      await followersAPI.follow(userId);
      setFollowingIds(prev => new Set(prev).add(userId));
    }
  };

  const clearSearch = () => {
    setQuery('');
    setUsers([]);
    setCircles([]);
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200 px-4 py-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <button onClick={() => router.back()} className="p-2 hover:bg-gray-100 rounded-xl">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Search users or circles..."
                autoFocus
                className="w-full pl-12 pr-10 py-3 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
              {query && (
                <button
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-200 rounded-full"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              )}
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => setTab('users')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-medium transition ${
                tab === 'users'
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              <User className="w-4 h-4" />
              Users
            </button>
            <button
              onClick={() => setTab('circles')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-medium transition ${
                tab === 'circles'
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              <Users className="w-4 h-4" />
              Circles
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-2xl mx-auto px-4 py-6">
        {/* Recent Searches */}
        {!query && recentSearches.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium text-gray-900">Recent Searches</h3>
              <button
                onClick={clearRecentSearches}
                className="text-sm text-orange-500 hover:text-orange-600"
              >
                Clear all
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {recentSearches.map((term) => (
                <button
                  key={term}
                  onClick={() => setQuery(term)}
                  className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700 hover:bg-gray-200"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Loading */}
        {isLoading && (
          <div className="flex items-center justify-center h-32">
            <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
          </div>
        )}

        {/* Results */}
        {!isLoading && query && (
          <>
            {tab === 'users' && (
              <div className="space-y-3">
                {users.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <User className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No users found for "{query}"</p>
                  </div>
                ) : (
                  users.map((person, index) => (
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

                      {currentUser?.id !== person.id && isAuthenticated && (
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
                  ))
                )}
              </div>
            )}

            {tab === 'circles' && (
              <div className="space-y-4">
                {circles.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No circles found for "{query}"</p>
                  </div>
                ) : (
                  circles.map((circle, index) => (
                    <motion.div
                      key={circle.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white rounded-2xl p-5 shadow-sm"
                      onClick={() => router.push(`/circles/${circle.id}`)}
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-orange-400 to-pink-400 flex items-center justify-center text-white text-xl font-bold">
                          {circle.name?.[0]?.toUpperCase() || 'C'}
                        </div>
                        <div className="flex-1">
                          <span className="inline-block px-2 py-0.5 bg-orange-100 text-orange-600 text-xs font-medium rounded-full mb-1">
                            {circle.category}
                          </span>
                          <h3 className="font-bold text-gray-900">{circle.name}</h3>
                          {circle.description && (
                            <p className="text-sm text-gray-600 mt-1 line-clamp-2">{circle.description}</p>
                          )}
                          <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              {circle.member_count || 0}
                            </span>
                            {circle.location_name && (
                              <span className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                {circle.location_name}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            )}
          </>
        )}

        {/* Empty State */}
        {!isLoading && !query && (
          <div className="text-center py-16 text-gray-500">
            <Search className="w-16 h-16 mx-auto mb-4 opacity-30" />
            <p>Start typing to search for users or circles</p>
          </div>
        )}
      </main>
    </div>
  );
}

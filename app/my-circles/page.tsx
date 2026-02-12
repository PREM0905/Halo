'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Search, Plus, Users, MapPin, Clock, MessageCircle,
  Loader2, MoreVertical, Trash2, LogOut
} from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { circlesAPI } from '@/lib/api';

export default function MyCirclesPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  
  const [circles, setCircles] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/auth/login');
    }
  }, [authLoading, isAuthenticated, router]);

  useEffect(() => {
    if (isAuthenticated) {
      loadCircles();
    }
  }, [isAuthenticated]);

  const loadCircles = async () => {
    setIsLoading(true);
    const result = await circlesAPI.getMy();
    if (result.success && result.data) {
      setCircles(result.data);
    }
    setIsLoading(false);
  };

  const handleLeaveCircle = async (circleId: string) => {
    if (confirm('Are you sure you want to leave this circle?')) {
      await circlesAPI.leave(circleId);
      setCircles(prev => prev.filter(c => c.id !== circleId));
    }
    setActiveMenu(null);
  };

  const handleDeleteCircle = async (circleId: string) => {
    if (confirm('Are you sure you want to delete this circle? This cannot be undone.')) {
      await circlesAPI.delete(circleId);
      setCircles(prev => prev.filter(c => c.id !== circleId));
    }
    setActiveMenu(null);
  };

  const filteredCircles = circles.filter(circle =>
    circle.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatTimeLeft = (expiresAt: string) => {
    const diff = new Date(expiresAt).getTime() - Date.now();
    if (diff < 0) return 'Expired';
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    if (hours > 0) return `${hours}h ${mins}m left`;
    return `${mins}m left`;
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200 px-4 py-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <button onClick={() => router.back()} className="p-2 hover:bg-gray-100 rounded-xl">
                <ArrowLeft className="w-6 h-6" />
              </button>
              <h1 className="text-xl font-bold">My Circles</h1>
            </div>
            <button
              onClick={() => router.push('/circles/create')}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-400 to-pink-400 text-white rounded-xl"
            >
              <Plus className="w-5 h-5" />
              Create
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search your circles..."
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
        ) : filteredCircles.length === 0 ? (
          <div className="text-center py-16">
            <Users className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-700">No circles yet</h3>
            <p className="text-gray-500 mt-2">Join or create a circle to get started!</p>
            <div className="flex gap-3 justify-center mt-6">
              <button
                onClick={() => router.push('/explore')}
                className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition"
              >
                Explore
              </button>
              <button
                onClick={() => router.push('/circles/create')}
                className="px-6 py-3 bg-gradient-to-r from-orange-400 to-pink-400 text-white rounded-xl hover:shadow-lg transition"
              >
                Create Circle
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredCircles.map((circle, index) => {
              const isCreator = circle.creator_id === user?.id;
              
              return (
                <motion.div
                  key={circle.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-2xl p-5 shadow-sm"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-14 h-14 rounded-2xl bg-gradient-to-r from-orange-400 to-pink-400 flex items-center justify-center text-white text-xl font-bold cursor-pointer"
                      onClick={() => router.push(`/circles/${circle.id}`)}
                    >
                      {circle.name?.[0]?.toUpperCase() || 'C'}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 bg-orange-100 text-orange-600 text-xs font-medium rounded-full">
                              {circle.category}
                            </span>
                            {isCreator && (
                              <span className="px-2 py-0.5 bg-purple-100 text-purple-600 text-xs font-medium rounded-full">
                                Creator
                              </span>
                            )}
                          </div>
                          <h3
                            className="font-bold text-gray-900 mt-1 cursor-pointer hover:text-orange-600"
                            onClick={() => router.push(`/circles/${circle.id}`)}
                          >
                            {circle.name}
                          </h3>
                        </div>

                        <div className="relative">
                          <button
                            onClick={() => setActiveMenu(activeMenu === circle.id ? null : circle.id)}
                            className="p-2 hover:bg-gray-100 rounded-xl"
                          >
                            <MoreVertical className="w-5 h-5 text-gray-500" />
                          </button>

                          {activeMenu === circle.id && (
                            <div className="absolute right-0 mt-1 w-40 bg-white rounded-xl shadow-lg border z-10">
                              <button
                                onClick={() => handleLeaveCircle(circle.id)}
                                className="w-full flex items-center gap-2 px-4 py-3 text-left text-sm hover:bg-gray-50"
                              >
                                <LogOut className="w-4 h-4" />
                                Leave Circle
                              </button>
                              {isCreator && (
                                <button
                                  onClick={() => handleDeleteCircle(circle.id)}
                                  className="w-full flex items-center gap-2 px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50"
                                >
                                  <Trash2 className="w-4 h-4" />
                                  Delete Circle
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      </div>

                      {circle.description && (
                        <p className="text-sm text-gray-600 mt-2 line-clamp-2">{circle.description}</p>
                      )}

                      <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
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
                        {circle.expires_at && (
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {formatTimeLeft(circle.expires_at)}
                          </span>
                        )}
                      </div>

                      <div className="flex gap-2 mt-4">
                        <button
                          onClick={() => router.push(`/circles/${circle.id}`)}
                          className="flex-1 py-2 border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 text-sm font-medium"
                        >
                          View Details
                        </button>
                        <button
                          onClick={() => router.push(`/circles/${circle.id}/chat`)}
                          className="flex-1 py-2 bg-gradient-to-r from-orange-400 to-pink-400 text-white rounded-xl text-sm font-medium flex items-center justify-center gap-2"
                        >
                          <MessageCircle className="w-4 h-4" />
                          Chat
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

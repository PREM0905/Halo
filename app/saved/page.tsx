'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Bookmark, BookmarkCheck, Users, MapPin, Clock,
  Loader2, Trash2
} from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { circlesAPI } from '@/lib/api';

export default function SavedPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  
  const [savedCircles, setSavedCircles] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/auth/login');
    }
  }, [authLoading, isAuthenticated, router]);

  useEffect(() => {
    if (isAuthenticated) {
      loadSaved();
    }
  }, [isAuthenticated]);

  const loadSaved = async () => {
    setIsLoading(true);
    const result = await circlesAPI.getSaved();
    if (result.success && result.data) {
      setSavedCircles(result.data);
    }
    setIsLoading(false);
  };

  const handleUnsave = async (circleId: string) => {
    await circlesAPI.unsave(circleId);
    setSavedCircles(prev => prev.filter(c => c.id !== circleId));
  };

  const handleJoin = async (circleId: string) => {
    const result = await circlesAPI.join(circleId);
    if (result.success) {
      router.push(`/circles/${circleId}`);
    }
  };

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
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200 px-4 py-4">
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          <button onClick={() => router.back()} className="p-2 hover:bg-gray-100 rounded-xl">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-bold">Saved Circles</h1>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-2xl mx-auto px-4 py-6">
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
          </div>
        ) : savedCircles.length === 0 ? (
          <div className="text-center py-16">
            <Bookmark className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-700">No saved circles</h3>
            <p className="text-gray-500 mt-2">Save circles to quickly find them later!</p>
            <button
              onClick={() => router.push('/explore')}
              className="mt-6 px-6 py-3 bg-gradient-to-r from-orange-400 to-pink-400 text-white rounded-xl hover:shadow-lg transition"
            >
              Explore Circles
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {savedCircles.map((circle, index) => (
              <motion.div
                key={circle.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-2xl p-5 shadow-sm"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 min-w-0">
                    <span className="inline-block px-2 py-1 bg-orange-100 text-orange-600 text-xs font-medium rounded-full mb-2">
                      {circle.category}
                    </span>
                    <h3 className="font-bold text-gray-900 truncate">{circle.name}</h3>
                  </div>
                  <button
                    onClick={() => handleUnsave(circle.id)}
                    className="p-2 hover:bg-red-50 rounded-xl text-red-500"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>

                {circle.description && (
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{circle.description}</p>
                )}

                <div className="flex items-center gap-3 text-xs text-gray-500 mb-4">
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {circle.member_count || 0}
                  </span>
                  {circle.location_name && (
                    <span className="flex items-center gap-1 truncate">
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

                <div className="flex gap-2">
                  <button
                    onClick={() => router.push(`/circles/${circle.id}`)}
                    className="flex-1 py-2 border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 text-sm font-medium"
                  >
                    View
                  </button>
                  <button
                    onClick={() => handleJoin(circle.id)}
                    className="flex-1 py-2 bg-gradient-to-r from-orange-400 to-pink-400 text-white rounded-xl text-sm font-medium"
                  >
                    Join
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

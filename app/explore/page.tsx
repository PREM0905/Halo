'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Search, MapPin, Users, Clock, Filter, Plus, ArrowLeft,
  Loader2, ChevronRight, Bookmark, BookmarkCheck
} from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { circlesAPI } from '@/lib/api';

const CATEGORIES = ['All', 'Study', 'Event', 'Chill', 'Food', 'Sports', 'Gaming', 'Music', 'Other'];

export default function ExplorePage() {
  const router = useRouter();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  
  const [circles, setCircles] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [savedCircles, setSavedCircles] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Get user location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        () => {
          // Default location
          setLocation({ lat: 37.7749, lng: -122.4194 });
        }
      );
    }
  }, []);

  useEffect(() => {
    if (location) {
      loadCircles();
    }
  }, [location, selectedCategory]);

  const loadCircles = async () => {
    setIsLoading(true);
    try {
      let result;
      if (selectedCategory === 'All' && location) {
        result = await circlesAPI.getNearby(location.lat, location.lng, 50);
      } else if (selectedCategory !== 'All') {
        result = await circlesAPI.getByCategory(selectedCategory);
      }

      if (result?.success && result.data) {
        setCircles(result.data);
      }
    } catch (error) {
      console.error('Error loading circles:', error);
    }
    setIsLoading(false);
  };

  const handleSaveCircle = async (circleId: string) => {
    if (savedCircles.has(circleId)) {
      await circlesAPI.unsave(circleId);
      setSavedCircles(prev => {
        const next = new Set(prev);
        next.delete(circleId);
        return next;
      });
    } else {
      await circlesAPI.save(circleId);
      setSavedCircles(prev => new Set(prev).add(circleId));
    }
  };

  const handleJoinCircle = async (circleId: string) => {
    const result = await circlesAPI.join(circleId);
    if (result.success) {
      router.push(`/circles/${circleId}`);
    }
  };

  const filteredCircles = circles.filter(circle =>
    circle.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    circle.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatTimeLeft = (expiresAt: string) => {
    const diff = new Date(expiresAt).getTime() - Date.now();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    if (hours > 0) return `${hours}h ${mins}m left`;
    return `${mins}m left`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200 px-4 py-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <button onClick={() => router.back()} className="p-2 hover:bg-gray-100 rounded-xl lg:hidden">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-2xl font-bold">Explore Circles</h1>
            <button
              onClick={() => router.push('/circles/create')}
              className="ml-auto flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-400 to-pink-400 text-white rounded-xl"
            >
              <Plus className="w-5 h-5" />
              <span className="hidden sm:inline">Create</span>
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search circles..."
              className="w-full pl-12 pr-4 py-3 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto pb-2 mt-4 scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition ${
                  selectedCategory === cat
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
          </div>
        ) : filteredCircles.length === 0 ? (
          <div className="text-center py-16">
            <MapPin className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-700">No circles found</h3>
            <p className="text-gray-500 mt-2">Try a different category or create your own!</p>
            <button
              onClick={() => router.push('/circles/create')}
              className="mt-6 px-6 py-3 bg-gradient-to-r from-orange-400 to-pink-400 text-white rounded-xl hover:shadow-lg transition"
            >
              Create a Circle
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCircles.map((circle, index) => (
              <motion.div
                key={circle.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 min-w-0">
                    <span className="inline-block px-2 py-1 bg-orange-100 text-orange-600 text-xs font-medium rounded-full mb-2">
                      {circle.category}
                    </span>
                    <h3 className="font-bold text-gray-900 truncate">{circle.name}</h3>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSaveCircle(circle.id);
                    }}
                    className="p-2 hover:bg-gray-100 rounded-full"
                  >
                    {savedCircles.has(circle.id) ? (
                      <BookmarkCheck className="w-5 h-5 text-orange-500" />
                    ) : (
                      <Bookmark className="w-5 h-5 text-gray-400" />
                    )}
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

                {circle.vibe_tags?.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-4">
                    {circle.vibe_tags.slice(0, 3).map((tag: string) => (
                      <span key={tag} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    onClick={() => router.push(`/circles/${circle.id}`)}
                    className="flex-1 py-2 border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 text-sm font-medium"
                  >
                    View
                  </button>
                  <button
                    onClick={() => handleJoinCircle(circle.id)}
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

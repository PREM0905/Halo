'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowLeft, MapPin, Users, Clock, MessageCircle, Edit, Trash2,
  Loader2, Bookmark, BookmarkCheck, Share2, LogOut, Crown, Tag
} from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { circlesAPI } from '@/lib/api';

export default function CircleDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const circleId = params.id as string;
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  
  const [circle, setCircle] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isMember, setIsMember] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isJoining, setIsJoining] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (circleId) {
      loadCircle();
    }
  }, [circleId]);

  const loadCircle = async () => {
    setIsLoading(true);
    const result = await circlesAPI.getById(circleId);
    if (result.success && result.data) {
      setCircle(result.data);
      // Check if user is member
      const isMemberCheck = result.data.members?.some((m: any) => m.id === user?.id || m.user_id === user?.id);
      setIsMember(isMemberCheck || false);
      setIsSaved(result.data.is_saved || false);
    } else {
      setError('Circle not found');
    }
    setIsLoading(false);
  };

  const handleJoin = async () => {
    if (!isAuthenticated) {
      router.push('/auth/login');
      return;
    }

    setIsJoining(true);
    const result = await circlesAPI.join(circleId);
    if (result.success) {
      setIsMember(true);
      await loadCircle();
    }
    setIsJoining(false);
  };

  const handleLeave = async () => {
    if (confirm('Are you sure you want to leave this circle?')) {
      await circlesAPI.leave(circleId);
      setIsMember(false);
      await loadCircle();
    }
  };

  const handleSave = async () => {
    if (isSaved) {
      await circlesAPI.unsave(circleId);
      setIsSaved(false);
    } else {
      await circlesAPI.save(circleId);
      setIsSaved(true);
    }
  };

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this circle? This cannot be undone.')) {
      await circlesAPI.delete(circleId);
      router.push('/my-circles');
    }
  };

  const handleShare = () => {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: circle?.name, url });
    } else {
      navigator.clipboard.writeText(url);
      alert('Link copied to clipboard!');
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

  const isCreator = circle?.creator_id === user?.id;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
      </div>
    );
  }

  if (error || !circle) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <p className="text-gray-600 mb-4">{error || 'Circle not found'}</p>
        <button
          onClick={() => router.push('/explore')}
          className="px-6 py-3 bg-orange-500 text-white rounded-xl"
        >
          Explore Circles
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <header className="bg-gradient-to-r from-orange-400 to-pink-400 text-white px-4 pt-4 pb-20">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <button onClick={() => router.back()} className="p-2 hover:bg-white/20 rounded-xl">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2">
            <button onClick={handleShare} className="p-2 hover:bg-white/20 rounded-xl">
              <Share2 className="w-6 h-6" />
            </button>
            <button onClick={handleSave} className="p-2 hover:bg-white/20 rounded-xl">
              {isSaved ? (
                <BookmarkCheck className="w-6 h-6" />
              ) : (
                <Bookmark className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-2xl mx-auto px-4 -mt-16">
        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Circle Info */}
          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 bg-orange-100 text-orange-600 text-xs font-medium rounded-full">
                    {circle.category}
                  </span>
                  {circle.expires_at && (
                    <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatTimeLeft(circle.expires_at)}
                    </span>
                  )}
                </div>
                <h1 className="text-2xl font-bold text-gray-900">{circle.name}</h1>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-orange-400 to-pink-400 flex items-center justify-center text-white text-2xl font-bold">
                {circle.name?.[0]?.toUpperCase() || 'C'}
              </div>
            </div>

            {circle.description && (
              <p className="text-gray-600 mb-4">{circle.description}</p>
            )}

            {/* Stats */}
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
              <span className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                {circle.member_count || 0} members
              </span>
              {circle.location_name && (
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {circle.location_name}
                </span>
              )}
            </div>

            {/* Vibe Tags */}
            {circle.vibe_tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {circle.vibe_tags.map((tag: string) => (
                  <span key={tag} className="px-3 py-1 bg-pink-100 text-pink-600 text-xs font-medium rounded-full flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Creator Info */}
            {circle.creator && (
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-400 to-pink-400 flex items-center justify-center text-white font-bold">
                  {circle.creator.username?.[0]?.toUpperCase() || 'C'}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 flex items-center gap-1">
                    <Crown className="w-4 h-4 text-yellow-500" />
                    @{circle.creator.username}
                  </p>
                  <p className="text-xs text-gray-500">Circle Creator</p>
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="border-t border-gray-100 p-4 flex gap-3">
            {isMember ? (
              <>
                <button
                  onClick={() => router.push(`/circles/${circleId}/chat`)}
                  className="flex-1 py-3 bg-gradient-to-r from-orange-400 to-pink-400 text-white rounded-xl font-medium flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  Open Chat
                </button>
                <button
                  onClick={handleLeave}
                  className="px-4 py-3 border border-red-200 text-red-600 rounded-xl hover:bg-red-50"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </>
            ) : (
              <button
                onClick={handleJoin}
                disabled={isJoining}
                className="flex-1 py-3 bg-gradient-to-r from-orange-400 to-pink-400 text-white rounded-xl font-medium flex items-center justify-center gap-2"
              >
                {isJoining ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Users className="w-5 h-5" />
                    Join Circle
                  </>
                )}
              </button>
            )}
          </div>

          {/* Creator Actions */}
          {isCreator && (
            <div className="border-t border-gray-100 p-4 bg-gray-50">
              <p className="text-xs text-gray-500 mb-3">Creator Actions</p>
              <div className="flex gap-3">
                <button
                  onClick={() => router.push(`/circles/${circleId}/edit`)}
                  className="flex-1 py-2 border border-gray-200 text-gray-700 rounded-xl hover:bg-white flex items-center justify-center gap-2"
                >
                  <Edit className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={handleDelete}
                  className="flex-1 py-2 border border-red-200 text-red-600 rounded-xl hover:bg-red-50 flex items-center justify-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Members */}
        <div className="mt-6 bg-white rounded-2xl shadow-sm p-6">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Users className="w-5 h-5" />
            Members ({circle.members?.length || 0})
          </h3>
          {circle.members?.length > 0 ? (
            <div className="space-y-3">
              {circle.members.slice(0, 10).map((member: any) => (
                <div
                  key={member.id || member.user_id}
                  className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-xl cursor-pointer"
                  onClick={() => router.push(`/profile/${member.id || member.user_id}`)}
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-400 to-pink-400 flex items-center justify-center text-white font-bold">
                    {member.username?.[0]?.toUpperCase() || '?'}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">@{member.username}</p>
                    <p className="text-xs text-gray-500">{member.role}</p>
                  </div>
                  {member.role === 'creator' && (
                    <Crown className="w-4 h-4 text-yellow-500 ml-auto" />
                  )}
                </div>
              ))}
              {circle.members.length > 10 && (
                <p className="text-center text-sm text-gray-500">
                  +{circle.members.length - 10} more members
                </p>
              )}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-4">No members yet</p>
          )}
        </div>
      </main>
    </div>
  );
}

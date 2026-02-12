'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  User, Mail, Camera, MapPin, Calendar, Users, Edit2,
  ArrowLeft, Loader2, Check, X, Save
} from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { followersAPI } from '@/lib/api';

export default function MyProfilePage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading: authLoading, updateUser } = useAuth();
  
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    username: '',
    bio: '',
    avatar: '',
  });
  const [stats, setStats] = useState({
    followers: 0,
    following: 0,
    circles: 0,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/auth/login');
    }
  }, [authLoading, isAuthenticated, router]);

  useEffect(() => {
    if (user) {
      setEditData({
        username: user.username || '',
        bio: user.bio || '',
        avatar: user.avatar || '',
      });
      loadStats();
    }
  }, [user]);

  const loadStats = async () => {
    if (!user?.id) return;
    
    try {
      const [followersRes, followingRes] = await Promise.all([
        followersAPI.getFollowers(user.id),
        followersAPI.getFollowing(user.id),
      ]);
      
      setStats({
        followers: followersRes.success ? (followersRes.data as any)?.length || 0 : 0,
        following: followingRes.success ? (followingRes.data as any)?.length || 0 : 0,
        circles: 0,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const handleSave = async () => {
    setError('');
    setSuccess('');
    setIsSaving(true);

    const result = await updateUser(editData);

    if (result.success) {
      setSuccess('Profile updated successfully!');
      setIsEditing(false);
      setTimeout(() => setSuccess(''), 3000);
    } else {
      setError(result.error || 'Failed to update profile');
    }

    setIsSaving(false);
  };

  if (authLoading || !user) {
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
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => router.back()} className="p-2 hover:bg-gray-100 rounded-xl">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-bold">My Profile</h1>
          </div>
          {isEditing ? (
            <div className="flex gap-2">
              <button
                onClick={() => setIsEditing(false)}
                className="p-2 hover:bg-gray-100 rounded-xl"
              >
                <X className="w-5 h-5" />
              </button>
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-xl"
              >
                {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                Save
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-xl"
            >
              <Edit2 className="w-4 h-4" />
              Edit
            </button>
          )}
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6">
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600"
          >
            {error}
          </motion.div>
        )}

        {success && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 p-4 bg-green-50 border border-green-200 rounded-xl text-green-600 flex items-center gap-2"
          >
            <Check className="w-5 h-5" />
            {success}
          </motion.div>
        )}

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          {/* Cover */}
          <div className="h-32 bg-gradient-to-r from-orange-400 to-pink-400" />

          {/* Avatar & Info */}
          <div className="px-6 pb-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 -mt-16 mb-6">
              <div className="relative">
                <div className="w-32 h-32 rounded-full bg-white p-1 shadow-lg">
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.username}
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full rounded-full bg-gradient-to-r from-orange-400 to-pink-400 flex items-center justify-center text-white text-4xl font-bold">
                      {user.username?.[0]?.toUpperCase() || 'U'}
                    </div>
                  )}
                </div>
                {isEditing && (
                  <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-lg hover:bg-gray-50">
                    <Camera className="w-5 h-5 text-gray-600" />
                  </button>
                )}
              </div>

              <div className="flex-1 text-center sm:text-left">
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.username}
                    onChange={(e) => setEditData({ ...editData, username: e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '') })}
                    className="text-2xl font-bold text-gray-900 bg-gray-100 rounded-xl px-4 py-2 w-full sm:w-auto"
                  />
                ) : (
                  <h2 className="text-2xl font-bold text-gray-900">@{user.username}</h2>
                )}
                <p className="text-gray-500 flex items-center justify-center sm:justify-start gap-1 mt-1">
                  <Mail className="w-4 h-4" />
                  {user.email}
                </p>
              </div>
            </div>

            {/* Bio */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
              {isEditing ? (
                <textarea
                  value={editData.bio}
                  onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                  placeholder="Tell us about yourself..."
                  rows={3}
                  maxLength={200}
                  className="w-full px-4 py-3 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none"
                />
              ) : (
                <p className="text-gray-700">
                  {user.bio || 'No bio yet. Click edit to add one!'}
                </p>
              )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <button
                onClick={() => router.push(`/profile/${user.id}/followers`)}
                className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition text-center"
              >
                <p className="text-2xl font-bold text-gray-900">{stats.followers}</p>
                <p className="text-sm text-gray-500">Followers</p>
              </button>
              <button
                onClick={() => router.push(`/profile/${user.id}/following`)}
                className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition text-center"
              >
                <p className="text-2xl font-bold text-gray-900">{stats.following}</p>
                <p className="text-sm text-gray-500">Following</p>
              </button>
              <div className="p-4 bg-gray-50 rounded-xl text-center">
                <p className="text-2xl font-bold text-gray-900">{stats.circles}</p>
                <p className="text-sm text-gray-500">Circles</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => router.push('/my-circles')}
                className="flex items-center justify-center gap-2 py-3 bg-gray-100 rounded-xl hover:bg-gray-200 transition"
              >
                <Users className="w-5 h-5" />
                My Circles
              </button>
              <button
                onClick={() => router.push('/saved')}
                className="flex items-center justify-center gap-2 py-3 bg-gray-100 rounded-xl hover:bg-gray-200 transition"
              >
                <MapPin className="w-5 h-5" />
                Saved Places
              </button>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-6 bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-gray-900 mb-4">Account Information</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-gray-600">
              <Calendar className="w-5 h-5 text-gray-400" />
              <span>Joined {new Date(user.created_at || Date.now()).toLocaleDateString()}</span>
            </div>
            {user.isVerified && (
              <div className="flex items-center gap-3 text-green-600">
                <Check className="w-5 h-5" />
                <span>Verified Account</span>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

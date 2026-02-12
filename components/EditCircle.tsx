'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, Loader2, AlertCircle, Check, Settings, Globe, Lock, Users, Clock } from 'lucide-react';
import { api } from '@/lib/api';

interface Circle {
  id: string;
  name: string;
  description?: string;
  category: string;
  visibility: 'public' | 'private' | 'friends';
  expires_at?: string;
  max_members?: number;
}

interface EditCircleProps {
  circleId: string;
  onClose: () => void;
  onUpdate: (circle: Circle) => void;
}

export default function EditCircle({ circleId, onClose, onUpdate }: EditCircleProps) {
  const [circle, setCircle] = useState<Circle | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    visibility: 'public' as 'public' | 'private' | 'friends',
    expires_at: '',
    max_members: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const categories = [
    'Social', 'Gaming', 'Music', 'Sports', 'Food', 'Travel', 
    'Tech', 'Art', 'Study', 'Work', 'Fitness', 'Other'
  ];

  useEffect(() => {
    fetchCircle();
  }, [circleId]);

  const fetchCircle = async () => {
    try {
      const response = await api.get(`/circles/${circleId}`);
      const circleData = response.data.circle;
      setCircle(circleData);
      setFormData({
        name: circleData.name || '',
        description: circleData.description || '',
        category: circleData.category || '',
        visibility: circleData.visibility || 'public',
        expires_at: circleData.expires_at ? new Date(circleData.expires_at).toISOString().slice(0, 16) : '',
        max_members: circleData.max_members?.toString() || ''
      });
    } catch (error) {
      setError('Failed to load circle details');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    try {
      const updateData: any = {
        name: formData.name,
        description: formData.description || null,
        category: formData.category,
        visibility: formData.visibility
      };

      if (formData.expires_at) {
        updateData.expires_at = new Date(formData.expires_at).toISOString();
      }

      if (formData.max_members) {
        updateData.max_members = parseInt(formData.max_members);
      }

      const response = await api.put(`/circles/${circleId}`, updateData);
      const updatedCircle = response.data.circle;
      
      setSuccess(true);
      onUpdate(updatedCircle);
      
      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (error: any) {
      setError(error.response?.data?.message || 'Failed to update circle');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full">
          <div className="flex items-center justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
          </div>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-2xl p-8 max-w-md w-full text-center"
        >
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Circle Updated!</h2>
          <p className="text-gray-600">Your circle has been updated successfully.</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="sticky top-0 bg-white border-b px-6 py-4 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-orange-600" />
                <h1 className="text-lg font-bold">Edit Circle</h1>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <span className="text-red-700 text-sm">{error}</span>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Circle Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              required
              maxLength={50}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
              rows={3}
              maxLength={200}
              placeholder="What's this circle about?"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              required
            >
              <option value="">Select a category</option>
              {categories.map(cat => (
                <option key={cat} value={cat.toLowerCase()}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Visibility
            </label>
            <div className="space-y-2">
              {[
                { value: 'public', icon: Globe, label: 'Public', desc: 'Anyone can find and join' },
                { value: 'friends', icon: Users, label: 'Friends Only', desc: 'Only your friends can join' },
                { value: 'private', icon: Lock, label: 'Private', desc: 'Invite only' }
              ].map(({ value, icon: Icon, label, desc }) => (
                <label key={value} className="flex items-center gap-3 p-3 border rounded-xl cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="visibility"
                    value={value}
                    checked={formData.visibility === value}
                    onChange={(e) => setFormData(prev => ({ ...prev, visibility: e.target.value as any }))}
                    className="text-orange-500"
                  />
                  <Icon className="w-5 h-5 text-gray-600" />
                  <div>
                    <div className="font-medium text-gray-900">{label}</div>
                    <div className="text-sm text-gray-500">{desc}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Expires At (Optional)
            </label>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="datetime-local"
                value={formData.expires_at}
                onChange={(e) => setFormData(prev => ({ ...prev, expires_at: e.target.value }))}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                min={new Date().toISOString().slice(0, 16)}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Max Members (Optional)
            </label>
            <input
              type="number"
              value={formData.max_members}
              onChange={(e) => setFormData(prev => ({ ...prev, max_members: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              min="2"
              max="100"
              placeholder="No limit"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 bg-orange-500 text-white px-4 py-3 rounded-xl font-medium hover:bg-orange-600 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {saving ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowLeft, User, Bell, Shield, Palette, Moon, Sun, Globe,
  LogOut, Trash2, ChevronRight, Loader2, Check
} from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { useTheme } from '@/components/ThemeProvider';

export default function SettingsPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading: authLoading, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  
  const [notifications, setNotifications] = useState({
    messages: true,
    followers: true,
    circleActivity: true,
    marketing: false,
  });
  const [privacy, setPrivacy] = useState({
    showOnline: true,
    showLocation: true,
    allowDMs: true,
  });
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/auth/login');
    }
  }, [authLoading, isAuthenticated, router]);

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate save
    await new Promise(resolve => setTimeout(resolve, 500));
    setIsSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  const handleDeleteAccount = () => {
    if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      // Would call API here
      alert('Account deletion would be processed');
    }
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
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => router.back()} className="p-2 hover:bg-gray-100 rounded-xl">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-bold">Settings</h1>
          </div>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-xl disabled:opacity-50"
          >
            {isSaving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : saved ? (
              <>
                <Check className="w-4 h-4" />
                Saved
              </>
            ) : (
              'Save'
            )}
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Account */}
        <section className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b bg-gray-50">
            <h2 className="font-semibold text-gray-900 flex items-center gap-2">
              <User className="w-5 h-5" />
              Account
            </h2>
          </div>
          <div>
            <button
              onClick={() => router.push('/profile/me')}
              className="w-full flex items-center justify-between px-4 py-4 hover:bg-gray-50"
            >
              <div>
                <p className="font-medium text-gray-900">Edit Profile</p>
                <p className="text-sm text-gray-500">Update your name, bio, and avatar</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
            <button
              onClick={() => router.push('/settings/change-password')}
              className="w-full flex items-center justify-between px-4 py-4 hover:bg-gray-50 border-t"
            >
              <div>
                <p className="font-medium text-gray-900">Change Password</p>
                <p className="text-sm text-gray-500">Update your password</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </section>

        {/* Appearance */}
        <section className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b bg-gray-50">
            <h2 className="font-semibold text-gray-900 flex items-center gap-2">
              <Palette className="w-5 h-5" />
              Appearance
            </h2>
          </div>
          <div className="p-4">
            <p className="text-sm text-gray-700 mb-3">Theme</p>
            <div className="flex gap-2">
              {(['light', 'dark', 'default'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTheme(t)}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 transition ${
                    theme === t
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {t === 'light' && <Sun className="w-5 h-5" />}
                  {t === 'dark' && <Moon className="w-5 h-5" />}
                  {t === 'default' && <Globe className="w-5 h-5" />}
                  <span className="capitalize">{t === 'default' ? 'System' : t}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Notifications */}
        <section className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b bg-gray-50">
            <h2 className="font-semibold text-gray-900 flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notifications
            </h2>
          </div>
          <div className="divide-y">
            <ToggleItem
              label="New Messages"
              description="Get notified when you receive a message"
              checked={notifications.messages}
              onChange={(v) => setNotifications(prev => ({ ...prev, messages: v }))}
            />
            <ToggleItem
              label="New Followers"
              description="Get notified when someone follows you"
              checked={notifications.followers}
              onChange={(v) => setNotifications(prev => ({ ...prev, followers: v }))}
            />
            <ToggleItem
              label="Circle Activity"
              description="Get notified about activity in your circles"
              checked={notifications.circleActivity}
              onChange={(v) => setNotifications(prev => ({ ...prev, circleActivity: v }))}
            />
            <ToggleItem
              label="Marketing"
              description="Receive updates about new features"
              checked={notifications.marketing}
              onChange={(v) => setNotifications(prev => ({ ...prev, marketing: v }))}
            />
          </div>
        </section>

        {/* Privacy */}
        <section className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b bg-gray-50">
            <h2 className="font-semibold text-gray-900 flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Privacy
            </h2>
          </div>
          <div className="divide-y">
            <ToggleItem
              label="Show Online Status"
              description="Let others see when you're online"
              checked={privacy.showOnline}
              onChange={(v) => setPrivacy(prev => ({ ...prev, showOnline: v }))}
            />
            <ToggleItem
              label="Show Location"
              description="Let circles see your approximate location"
              checked={privacy.showLocation}
              onChange={(v) => setPrivacy(prev => ({ ...prev, showLocation: v }))}
            />
            <ToggleItem
              label="Allow Direct Messages"
              description="Let others send you direct messages"
              checked={privacy.allowDMs}
              onChange={(v) => setPrivacy(prev => ({ ...prev, allowDMs: v }))}
            />
          </div>
        </section>

        {/* Danger Zone */}
        <section className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b bg-red-50">
            <h2 className="font-semibold text-red-600">Danger Zone</h2>
          </div>
          <div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-4 hover:bg-gray-50 text-left"
            >
              <LogOut className="w-5 h-5 text-gray-600" />
              <div>
                <p className="font-medium text-gray-900">Sign Out</p>
                <p className="text-sm text-gray-500">Sign out of your account</p>
              </div>
            </button>
            <button
              onClick={() => router.push('/settings/logout-all')}
              className="w-full flex items-center gap-3 px-4 py-4 hover:bg-gray-50 text-left border-t"
            >
              <LogOut className="w-5 h-5 text-gray-600" />
              <div>
                <p className="font-medium text-gray-900">Logout All Devices</p>
                <p className="text-sm text-gray-500">Sign out from all devices</p>
              </div>
            </button>
            <button
              onClick={handleDeleteAccount}
              className="w-full flex items-center gap-3 px-4 py-4 hover:bg-red-50 text-left border-t"
            >
              <Trash2 className="w-5 h-5 text-red-600" />
              <div>
                <p className="font-medium text-red-600">Delete Account</p>
                <p className="text-sm text-gray-500">Permanently delete your account and data</p>
              </div>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

// Toggle component
function ToggleItem({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between px-4 py-4">
      <div>
        <p className="font-medium text-gray-900">{label}</p>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={`w-12 h-7 rounded-full transition-colors ${
          checked ? 'bg-orange-500' : 'bg-gray-200'
        }`}
      >
        <motion.div
          className="w-5 h-5 bg-white rounded-full shadow"
          animate={{ x: checked ? 24 : 4 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      </button>
    </div>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  MapPin, Users, MessageCircle, Bell, Search, Plus, Settings,
  LogOut, Home, Compass, Bookmark, User, ChevronRight, Loader2
} from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { circlesAPI, usersAPI } from '@/lib/api';
import SuggestedUsers from '@/components/SuggestedUsers';
import NotificationSystem from '@/components/NotificationSystem';

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading: authLoading, logout } = useAuth();
  const [nearbyCircles, setNearbyCircles] = useState<any[]>([]);
  const [myCircles, setMyCircles] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/auth/login');
    }
  }, [authLoading, isAuthenticated, router]);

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
        (error) => {
          console.error('Location error:', error);
          // Default to a location
          setLocation({ lat: 37.7749, lng: -122.4194 });
        }
      );
    }
  }, []);

  useEffect(() => {
    if (location && isAuthenticated) {
      loadData();
    }
  }, [location, isAuthenticated]);

  const loadData = async () => {
    setIsLoading(true);
    try {
      // Load nearby circles
      if (location) {
        const nearby = await circlesAPI.getNearby(location.lat, location.lng, 10);
        if (nearby.success && nearby.data) {
          setNearbyCircles(nearby.data.slice(0, 5));
        }
      }

      // Load my circles
      const my = await circlesAPI.getMy();
      if (my.success && my.data) {
        setMyCircles(my.data);
      }

      // Load notifications
      const notifs = await usersAPI.getNotifications();
      if (notifs.success && notifs.data) {
        setNotifications(notifs.data.notifications?.slice(0, 5) || []);
        setUnreadCount(notifs.data.unreadCount || 0);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
    setIsLoading(false);
  };

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  if (authLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 z-40 hidden lg:block">
        <div className="p-6">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
            Halo
          </h1>
        </div>

        <nav className="px-4 space-y-1">
          <NavItem icon={Home} label="Dashboard" active onClick={() => {}} />
          <NavItem icon={Compass} label="Explore Circles" onClick={() => router.push('/explore')} />
          <NavItem icon={MapPin} label="Nearby" onClick={() => router.push('/home/nearby')} />
          <NavItem icon={Users} label="My Circles" onClick={() => router.push('/my-circles')} />
          <NavItem icon={Bookmark} label="Saved" onClick={() => router.push('/saved')} />
          <NavItem icon={User} label="Profile" onClick={() => router.push(`/profile/${user?.id}`)} />
          <NavItem icon={Bell} label="Notifications" badge={unreadCount} onClick={() => router.push('/notifications')} />
          <NavItem icon={Settings} label="Settings" onClick={() => router.push('/settings')} />
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition"
          >
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 min-h-screen">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Welcome back, {user?.username}!</h2>
              <p className="text-gray-500">Here's what's happening in your circles</p>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push('/circles/create')}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-400 to-pink-400 text-white rounded-xl hover:shadow-lg transition"
              >
                <Plus className="w-5 h-5" />
                Create Circle
              </button>
              <NotificationSystem />
              <button
                onClick={() => router.push(`/profile/${user?.id}`)}
                className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-400 to-pink-400 flex items-center justify-center text-white font-bold"
              >
                {user?.username?.[0]?.toUpperCase() || 'U'}
              </button>
            </div>
          </div>
        </header>

        <div className="p-6">
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* My Circles */}
              <div className="lg:col-span-2 space-y-6">
                <section className="bg-white rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-gray-900">My Active Circles</h3>
                    <button
                      onClick={() => router.push('/my-circles')}
                      className="text-sm text-orange-500 hover:text-orange-600 flex items-center gap-1"
                    >
                      View all <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {myCircles.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>You haven't joined any circles yet</p>
                      <button
                        onClick={() => router.push('/explore')}
                        className="mt-4 px-4 py-2 bg-orange-100 text-orange-600 rounded-xl hover:bg-orange-200 transition"
                      >
                        Explore Circles
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {myCircles.slice(0, 4).map((circle) => (
                        <CircleCard
                          key={circle.id}
                          circle={circle}
                          onClick={() => router.push(`/circles/${circle.id}`)}
                        />
                      ))}
                    </div>
                  )}
                </section>

                {/* Nearby Circles */}
                <section className="bg-white rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-gray-900">Nearby Circles</h3>
                    <button
                      onClick={() => router.push('/home/nearby')}
                      className="text-sm text-orange-500 hover:text-orange-600 flex items-center gap-1"
                    >
                      View all <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {nearbyCircles.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <MapPin className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>No circles nearby</p>
                      <button
                        onClick={() => router.push('/circles/create')}
                        className="mt-4 px-4 py-2 bg-orange-100 text-orange-600 rounded-xl hover:bg-orange-200 transition"
                      >
                        Create One
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {nearbyCircles.map((circle) => (
                        <CircleCard
                          key={circle.id}
                          circle={circle}
                          onClick={() => router.push(`/circles/${circle.id}`)}
                          showDistance
                        />
                      ))}
                    </div>
                  )}
                </section>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Quick Stats */}
                <section className="bg-white rounded-2xl p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Your Stats</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <StatCard icon={Users} label="Circles Joined" value={myCircles.length} />
                    <StatCard icon={MessageCircle} label="Messages" value="--" />
                    <StatCard icon={Users} label="Followers" value="--" />
                    <StatCard icon={Users} label="Following" value="--" />
                  </div>
                </section>

                {/* Recent Notifications */}
                <section className="bg-white rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-gray-900">Notifications</h3>
                    {unreadCount > 0 && (
                      <span className="px-2 py-1 bg-red-100 text-red-600 text-xs rounded-full">
                        {unreadCount} new
                      </span>
                    )}
                  </div>

                  {notifications.length === 0 ? (
                    <p className="text-center py-4 text-gray-500 text-sm">No notifications yet</p>
                  ) : (
                    <div className="space-y-3">
                      {notifications.map((notif) => (
                        <div
                          key={notif.id}
                          className={`p-3 rounded-xl ${notif.is_read ? 'bg-gray-50' : 'bg-orange-50'}`}
                        >
                          <p className="text-sm font-medium text-gray-900">{notif.title}</p>
                          <p className="text-xs text-gray-500 mt-1">{notif.message}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                {/* Suggested Users */}
                <SuggestedUsers />
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 lg:hidden z-40">
        <div className="flex items-center justify-around">
          <MobileNavItem icon={Home} label="Home" active onClick={() => {}} />
          <MobileNavItem icon={Compass} label="Explore" onClick={() => router.push('/explore')} />
          <MobileNavItem icon={Plus} label="Create" highlight onClick={() => router.push('/circles/create')} />
          <MobileNavItem icon={Bell} label="Alerts" badge={unreadCount} onClick={() => router.push('/notifications')} />
          <MobileNavItem icon={User} label="Profile" onClick={() => router.push(`/profile/${user?.id}`)} />
        </div>
      </nav>
    </div>
  );
}

// Components
function NavItem({ icon: Icon, label, active, badge, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${
        active ? 'bg-orange-50 text-orange-600' : 'text-gray-600 hover:bg-gray-50'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span className="font-medium">{label}</span>
      {badge > 0 && (
        <span className="ml-auto px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">
          {badge}
        </span>
      )}
    </button>
  );
}

function MobileNavItem({ icon: Icon, label, active, badge, highlight, onClick }: any) {
  return (
    <button onClick={onClick} className="flex flex-col items-center gap-1 relative">
      <div className={`p-2 rounded-full ${highlight ? 'bg-gradient-to-r from-orange-400 to-pink-400' : ''}`}>
        <Icon className={`w-5 h-5 ${highlight ? 'text-white' : active ? 'text-orange-500' : 'text-gray-500'}`} />
      </div>
      <span className={`text-xs ${active ? 'text-orange-500' : 'text-gray-500'}`}>{label}</span>
      {badge > 0 && (
        <span className="absolute -top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center">
          {badge}
        </span>
      )}
    </button>
  );
}

function CircleCard({ circle, onClick, showDistance }: any) {
  return (
    <motion.button
      onClick={onClick}
      className="w-full flex items-center gap-4 p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition text-left"
      whileHover={{ scale: 1.01 }}
    >
      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-400 to-pink-400 flex items-center justify-center text-white font-bold">
        {circle.name?.[0]?.toUpperCase() || 'C'}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-gray-900 truncate">{circle.name}</h4>
        <div className="flex items-center gap-2 text-sm text-gray-500">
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
        </div>
      </div>
      {showDistance && circle.distance_km && (
        <span className="text-sm text-gray-400">{circle.distance_km.toFixed(1)} km</span>
      )}
      <ChevronRight className="w-5 h-5 text-gray-400" />
    </motion.button>
  );
}

function StatCard({ icon: Icon, label, value }: any) {
  return (
    <div className="p-4 bg-gray-50 rounded-xl">
      <Icon className="w-5 h-5 text-orange-500 mb-2" />
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      <p className="text-xs text-gray-500">{label}</p>
    </div>
  );
}

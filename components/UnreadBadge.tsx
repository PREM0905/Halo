'use client';

import React, { useState, useEffect } from 'react';
import { api } from '@/lib/api';

interface UnreadBadgeProps {
  circleId: string;
  className?: string;
}

export default function UnreadBadge({ circleId, className = '' }: UnreadBadgeProps) {
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUnreadCount();
    
    // Poll for updates every 30 seconds
    const interval = setInterval(fetchUnreadCount, 30000);
    return () => clearInterval(interval);
  }, [circleId]);

  const fetchUnreadCount = async () => {
    try {
      const response = await api.get(`/circles/${circleId}/unread`);
      setUnreadCount(response.data.unread_count || 0);
    } catch (error) {
      console.error('Failed to fetch unread count:', error);
      setUnreadCount(0);
    } finally {
      setLoading(false);
    }
  };

  // Update unread count when new messages arrive (can be called from parent)
  const markAsRead = () => {
    setUnreadCount(0);
  };

  // Expose markAsRead function to parent components
  React.useImperativeHandle(React.forwardRef(() => null), () => ({
    markAsRead,
    refresh: fetchUnreadCount
  }));

  if (loading || unreadCount === 0) {
    return null;
  }

  return (
    <div className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 bg-red-500 text-white text-xs font-bold rounded-full ${className}`}>
      {unreadCount > 99 ? '99+' : unreadCount}
    </div>
  );
}

// Hook version for easier usage
export function useUnreadCount(circleId: string) {
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!circleId) return;

    const fetchUnreadCount = async () => {
      try {
        const response = await api.get(`/circles/${circleId}/unread`);
        setUnreadCount(response.data.unread_count || 0);
      } catch (error) {
        console.error('Failed to fetch unread count:', error);
        setUnreadCount(0);
      } finally {
        setLoading(false);
      }
    };

    fetchUnreadCount();
    
    // Poll for updates every 30 seconds
    const interval = setInterval(fetchUnreadCount, 30000);
    return () => clearInterval(interval);
  }, [circleId]);

  const markAsRead = () => {
    setUnreadCount(0);
  };

  const refresh = async () => {
    if (!circleId) return;
    
    try {
      const response = await api.get(`/circles/${circleId}/unread`);
      setUnreadCount(response.data.unread_count || 0);
    } catch (error) {
      console.error('Failed to refresh unread count:', error);
    }
  };

  return { unreadCount, loading, markAsRead, refresh };
}
'use client';

import { useAuth } from '@/lib/AuthContext';
import { getUserPersona, isValidUserPersona } from '@/lib/userPersonas';
import { useEffect } from 'react';

export function useCurrentUser() {
  const { user } = useAuth();
  
  // Get username from auth, fallback to localStorage for dev
  const username = user?.username || typeof window !== 'undefined' ? localStorage.getItem('username') : null;
  
  // Set default user if none exists
  useEffect(() => {
    if (typeof window !== 'undefined' && !localStorage.getItem('username')) {
      localStorage.setItem('username', 'aryan');
      localStorage.setItem('userId', 'user_aryan');
      localStorage.setItem('email', 'aryan@example.com');
    }
  }, []);
  
  // Normalize to lowercase for persona matching
  const normalizedUsername = (username || 'aryan').toLowerCase();
  
  // Check if valid persona, fallback to 'aryan' if not
  const validUsername = isValidUserPersona(normalizedUsername) ? normalizedUsername : 'aryan';
  
  const persona = getUserPersona(validUsername);
  
  return {
    username: validUsername,
    persona,
    isAuthenticated: !!user
  };
}

'use client';

import { useState } from 'react';
import { User, RefreshCw } from 'lucide-react';
import { USER_PERSONAS, type UserPersona } from '@/lib/userPersonas';

export default function UserSwitcher() {
  // Initialize from localStorage
  const [currentUser, setCurrentUser] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('username')?.toLowerCase() || 'aryan';
    }
    return 'aryan';
  });
  const [isOpen, setIsOpen] = useState(false);

  const switchUser = (username: UserPersona) => {
    // Store in localStorage for dev mode
    localStorage.setItem('username', username);
    localStorage.setItem('userId', `user_${username}`);
    localStorage.setItem('email', `${username}@example.com`);
    
    setCurrentUser(username);
    setIsOpen(false);
    
    // Reload the page to pick up new user
    window.location.reload();
  };

  const currentPersona = USER_PERSONAS[currentUser.toLowerCase() as UserPersona] || USER_PERSONAS.aryan;

  return (
    <div className="fixed top-4 right-4 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-xl border-2 border-white/20 rounded-full text-white font-semibold hover:bg-white/20 transition-all shadow-lg"
      >
        <User className="w-5 h-5" />
        <span>{currentPersona.name}</span>
        <RefreshCw className="w-4 h-4" />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-64 bg-white/95 backdrop-blur-xl border-2 border-gray-200 rounded-2xl shadow-2xl overflow-hidden">
          <div className="p-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white font-bold text-sm">
            Switch User (Dev Mode)
          </div>
          <div className="p-2">
            {Object.entries(USER_PERSONAS).map(([key, persona]) => (
              <button
                key={key}
                onClick={() => switchUser(key as UserPersona)}
                className={`w-full text-left px-3 py-2 rounded-lg transition-all mb-1 ${
                  currentUser === key
                    ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold'
                    : 'hover:bg-gray-100 text-gray-800'
                }`}
              >
                <div className="font-semibold">{persona.name}</div>
                <div className="text-xs opacity-80">{persona.description}</div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

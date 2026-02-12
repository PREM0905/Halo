"use client";

import { useState, useEffect } from 'react'; // Added hooks
import { Moon, Sun, Palette } from 'lucide-react';
import { useTheme } from './ThemeProvider';

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // When the component mounts, set mounted to true
  useEffect(() => {
    setMounted(true);
  }, []);

  // Prevent rendering on the server to avoid hydration mismatch
  if (!mounted) {
    return (
      <div className="flex items-center gap-2 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm p-1 rounded-full border-2 border-orange-100/50 dark:border-gray-700 shadow-sm opacity-0">
        <div className="p-2 w-8 h-8" />
        <div className="p-2 w-8 h-8" />
        <div className="p-2 w-8 h-8" />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm p-1 rounded-full border-2 border-orange-100/50 dark:border-gray-700 shadow-sm">
      <button
        onClick={() => setTheme('light')}
        className={`p-2 rounded-full transition-all ${
          theme === 'light' 
            ? 'bg-white text-gray-900 shadow-md' 
            : 'text-gray-400 hover:text-gray-600'
        }`}
        title="Light Mode"
      >
        <Sun className="w-4 h-4" />
      </button>
      <button
        onClick={() => setTheme('default')}
        className={`p-2 rounded-full transition-all ${
          theme === 'default' 
            ? 'bg-gradient-to-r from-orange-400 to-pink-400 text-white shadow-md' 
            : 'text-gray-400 hover:text-gray-600'
        }`}
        title="Default Theme"
      >
        <Palette className="w-4 h-4" />
      </button>
      <button
        onClick={() => setTheme('dark')}
        className={`p-2 rounded-full transition-all ${
          theme === 'dark' 
            ? 'bg-gray-900 text-white shadow-md' 
            : 'text-gray-400 hover:text-gray-600'
        }`}
        title="Dark Mode"
      >
        <Moon className="w-4 h-4" />
      </button>
    </div>
  );
}
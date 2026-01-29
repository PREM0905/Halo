"use client";

import { useTheme } from '@/components/ThemeProvider';
import { useEffect } from 'react';

export default function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme();

  useEffect(() => {
    const body = document.body;
    
    // Remove all theme classes
    body.classList.remove('theme-light', 'theme-dark', 'theme-default');
    
    // Apply theme-specific background and text
    if (theme === 'dark' || theme === 'default') {
      body.classList.add('theme-dark');
      body.style.background = '#000000';
      body.style.color = '#ffffff';
    } else if (theme === 'light') {
      body.classList.add('theme-light');
      body.style.background = '#ffffff';
      body.style.color = '#000000';
    }
  }, [theme]);

  return <>{children}</>;
}

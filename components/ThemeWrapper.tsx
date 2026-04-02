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
<<<<<<< HEAD
      body.style.background = 'linear-gradient(to bottom, #0D1D25 0%, #104C64 20%, #C6C6D0 40%, #D59D80 60%, #C0754D 80%, #B6410F 100%)';
      body.style.backgroundAttachment = 'fixed';
=======
      body.style.background = '#ffffff';
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
      body.style.color = '#000000';
    }
  }, [theme]);

  return <>{children}</>;
}

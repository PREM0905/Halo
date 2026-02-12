"use client";

import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { HaloEvent } from '@/app/home/nearby/data';

export type JoinedHalo = Pick<
  HaloEvent,
  'id' | 'name' | 'type' | 'date' | 'time' | 'location' | 'host' | 'description'
> & {
  members?: HaloEvent['members'];
};

interface JoinedHaloContextValue {
  joined: JoinedHalo[];
  join: (halo: JoinedHalo) => void;
  isJoined: (id: string) => boolean;
}

const JoinedHaloContext = createContext<JoinedHaloContextValue | undefined>(undefined);

const STORAGE_KEY = 'halo:joined-v1';

export function JoinedHaloProvider({ children }: { children: ReactNode }) {
  const [joined, setJoined] = useState<JoinedHalo[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as JoinedHalo[];
        setJoined(parsed);
      }
    } catch (error) {
      console.warn('Failed to read joined halos', error);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(joined));
    } catch (error) {
      console.warn('Failed to persist joined halos', error);
    }
  }, [joined]);

  const join = useCallback((halo: JoinedHalo) => {
    setJoined(prev => {
      if (prev.some(entry => entry.id === halo.id)) {
        return prev;
      }
      return [...prev, halo];
    });
  }, []);

  const isJoined = useCallback((id: string) => joined.some(entry => entry.id === id), [joined]);

  const value = useMemo(() => ({ joined, join, isJoined }), [joined, join, isJoined]);

  return <JoinedHaloContext.Provider value={value}>{children}</JoinedHaloContext.Provider>;
}

export function useJoinedHaloContext() {
  const ctx = useContext(JoinedHaloContext);
  if (!ctx) {
    throw new Error('useJoinedHaloContext must be used within JoinedHaloProvider');
  }
  return ctx;
}

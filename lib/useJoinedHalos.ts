"use client";

import { useCallback, useEffect, useState } from 'react';
import type { HaloEvent } from '@/app/home/nearby/data';

export type JoinedHalo = Pick<
  HaloEvent,
  'id' | 'name' | 'type' | 'date' | 'time' | 'location' | 'host' | 'description'
> & {
  members?: HaloEvent['members'];
};

const STORAGE_KEY = 'halo:joined-v1';

export function useJoinedHalos() {
  const [joined, setJoined] = useState<JoinedHalo[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as JoinedHalo[];
        setJoined(parsed);
      }
    } catch (err) {
      console.warn('Failed to read joined halos', err);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(joined));
    } catch (err) {
      console.warn('Failed to persist joined halos', err);
    }
  }, [joined]);

  const join = useCallback((halo: JoinedHalo) => {
    setJoined(prev => {
      if (prev.some(item => item.id === halo.id)) {
        return prev;
      }
      return [...prev, halo];
    });
  }, []);

  const isJoined = useCallback((id: string) => joined.some(item => item.id === id), [joined]);

  return { joined, join, isJoined };
}

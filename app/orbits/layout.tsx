import type { ReactNode } from 'react';
import { JoinedHaloProvider } from '@/app/home/JoinedHaloProvider';

export default function OrbitsLayout({ children }: { children: ReactNode }) {
  return <JoinedHaloProvider>{children}</JoinedHaloProvider>;
}

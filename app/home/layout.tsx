import type { ReactNode } from 'react';
import { JoinedHaloProvider } from './JoinedHaloProvider';

export const metadata = {
  title: 'Halo | Orbit Hub',
};

export default function HomeSectionLayout({ children }: { children: ReactNode }) {
  return <JoinedHaloProvider>{children}</JoinedHaloProvider>;
}

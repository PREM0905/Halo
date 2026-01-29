import type { Metadata } from "next";
import "./globals.css";
import { clsx } from 'clsx';
import { ThemeProvider } from '@/components/ThemeProvider';
import ThemeWrapper from '@/components/ThemeWrapper';

export const metadata: Metadata = {
  title: "NowCircles",
  description: "Cozy, temporary social circles nearby.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={clsx("antialiased")} style={{ minHeight: '100vh' }}>
        <ThemeProvider>
          <ThemeWrapper>
            {children}
          </ThemeWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}

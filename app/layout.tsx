import type { Metadata } from "next";
import "./globals.css";
import { clsx } from 'clsx';
import { ThemeProvider } from '@/components/ThemeProvider';
import ThemeWrapper from '@/components/ThemeWrapper';
import { AuthProvider } from '@/lib/AuthContext';

export const metadata: Metadata = {
  title: "Halo - Live in the Now",
  description: "Location-based social circles for real connections.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={clsx("antialiased")} style={{ minHeight: '100vh' }}>
        <AuthProvider>
          <ThemeProvider>
            <ThemeWrapper>
              {children}
            </ThemeWrapper>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

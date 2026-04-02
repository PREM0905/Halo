import type { Metadata } from "next";
import "./globals.css";
import { clsx } from 'clsx';
import { ThemeProvider } from '@/components/ThemeProvider';
import ThemeWrapper from '@/components/ThemeWrapper';
<<<<<<< HEAD
import { AuthProvider } from '@/lib/AuthContext';

export const metadata: Metadata = {
  title: "Halo - Live in the Now",
  description: "Location-based social circles for real connections.",
=======

export const metadata: Metadata = {
  title: "NowCircles",
  description: "Cozy, temporary social circles nearby.",
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={clsx("antialiased")} style={{ minHeight: '100vh' }}>
<<<<<<< HEAD
        <AuthProvider>
          <ThemeProvider>
            <ThemeWrapper>
              {children}
            </ThemeWrapper>
          </ThemeProvider>
        </AuthProvider>
=======
        <ThemeProvider>
          <ThemeWrapper>
            {children}
          </ThemeWrapper>
        </ThemeProvider>
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
      </body>
    </html>
  );
}

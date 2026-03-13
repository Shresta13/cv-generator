// app/layout.tsx
import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import Navbar from './components/Navbar';
import { ConvexClientProvider } from './components/ConvesClientProvider';
import { ResumeProvider } from './context/ResumeContext';

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' });

export const metadata: Metadata = {
  title: 'CV Generator',
  description: 'Build your resume',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable}`}>
        <ConvexClientProvider>   {/* ← outermost: Convex client */}
          <ResumeProvider>       {/* ← inner: your resume state */}
            <Navbar />
            {children}
          </ResumeProvider>
        </ConvexClientProvider>
      </body>
    </html>
  );
}
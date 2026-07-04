import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SmoothScroll from '@/components/layout/SmoothScroll';
import MouseFollower from '@/components/effects/MouseFollower';
import GradientBlobs from '@/components/effects/GradientBlobs';
import { SITE_METADATA } from '@/lib/constants';

export const metadata: Metadata = {
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#FDFBF7] text-[#2D2D2D] font-body antialiased relative min-h-screen overflow-x-hidden">
        <SmoothScroll />
        <MouseFollower />
        <GradientBlobs />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
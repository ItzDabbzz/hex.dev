

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "@/components/ui/8bit/styles/retro.css";
import HudTopBar from '@/components/HudTopBar';
import InventoryMenu from '@/components/InventoryMenu';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hexdev.wtf - Portfolio",
  description: "lazy developer",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script src="https://unpkg.com/splitting/dist/splitting.min.js"></script>
      </head>
      <body
        className={`retro ${geistSans.variable} ${geistMono.variable} antialiased min-h-screen text-white retro-hud-bg`}
        suppressHydrationWarning
        style={{
          color: '#fff',
          minHeight: '100vh',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* VHS Scanlines & Noise overlays */}
        <div className="scanlines" />
        <div className="noise" />
        <div className="noise noise-moving" />
        {/* HUD Border/CRT/Scanline/Vignette overlays */}
        <div className="retro-hud-frame pointer-events-none fixed inset-0 z-[2000]" />
        <div className="retro-hud-crt pointer-events-none fixed inset-0 z-[1999]" />
        <HudTopBar />
        <div className="pb-[110px] pt-[70px] min-h-screen flex flex-col items-center justify-center">
          {children}
        </div>
      </body>
    </html>
  );
}

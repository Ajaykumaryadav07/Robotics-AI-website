import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Link from "next/link";
import Image from "next/image";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TRISHIVRA - Next Generation Robotics & AI Solutions",
  description: "Advanced robotics and AI solutions including security robots, companion robots, and entertainment robots. Led by Ajay Kumar.",
  openGraph: {
    title: "TRISHIVRA - Robotics & AI",
    description: "Next Generation Robotics & AI Solutions",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gradient-to-br from-slate-950 via-black to-slate-900 text-white`}
      >
        <Header />

        {/* Main Content */}
        {children}

        {/* Footer */}
        <footer className="bg-black/80 border-t border-yellow-500/30 mt-12 md:mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
              <div>
                <h3 className="text-base md:text-lg font-bold text-yellow-400 mb-3 md:mb-4">TRISHIVRA</h3>
                <p className="text-xs md:text-sm text-gray-400">Next generation robotics and AI solutions.</p>
              </div>
              <div>
                <h4 className="font-bold text-white mb-3 md:mb-4 text-sm md:text-base">Products</h4>
                <ul className="space-y-1 md:space-y-2 text-xs md:text-sm text-gray-400">
                  <li><a href="#" className="hover:text-yellow-400 transition">Security Robots</a></li>
                  <li><a href="#" className="hover:text-yellow-400 transition">Companion Robots</a></li>
                  <li><a href="#" className="hover:text-yellow-400 transition">RoboDog</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-white mb-3 md:mb-4 text-sm md:text-base">Company</h4>
                <ul className="space-y-1 md:space-y-2 text-xs md:text-sm text-gray-400">
                  <li><a href="/about" className="hover:text-yellow-400 transition">About</a></li>
                  <li><a href="#" className="hover:text-yellow-400 transition">Blog</a></li>
                  <li><a href="/contact" className="hover:text-yellow-400 transition">Contact</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-white mb-3 md:mb-4 text-sm md:text-base">Connect</h4>
                <ul className="space-y-1 md:space-y-2 text-xs md:text-sm text-gray-400">
                  <li><a href="#" className="hover:text-yellow-400 transition">Twitter</a></li>
                  <li><a href="#" className="hover:text-yellow-400 transition">LinkedIn</a></li>
                  <li><a href="#" className="hover:text-yellow-400 transition">GitHub</a></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-6 md:mt-8 pt-6 md:pt-8 text-center">
              <p className="text-xs md:text-sm text-gray-500">&copy; 2026 TRISHIVRA. All rights reserved. | Crafted with ⚡ by Ajay Kumar</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

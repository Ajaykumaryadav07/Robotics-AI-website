"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-md border-b border-yellow-500/30 shadow-2xl">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 md:py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 group" aria-label="TRISHIVRA home">
          <div className="w-8 h-8 md:w-9 md:h-9 relative flex-shrink-0">
            <Image src="/logo.png" alt="TRISHIVRA Logo" width={36} height={36} className="group-hover:scale-110 transition-transform duration-300" />
          </div>
          <div>
            <div className="text-base md:text-lg font-black bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent transition">TRISHIVRA</div>
            <div className="text-xs text-gray-400 font-semibold">Robotics & AI</div>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-4">
          <Link href="/" className="inline-block px-3 py-1 text-gray-200 hover:text-yellow-400 transition font-semibold focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 focus:ring-offset-black rounded">Home</Link>
          <Link href="/about" className="inline-block px-3 py-1 text-gray-200 hover:text-yellow-400 transition font-semibold focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 focus:ring-offset-black rounded">About</Link>
          <Link href="/contact" className="inline-block px-3 py-1 text-gray-200 hover:text-yellow-400 transition font-semibold focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 focus:ring-offset-black rounded">Contact</Link>
          <a href="#" className="inline-block bg-yellow-500 hover:bg-yellow-600 text-black px-4 md:px-6 py-2 rounded-full font-bold transition shadow-lg transform focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 focus:ring-offset-black">Get Started</a>
        </div>

        <div className="md:hidden flex items-center">
          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((s) => !s)}
            className="p-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
          >
            <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>

        {open && (
          <div className="absolute top-full left-0 right-0 bg-black/95 border-t border-yellow-500/20 md:hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col gap-3">
              <Link href="/" className="inline-block px-3 py-2 text-gray-200 hover:text-yellow-400 font-semibold" onClick={() => setOpen(false)}>Home</Link>
              <Link href="/about" className="inline-block px-3 py-2 text-gray-200 hover:text-yellow-400 font-semibold" onClick={() => setOpen(false)}>About</Link>
              <Link href="/contact" className="inline-block px-3 py-2 text-gray-200 hover:text-yellow-400 font-semibold" onClick={() => setOpen(false)}>Contact</Link>
              <a href="#" className="bg-yellow-500 hover:bg-yellow-600 text-black px-5 py-2 rounded-full font-bold inline-block text-center" onClick={() => setOpen(false)}>Get Started</a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

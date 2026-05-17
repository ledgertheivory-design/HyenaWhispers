"use client";

import { useState } from "react";
import Link from "next/link"; // Next.js tool for fast, seamless page transitions

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Helper to close menu when a link is clicked
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header className="absolute top-0 right-0 p-6 z-50">
        <button 
          onClick={() => setIsMenuOpen(true)}
          className="space-y-1.5 p-2 focus:outline-none"
        >
          <span className="block w-8 h-0.5 bg-[#b8860b] shadow-[0_0_5px_rgba(184,134,11,0.5)]"></span>
          <span className="block w-8 h-0.5 bg-[#b8860b] shadow-[0_0_5px_rgba(184,134,11,0.5)]"></span>
          <span className="block w-8 h-0.5 bg-[#b8860b] shadow-[0_0_5px_rgba(184,134,11,0.5)]"></span>
        </button>
      </header>

      <div 
        className={`fixed inset-0 bg-black/95 backdrop-blur-lg z-50 flex flex-col items-center justify-center transition-transform duration-500 ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button 
          onClick={closeMenu}
          className="absolute top-6 right-6 text-[#b8860b] text-4xl hover:text-white transition-colors"
        >
          &times;
        </button>

        <nav className="flex flex-col items-center space-y-8 text-xl tracking-[0.2em] uppercase">
          {/* Linked to Home */}
          <Link href="/" onClick={closeMenu} className="text-white hover:text-[#b8860b] transition-colors">Home</Link>
          
          {!isLoggedIn && (
            <>
              {/* Linked to Auth page */}
              <Link href="/auth" onClick={closeMenu} className="text-white hover:text-[#b8860b] transition-colors">Login</Link>
              <Link href="/auth" onClick={closeMenu} className="text-white hover:text-[#b8860b] transition-colors">Register</Link>
            </>
          )}

          {/* Placeholders for future pages */}
          <Link href="#" onClick={closeMenu} className="text-white hover:text-[#b8860b] transition-colors">Live Chat</Link>
          <Link href="#" onClick={closeMenu} className="text-white hover:text-[#b8860b] transition-colors">Help</Link>

          {isLoggedIn && (
            <Link href="#" onClick={closeMenu} className="text-[#b8860b] hover:text-white transition-colors mt-8 border-t border-[#b8860b]/30 pt-8">
              Logout
            </Link>
          )}
        </nav>
      </div>
    </>
  );
}

"use client"; 

import Link from 'next/link';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    // Removed 'flex justify-between items-center' from here to handle it inside a wrapper
    <nav className="fixed top-0 w-full px-6 md:px-12 lg:px-24 py-6 border-b border-black dark:border-white bg-white/80 dark:bg-black/80 backdrop-blur-md z-50">
      
      <div className="flex justify-between items-center">
        <div className="text-xl font-bold tracking-tighter uppercase z-50">
          <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
            Emilia Łukasiuk
          </Link>
        </div>
        
        <div className="flex items-center space-x-6 text-sm font-medium">
          {/* Desktop Links (Hidden on Mobile) */}
          <Link href="/about" className="hover:underline underline-offset-4 decoration-2 hidden md:block">About</Link>
          <Link href="/projects" className="hover:underline underline-offset-4 decoration-2 hidden md:block">Projects</Link>
          
          <div className="flex items-center gap-4 min-w-[40px] justify-end z-50">
            {!mounted ? (
              <div className="w-6 h-6" />
            ) : (
              <button 
                onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
                aria-label="Toggle Theme"
                className="w-6 h-6 rounded-full bg-black dark:bg-white hover:scale-110 active:scale-90 transition-transform duration-300 shadow-md"
              />
            )}
          </div>

          {/* 2. Mobile Menu Toggle Button (Visible only on Mobile) */}
          <button 
            className="md:hidden z-50 p-2 -mr-2 focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Mobile Menu"
          >
            {/* Animated Hamburger Icon */}
            <div className="space-y-1.5 w-6">
              <span className={`block h-0.5 bg-black dark:bg-white transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`block h-0.5 bg-black dark:bg-white transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block h-0.5 bg-black dark:bg-white transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>
      </div>

      {/* 3. Mobile Menu Dropdown Overlay */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-white dark:bg-black border-black dark:border-white transition-all duration-300 ease-in-out overflow-hidden shadow-lg ${
          isMobileMenuOpen ? 'max-h-48 border-b' : 'max-h-0 border-b-0 border-transparent'
        }`}
      >
        <div className="flex flex-col items-center py-6 space-y-6 text-sm font-medium">
          <Link 
            href="/about" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="hover:underline underline-offset-4 decoration-2"
          >
            About
          </Link>
          <Link 
            href="/projects" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="hover:underline underline-offset-4 decoration-2"
          >
            Projects
          </Link>
        </div>
      </div>

    </nav>
  );
}
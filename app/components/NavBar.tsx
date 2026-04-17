"use client"; 

import Link from 'next/link';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <nav className="fixed top-0 w-full px-6 md:px-12 lg:px-24 flex justify-between items-center py-6 border-b border-black dark:border-white bg-white/80 dark:bg-black/80 backdrop-blur-md z-50">
      <div className="text-xl font-bold tracking-tighter uppercase">
        <Link href="/" >
          Emilia Łukasiuk
        </Link>
      </div>
      <div className="flex items-center space-x-6 text-sm font-medium">
        <Link href="/about" className="hover:underline underline-offset-4 decoration-2 hidden md:block">About</Link>
        <Link href="/projects" className="hover:underline underline-offset-4 decoration-2 hidden md:block">Projects</Link>
        <div className="flex items-center gap-4 min-w-[60px] justify-end">
          {!mounted ? (
            <div className="w-14 h-5" /> 
          ) : (
            <div className="flex items-center justify-end min-w-[40px]">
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
          )}
        </div>
      </div>
    </nav>
  );
}
"use client";

import { useEffect, useRef } from 'react';

export default function ScrollWrapper({ children }: { children: React.ReactNode }) {
  const mainRef = useRef<HTMLElement>(null);

  const scrollDown = () => {
    mainRef.current?.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
  };

  const scrollUp = () => {
    mainRef.current?.scrollBy({ top: -window.innerHeight, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        scrollDown();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        scrollUp();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <main 
      ref={mainRef} 
      className="h-screen overflow-y-scroll snap-y snap-mandatory bg-white dark:bg-black text-black dark:text-white selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black transition-colors duration-300"
    >
      {children}
    </main>
  );
}
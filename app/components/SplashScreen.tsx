"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function SplashScreen({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);

  const colorRotation = [
    "var(--color-accent-blue)",
    "var(--color-accent-green)",
    "var(--color-accent-red)",
    "var(--color-accent-blue)",
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); 

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="loader"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-white dark:bg-black"
            initial={{ opacity: 1 }}
            exit={{ 
              opacity: 0,
              transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
            }}
          >
            <div className="relative flex items-center justify-center">
              <motion.div
                className="absolute w-12 h-12 border-2 rounded-full"
                animate={{
                  scale: [1, 2, 1],
                  opacity: [0.1, 0.4, 0.1],
                  borderColor: colorRotation,
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              
              <motion.div
                className="w-4 h-4 dark:w-[18px] dark:h-[18px] rounded-full"
                animate={{
                  scale: [1, 1.2, 1],
                  backgroundColor: colorRotation,
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: isLoading ? 0 : 1, y: isLoading ? 10 : 0 }}
        transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
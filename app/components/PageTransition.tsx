"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import PixelCanvas from "./PixelCanvas";

interface AnimConfig {
  pixels: number;
  duration: number;
  speedMultiplier: number;
}

function getAnimConfig(): AnimConfig | null {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return null;

  const count = Number(sessionStorage.getItem("navCount") || 0);
  sessionStorage.setItem("navCount", String(count + 1));

  if (count === 0) return { pixels: 280, duration: 850, speedMultiplier: 1 };
  if (count < 5)  return { pixels: 140, duration: 450, speedMultiplier: 1.4 };
  return           { pixels: 80,  duration: 280, speedMultiplier: 2 };
}

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [displayChildren, setDisplayChildren] = useState(children);
  const [showOverlay, setShowOverlay] = useState(true);
  const [canvasKey, setCanvasKey] = useState(0);
  const [animConfig, setAnimConfig] = useState<AnimConfig | null>({
    pixels: 280,
    duration: 850,
    speedMultiplier: 1,
  });
  const isFirst = useRef(true);

  useEffect(() => {
    const config = getAnimConfig();
    setAnimConfig(config);

    if (!config) {
      setShowOverlay(false);
      return;
    }

    const t = setTimeout(() => setShowOverlay(false), config.duration);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }

    const config = getAnimConfig();
    setAnimConfig(config);
    setCanvasKey((k) => k + 1);

    if (!config) {
      setDisplayChildren(children);
      return;
    }

    setShowOverlay(true);

    const swap = setTimeout(() => setDisplayChildren(children), config.duration * 0.5);
    const hide = setTimeout(() => setShowOverlay(false), config.duration);

    return () => {
      clearTimeout(swap);
      clearTimeout(hide);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  if (!animConfig) {
    return <>{children}</>;
  }

  return (
    <div className="relative">
      <motion.div
        key={pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: animConfig.duration / 1000 * 0.55,
          ease: "easeOut",
          delay: animConfig.duration / 1000 * 0.5,
        }}
      >
        {displayChildren}
      </motion.div>

      <AnimatePresence>
        {showOverlay && (
          <motion.div
            key={`overlay-${canvasKey}`}
            className="fixed inset-0 z-50 overflow-hidden"
            style={{ backgroundColor: "#000000" }}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: animConfig.duration / 1000 * 0.4, ease: "easeInOut" }}
          >
            <PixelCanvas
              key={canvasKey}
              count={animConfig.pixels}
              speedMultiplier={animConfig.speedMultiplier}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
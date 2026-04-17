"use client";

import { motion } from "framer-motion";

export default function BackgroundShapes() {
  const shapes = [
    { size: "w-64 h-64", top: "10%", left: "15%", duration: 25, colorClass: "border-accent-blue", shadowColor: "var(--color-accent-blue)" },
    { size: "w-96 h-96", top: "60%", left: "70%", duration: 35, colorClass: "border-accent-red", shadowColor: "var(--color-accent-red)" },
    { size: "w-48 h-48", top: "40%", left: "80%", duration: 20, colorClass: "border-accent-green", shadowColor: "var(--color-accent-green)" },
    { size: "w-80 h-80", top: "75%", left: "10%", duration: 30, colorClass: "border-accent-blue", shadowColor: "var(--color-accent-blue)" },
    { size: "w-90 h-90", top: "20%", left: "50%", duration: 90, colorClass: "border-accent-red", shadowColor: "var(--color-accent-red)" },
    { size: "w-90 h-90", top: "80%", left: "30%", duration: 20, colorClass: "border-accent-green", shadowColor: "var(--color-accent-green)" },

  ];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 opacity-30 dark:opacity-20">
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full border-2 ${shape.size} ${shape.colorClass}`}
          style={{ 
            top: shape.top, 
            left: shape.left,
            boxShadow: `0 0 40px ${shape.shadowColor}33` 
          }}
          animate={{
            x: [0, 40, -40, 0],
            y: [0, -60, 60, 0],
            scale: [1, 1.1, 0.9, 1],
            rotate: [0, 90, 180, 360],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full opacity-40 bg-accent-blue" 
                 style={{ backgroundColor: shape.shadowColor }} />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
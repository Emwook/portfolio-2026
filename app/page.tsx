"use client";
import styles from "./Home.module.css";
import { useMemo } from "react";

export default function Home() {
  const cols = 40; 
  const rows = 20; 
  const size = 12;  
  const gap = 20;  
const gridItems = useMemo(() => {
  const animationDuration = 200;

  return [...Array(cols * rows)].map((_, i) => {
    const x = i % cols;
    const y = Math.floor(i / cols);

    const rasterDelay = (y * cols + x) * 0.13;
    const startOffset = rasterDelay - animationDuration;

    const diagonalIndex = x + y;
    const hue = 199 + (diagonalIndex * 2);

    return (
      <div
        key={i}
        className={styles.pixel}
        style={{
          width: `6px`,
          height: `14px`,
          animationDelay: `${startOffset}s`,
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          //@ts-expect-error
          "--row-color": `hsl(${hue}, 40%, 20%)`,
          "--row-glow": `hsl(${hue}, 50%, 80%, 0.3)`,
        }}
      />
    );
  });
}, [cols, rows]);
  return (
    <main className={styles.container}>
      
     <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
        <div className="flex flex-row items-center gap-12 text-white">
          
          <h1 className="text-[16rem] font-black tracking-tighter drop-shadow-2xl leading-none select-none z-100">
            Hi!
          </h1>

          <div className="flex flex-col justify-center bg-white/20 backdrop-blur-m p-10 rounded-sm shadow-2xl min-w-[450px]">
            <h2 className="text-7xl font-black mb-4 tracking-tight text-white">
              I&apos;m Emilia
            </h2>
            
            <div className="space-y-1 mb-8">
              <p className="text-xl font-medium tracking-[0.2em] text-white/60 uppercase">
                My Personal Portfolio
              </p>
              <p className="text-sm tracking-[0.4em] text-white/40 uppercase italic">
                Is in construction...
              </p>
            </div>

            <div className="group pointer-events-auto cursor-pointer border-t border-black/10 pt-6">
              <p className="text-xs font-bold tracking-[0.3em] text-white/40 uppercase mb-2">
                Get in touch
              </p>
              <p className="text-2xl font-black tracking-tight text-white hover:text-purple-100 transition-colors duration-300">
                lukasiuk.emilia@gmail.com
              </p>
            </div>
          </div>
        </div>
      </div>

      <div 
        className={styles.grid} 
        style={{ 
          gridTemplateColumns: `repeat(${cols}, ${size}px)`, 
          gap: `${gap}px` 
        }}
      >
        {gridItems}
      </div>
    </main>
  );
}
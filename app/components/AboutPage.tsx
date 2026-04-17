"use client";

import { motion } from "framer-motion";

export default function AboutPage({ data }: { data: any }) {
  if (!data) return null;

  return (
    <main className="min-h-screen pt-32 pb-24 px-6 md:px-12 lg:px-24 max-w-[1400px] mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 10 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="mb-20 md:mb-28"
      >
        <span className="uppercase tracking-[0.4em] text-[10px] opacity-40 mb-4 block">Gdansk, PL / 23yo</span>
        <h1 className="text-6xl md:text-7xl lg:text-8xl 2xl:text-9xl font-extrabold tracking-tighter lowercase leading-none">
          {data.title || "hi, i'm emilia."}
        </h1>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-16">
        <div className="md:col-span-7 space-y-12">
          <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.2 }}
            className="text-2xl md:text-3xl lg:text-4xl font-medium leading-tight"
          >
            {data.philosophy}
          </motion.p>

          <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl opacity-70 leading-relaxed font-light max-w-xl"
          >
            {data.bio}
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} 
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="md:col-span-5 bg-foreground text-background p-8 md:p-10 flex flex-col justify-between self-start"
        >
          <span className="uppercase tracking-[0.3em] text-[10px] opacity-40 mb-12 block">/ Core Principles</span>
          <ul className="space-y-4">
            {data.principles?.map((p: string) => (
              <li key={p} className="text-lg md:text-xl font-bold uppercase tracking-tighter leading-none border-b border-background/10 pb-3 italic last:border-0">
                {p}
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-12 pt-20 mt-12 border-t border-foreground/10 items-end">
          <div className="md:col-span-2">
            <span className="uppercase tracking-widest text-[10px] opacity-40 mb-6 block">Currently Exploring</span>
            <div className="flex flex-wrap gap-x-10 gap-y-2">
              {data.currentInterests?.map((interest: string) => (
                <span key={interest} className="text-xl font-medium lowercase opacity-80 italic">
                  {interest}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col md:items-end">
            <span className="text-[10px] opacity-50 mb-2 lowercase tracking-widest">{data.ctaText}</span>
            <a href={`mailto:${data.email}`} className="text-xl md:text-2xl font-bold underline underline-offset-4 hover:text-accent-blue transition-colors">
              {data.email}
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
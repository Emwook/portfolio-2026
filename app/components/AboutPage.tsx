"use client";

import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";

interface Social {
  name: string;
  url: string;
  icon: any; 
}

export default function AboutPage({ data }: { data: any }) {
  if (!data) return null;

  const socials: Social[] = [
    { name: "github", url: data.github || "#", icon: faGithub },
    { name: "linkedin", url: data.linkedin || "#", icon: faLinkedin },
  ];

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

          <div className="flex flex-col items-start md:items-end gap-6">
            <div className="flex flex-col md:items-end">
              <span className="text-[10px] opacity-50 mb-2 lowercase tracking-widest">{data.ctaText || "let's build something"}</span>
              <a href={`mailto:${data.email}`} className="text-2xl md:text-3xl font-bold underline underline-offset-4 hover:text-foreground/70 transition-colors">
                {data.email}
              </a>
            </div>

            <div className="flex gap-6 items-center">
              {socials.map((social) => (
                <a 
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity"
                >
                  <FontAwesomeIcon icon={social.icon} className="text-xl" />
                  <span className="hidden md:inline">{social.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>  
      </div>
    </main>
  );
}
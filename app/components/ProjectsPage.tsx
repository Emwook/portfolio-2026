"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faPlay } from "@fortawesome/free-solid-svg-icons";

interface Project {
  _id: string;
  title: string;
  description: string;
  tags: string[];
  accentColor: "blue" | "red" | "green" | "default";
  github?: string;
  link?: string;
}

export default function ProjectsPage({ projects }: { projects: Project[] }) {
  const [activeTag, setActiveTag] = useState("All");
  const [isTagsExpanded, setIsTagsExpanded] = useState(false);

  const allTags = [
    "All", 
    ...new Set((projects ?? []).flatMap((p) => p?.tags ?? []))
  ];
  
  const VISIBLE_TAGS_COUNT = 5; 
  const showToggle = allTags.length > VISIBLE_TAGS_COUNT;

  const displayedTags = isTagsExpanded 
    ? allTags 
    : allTags.slice(0, VISIBLE_TAGS_COUNT);

  const filteredProjects = activeTag === "All" 
    ? (projects ?? []) 
    : (projects ?? []).filter((p) => p?.tags?.includes(activeTag));

  // ... (getColorClasses function remains the same)

  const getColorClasses = (color: string) => {
    switch (color) {
      case "blue": return "border-accent-blue text-accent-blue";
      case "red": return "border-accent-red text-accent-red";
      case "green": return "border-accent-green text-accent-green";
      default: return "border-foreground text-foreground"; 
    }
  };

  return (
    <main className="min-h-screen pt-32 px-6 max-w-7xl mx-auto">
      <div className="flex flex-wrap gap-4 mb-16 items-center">
        {displayedTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`px-4 py-1 border text-sm uppercase tracking-widest transition-all ${
              activeTag === tag 
                ? "bg-foreground text-background border-transparent" 
                : "border-foreground/20 hover:border-foreground"
            }`}
          >
            {tag}
          </button>
        ))}

        {showToggle && (
          <button
            onClick={() => setIsTagsExpanded(!isTagsExpanded)}
            className="px-4 py-1 border border-dashed border-foreground/40 text-foreground/70 text-sm uppercase tracking-widest transition-all hover:border-foreground hover:text-foreground"
          >
            {isTagsExpanded ? "Show Less" : `+${allTags.length - VISIBLE_TAGS_COUNT} More`}
          </button>
        )}
      </div>

      <motion.div layout className="grid grid-cols-1 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project._id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className={`p-5 md:p-8 border-2 relative group transition-colors duration-500 ${getColorClasses(project.accentColor)}`}
            >
              
              <div className="absolute top-5 right-5 md:top-8 md:right-8 flex flex-col gap-4 items-center">
                {project.link && (
                  <a 
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-2xl md:text-3xl opacity-40 hover:opacity-100 transition-opacity duration-300"
                    aria-label="View Live Demo"
                  >
                    <FontAwesomeIcon icon={faPlay} />
                  </a>
                )}

                {project.github && (
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-2xl md:text-3xl opacity-40 hover:opacity-100 transition-opacity duration-300"
                    aria-label="View Source on GitHub"
                  >
                    <FontAwesomeIcon icon={faGithub} />
                  </a>
                )}
              </div>

              <h2 className="text-3xl md:text-5xl font-bold lowercase mb-4 pr-14 md:pr-16">
                {project.title}
              </h2>
              
              <p className="text-lg max-w-2xl mb-8 opacity-80 text-foreground">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 border border-current text-[10px] uppercase">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </main>
  );
}
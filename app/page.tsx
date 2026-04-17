import Link from 'next/link';
import Navbar from './components/NavBar';
import ScrollWrapper from './components/ScrollWrapper';
import { client } from '@/sanity/lib/client';
import { groq } from 'next-sanity';

interface Project {
  _id: string;
  title: string;
  description: string;
  tags: string[];
  link: string;
}

interface FocusArea {
  _id: string;
  title: string;
  description: string;
  pinnedProjects: { _id: string; title: string; link: string }[] | null; 
}

interface HeroData {
  heading: string;
  subheading: string;
  ctaButtons: { label: string; link: string; style: string }[];
}

export default async function Home() {
  const [projects, focusAreas, heroFromSanity] = await Promise.all([
    client.fetch<Project[]>(groq`*[_type == "project"] | order(_createdAt desc)`),
    client.fetch<FocusArea[]>(groq`*[_type == "focusArea"] | order(_createdAt asc) {
      _id, title, description, pinnedProjects[]->{ _id, title, link }
    }`),
    client.fetch<HeroData>(groq`*[_type == "hero"][0]`) 
  ]);

  const defaultHero: HeroData = {
    heading: "Bridging the gap between \nphysics, web dev, and AI.",
    subheading: "Computer Science student building intelligent systems.",
    ctaButtons: [
      { label: "View Projects", link: "#work", style: "Primary (Black)" },
      { label: "GitHub", link: "https://github.com", style: "Secondary (White)" }
    ]
  };

  const hero = heroFromSanity || defaultHero;

  return (
    <ScrollWrapper>
      <Navbar />

      <section id="hero" className="snap-start h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 pt-20">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6 whitespace-pre-line">
            {hero.heading}
          </h1>
          <p className="text-lg md:text-xl font-medium max-w-2xl mb-10 text-gray-800 dark:text-gray-300">
            {hero.subheading}
          </p>
          
          <div className="flex flex-wrap gap-4">
            {hero.ctaButtons?.map((btn, i) => (
              btn.link && btn.label && (
                <Link 
                  key={i}
                  href={btn.link} 
                  target={btn.link.startsWith('http') ? "_blank" : "_self"}
                  className={`border-2 border-black dark:border-white px-8 py-3 font-semibold transition-colors duration-300 ${
                    btn.style === 'Primary (Black)' 
                      ? 'bg-black dark:bg-white text-white dark:text-black hover:bg-white hover:text-black dark:hover:bg-black dark:hover:text-white' 
                      : 'bg-white dark:bg-black text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black'
                  }`}
                >
                  {btn.label}
                </Link>
              )
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="snap-start min-h-screen flex flex-col justify-center py-24 px-6 md:px-12 lg:px-24 border-t border-black dark:border-white">
        <h2 className="text-3xl font-bold uppercase tracking-tight mb-12">Core Focus</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {focusAreas.length > 0 ? (
            focusAreas.map((area, index) => (
              <div key={area._id} className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-bold">0{index + 1} / {area.title}</h3>
                  <p className="text-sm font-medium leading-relaxed text-gray-800 dark:text-gray-300">{area.description}</p>
                </div>
                
                {area.pinnedProjects && area.pinnedProjects.length > 0 && (
                  <div className="pt-4 border-t border-black/20 dark:border-white/20">
                    <h4 className="text-xs font-bold uppercase tracking-widest mb-4 opacity-50">Featured Work</h4>
                    <ul className="space-y-3">
                      {area.pinnedProjects.map((proj) => (
                        <li key={proj._id}>
                          <Link 
                            href={proj.link || "#"} 
                            target="_blank"
                            className="text-sm font-bold hover:underline decoration-2 underline-offset-4 flex items-center gap-1 group"
                          >
                            {proj.title} <span className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all">↗</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))
          ) : (
            <p className="text-sm font-medium opacity-50 italic">Focus areas will appear here once added to Sanity.</p>
          )}
        </div>
      </section>

      {/* Selected Works (Projects) */}
      <section id="work" className="snap-start min-h-screen flex flex-col justify-center py-24 px-6 md:px-12 lg:px-24 border-t border-black dark:border-white">
        <h2 className="text-3xl font-bold uppercase tracking-tight mb-12">Selected Works</h2>
        <div className="space-y-8">
          {projects.length > 0 ? (
            projects.map((project) => (
              <article 
                key={project._id} 
                className="group border-2 border-black dark:border-white p-8 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors duration-300 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 cursor-pointer"
              >
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="text-sm font-medium mb-4 text-gray-800 dark:text-gray-300 group-hover:text-gray-300 dark:group-hover:text-gray-800">
                    {project.description}
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    {project.tags?.map((tag) => (
                      <span key={tag} className="text-xs uppercase tracking-wider border border-current px-2 py-1">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                {project.link && (
                  <Link 
                    href={project.link} 
                    target="_blank" 
                    className="font-bold underline underline-offset-4 decoration-2 whitespace-nowrap"
                  >
                    View Project ↗
                  </Link>
                )}
              </article>
            ))
          ) : (
            <p className="text-sm font-medium opacity-50 italic">Project list is currently empty.</p>
          )}
        </div>
      </section>

      <footer className="snap-end py-12 px-6 md:px-12 lg:px-24 border-t border-black dark:border-white flex flex-col md:flex-row justify-between items-center text-sm font-medium">
        <p>© {new Date().getFullYear()} Emilia Łukasiuk. All rights reserved.</p>
        <div className="space-x-6 mt-4 md:mt-0">
          <Link href="#" className="hover:underline underline-offset-4 decoration-2">LinkedIn</Link>
          <Link href="#" className="hover:underline underline-offset-4 decoration-2">GitHub</Link>
        </div>
      </footer>

    </ScrollWrapper>
  );
}
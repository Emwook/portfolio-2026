import Link from 'next/link';

interface Project {
  _id: string;
  title: string;
  description: string;
  tags: string[];
  link: string;
}

export default function Work({ projects }: { projects: Project[] }) {
  return (
    <section id="work" className="snap-start min-h-screen flex flex-col justify-center py-24 px-6 md:px-12 lg:px-24 ">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-tight mb-16">
        Selected Works
      </h2>
      
      <div className="space-y-8">
        {projects.length > 0 ? (
          projects.map((project) => (
            <article 
              key={project._id} 
              className="group border-2 border-black dark:border-white p-8 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors duration-300 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 cursor-pointer"
            >
              <div className="flex-1">
                <h3 className="text-2xl md:text-3xl lg:text-4xl 2xl:text-5xl font-bold mb-3">
                  {project.title}
                </h3>
                <p className="text-sm md:text-base lg:text-xl font-medium mb-6 text-gray-800 dark:text-gray-300 group-hover:text-gray-300 dark:group-hover:text-gray-800">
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

      <div className="mt-12 flex justify-start">
        <Link 
          href="/projects" 
          className="border-2 border-black dark:border-white px-6 py-2 text-sm uppercase tracking-[0.2em] font-bold hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300"
        >
          see all projects
        </Link>
      </div>
    </section>
  );
}
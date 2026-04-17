import Link from 'next/link';

interface FocusArea {
  _id: string;
  title: string;
  description: string;
  pinnedProjects: { _id: string; title: string; link: string }[] | null; 
}

export default function CurrentFocus({ focusAreas }: { focusAreas: FocusArea[] }) {
  return (
    <section id="about" className="snap-start min-h-screen flex flex-col justify-center py-24 px-6 md:px-12 lg:px-24">
    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-tight mb-16">
        Core Focus
    </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {focusAreas.length > 0 ? (
          focusAreas.map((area, index) => (
            <div key={area._id} className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-xl md:text-2xl lg:text-3xl font-bold mb-4">
                0{index + 1} / {area.title}
                </h3>                
                <p className="text-sm md:text-base lg:text-lg font-medium leading-relaxed text-gray-800 dark:text-gray-300">
                {area.description}
                </p>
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
  );
}
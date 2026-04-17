import Link from 'next/link';

interface HeroProps {
  heading: string;
  subheading: string;
  ctaButtons: { label: string; link: string; style: string }[];
}

export default function Hero({ heading, subheading, ctaButtons }: HeroProps) {
  return (
    <section id="hero" className="snap-start h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 pt-20">
      <div className="max-w-12xl">
        <h1 style={{ fontSize: 'var(--text-hero-fluid)' }} className="font-extrabold ...">
            {heading}
        </h1>
        <p className="text-lg md:text-2xl lg:text-3xl 2xl:text-4xl font-medium max-w-3xl mb-12 text-gray-800 dark:text-gray-300">
            {subheading}
        </p>
        <div className="flex flex-wrap gap-4">
          {ctaButtons?.map((btn, i) => (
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
  );
}
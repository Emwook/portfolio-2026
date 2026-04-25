import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="snap-end py-12 px-6 md:px-12 lg:px-24 border-t border-black dark:border-white flex flex-col md:flex-row justify-between items-center text-sm font-medium bg-white/80 dark:bg-black/80 backdrop-blur-md z-50">
      <p>© {new Date().getFullYear()} Emilia Łukasiuk. All rights reserved.</p>
      <div className="space-x-6 mt-4 md:mt-0">
        <Link href="https://www.linkedin.com/in/emilia-lukasiuk/" className="hover:underline underline-offset-4 decoration-2">LinkedIn</Link>
        <Link href="https://github.com/Emwook/" className="hover:underline underline-offset-4 decoration-2">GitHub</Link>
      </div>
    </footer>
  );
}
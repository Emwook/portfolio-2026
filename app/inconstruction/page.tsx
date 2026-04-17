"use client";
// import HomeRedirect from "../components/HomeRedirect";
import styles from "./Inconstruction.module.css";

export default function Inconstruction() {
  return (
    <main className={styles.container}>
     <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
        <div className="flex md:flex-row items-center gap-12 text-white flex-col">
          
          <h1 className="text-[16rem] font-black tracking-tighter drop-shadow-2xl leading-none select-none z-100">
            Hi!
          </h1>

          <div className="flex flex-col justify-center bg-white/10 md:bg-white/20 backdrop-blur-m p-10 rounded-sm shadow-2xl min-w-[450px] text-center md:text-left">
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
              {/* <div className="mx-auto">
              <HomeRedirect/>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
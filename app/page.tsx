"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const router = useRouter();
  
      useEffect(() => {
          const timeout = setTimeout(() => {
              router.push("/inconstruction");
          }, 50);
  
          return () => clearTimeout(timeout);
      }, [router]);
  return (
    <main>
      <h1>oh hi</h1>
    </main>
  );
}
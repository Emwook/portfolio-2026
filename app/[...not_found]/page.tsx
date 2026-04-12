'use client';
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
        <div className="flex min-h-screen items-center justify-center font-sans bg-black">
            <main className="flex flex-col items-center justify-center w-full py-12 px-4">
                <div className="flex flex-col items-center justify-center">
                    <div className="mb-6">
                        <div className="w-12 h-12 border-4 border-gray-300 border-t-purple-700 rounded-full animate-spin"></div>
                    </div>
                    <h1 className="text-white text-2xl font-bold mb-2">This page is under construction</h1>
                    <p className="text-gray-300">Redirecting...</p>
                </div>
            </main>
        </div>
    );
}

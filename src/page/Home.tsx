"use client";

import Hero from "@/components/Hero";
import About from "@/components/About";
import Values from "@/components/Values";
import Products from "@/components/Products";

export default function Home() {
    return (
        <main className="min-h-screen">
            <Hero />
            <div className="space-y-0">
                <About />
                <Values />
                <Products />
            </div>
        </main>
    );
}

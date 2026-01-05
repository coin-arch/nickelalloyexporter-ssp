"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
    {
        id: 1,
        image: "/img/hero-products.png",
        title: "Provides Your Best Quality Manufacturing Products",
    },
    {
        id: 2,
        image: "/img/hero-modern-growth.png",
        title: "The Fastest Growing Metal Company in the World",
    },
    {
        id: 3,
        image: "/img/hero-quality.png",
        title: "Manufacturing Relationships Distributing Quality",
    },
];

export default function Hero() {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative w-full h-[100vh] md:h-[100vh] lg:h-[100vh] overflow-hidden bg-slate-900">
            <AnimatePresence>
                <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="absolute inset-0 w-full h-full"
                >
                    {/* Dark overlay for better text visibility */}
                    <div className="absolute inset-0 bg-black/50 z-10" />

                    <Image
                        src={slides[currentSlide].image}
                        alt="Hero Background"
                        fill
                        className="object-cover"
                        priority
                    />
                </motion.div>
            </AnimatePresence>

            <div className="relative z-20 h-full container mx-auto px-4 flex items-center justify-center text-center">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentSlide}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        variants={{
                            hidden: { opacity: 0, y: 10 },
                            visible: {
                                opacity: 1,
                                y: 0,
                                transition: {
                                    staggerChildren: 0.08,
                                    delayChildren: 0.1,
                                    duration: 0.5
                                }
                            }
                        }}
                        className="flex flex-wrap justify-center content-center max-w-6xl gap-x-2 md:gap-x-4 -gap-y-2 md:-gap-y-4 py-4 min-h-[300px] items-center"
                    >
                        {slides[currentSlide].title.split(" ").map((word, index) => (
                            <motion.span
                                key={index}
                                variants={{
                                    hidden: { opacity: 0, y: 20, filter: "blur(10px)" },
                                    visible: {
                                        opacity: 1, y: 0, filter: "blur(0px)",
                                        transition: { type: "spring", damping: 15, stiffness: 100 }
                                    }
                                }}
                                className="inline-block text-3xl md:text-5xl lg:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-white drop-shadow-sm leading-[1.1] py-2 -my-2"
                            >
                                {word}
                            </motion.span>
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Slide Indicators */}
            <div className="absolute bottom-20 md:bottom-32 left-0 right-0 z-30 flex justify-center space-x-3">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? "bg-blue-500 w-8" : "bg-white/50 hover:bg-white"
                            }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>

            {/* Bottom Wave Border - Liquid Metal Effect */}
            <div className="absolute bottom-0 left-0 w-full z-20 overflow-hidden leading-[0]">
                <svg
                    className="relative block w-full h-[60px] md:h-[120px]"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 24 150 28"
                    preserveAspectRatio="none"
                >
                    <defs>
                        <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="rgba(255,255,255,0.8)" />
                            <stop offset="50%" stopColor="rgba(255,255,255,0.95)" />
                            <stop offset="100%" stopColor="rgba(255,255,255,0.8)" />
                        </linearGradient>
                        <path
                            id="gentle-wave"
                            d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
                        />
                    </defs>
                    <g className="parallax">
                        <motion.use
                            href="#gentle-wave"
                            x="48"
                            y="0"
                            fill="#fff"
                            animate={{ x: [-90, 85] }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        />
                    </g>
                </svg>
            </div>
        </section>
    );
}

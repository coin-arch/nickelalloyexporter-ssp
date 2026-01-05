"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { useRef } from "react";

export default function About() {
    // 3D Tilt Logic
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <section className="relative py-16 lg:py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

                    {/* Left Side: Text Content */}
                    <div className="w-full lg:w-1/2 space-y-10">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            {/* Animated Badge */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="inline-flex items-center space-x-2 bg-blue-50 px-3 py-1 rounded-full text-blue-600 font-bold tracking-widest text-xs uppercase mb-6"
                            >
                                <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                                <span>About Metal Ministry</span>
                            </motion.div>

                            {/* Header with FULL Gradient and Mask Reveal */}
                            <div className="overflow-hidden mb-6">
                                <motion.h2
                                    initial={{ y: "100%" }}
                                    whileInView={{ y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
                                    className="text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-300 leading-[1.1] tracking-tight pb-2 drop-shadow-md"
                                >
                                    Precision Engineering <span className="hidden sm:inline"><br /></span>
                                    Global Standards.
                                </motion.h2>
                            </div>

                            {/* Paragraphs with Staggered Mask Reveal */}
                            <div className="space-y-4 mb-6">
                                <div className="overflow-hidden">
                                    <motion.p
                                        initial={{ y: "100%", opacity: 0 }}
                                        whileInView={{ y: 0, opacity: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.8, delay: 0.2, ease: [0.33, 1, 0.68, 1] }}
                                        className="text-lg text-slate-600 leading-relaxed font-medium text-justify"
                                    >
                                        Metal Ministry Inc. stands at the intersection of traditional metallurgy and futuristic engineering. As a premier maker and exporter, we provide critical solutions in Nickel Alloy, Stainless Steel, and Exotic Metals.
                                    </motion.p>
                                </div>
                                <div className="overflow-hidden">
                                    <motion.p
                                        initial={{ y: "100%", opacity: 0 }}
                                        whileInView={{ y: 0, opacity: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.8, delay: 0.3, ease: [0.33, 1, 0.68, 1] }}
                                        className="text-lg text-slate-600 leading-relaxed font-medium text-justify"
                                    >
                                        Our reputation is built on two decades of unwavering commitment to technical precision. Managed by industry experts, we bridge the gap between complex industrial requirements and material perfection.
                                    </motion.p>
                                </div>
                                <div className="overflow-hidden">
                                    <motion.p
                                        initial={{ y: "100%", opacity: 0 }}
                                        whileInView={{ y: 0, opacity: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.8, delay: 0.4, ease: [0.33, 1, 0.68, 1] }}
                                        className="text-lg text-slate-600 leading-relaxed font-medium text-justify"
                                    >
                                        From aerospace to petrochemicals, our products power the engines of global progress, serving as a benchmark for quality and reliability across 30+ countries.
                                    </motion.p>
                                </div>
                            </div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5, duration: 0.5 }}
                                className="flex flex-wrap items-center gap-8 lg:gap-12 pt-6 border-t border-slate-100"
                            >
                                <div>
                                    <h4 className="text-4xl font-extrabold text-slate-900">25+</h4>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Years Experience</p>
                                </div>
                                <div>
                                    <h4 className="text-4xl font-extrabold text-slate-900">10k+</h4>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Metric Tons</p>
                                </div>

                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Link
                                        href="/about"
                                        className="inline-flex items-center px-8 py-4 bg-slate-900 text-white font-bold rounded-full shadow-lg hover:bg-blue-600 transition-all duration-300 group"
                                    >
                                        Read Our Story
                                        <ArrowRight className="w-5 h-5 ml-3 transition-transform group-hover:translate-x-1" />
                                    </Link>
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    </div>

                    {/* Right Side: Image with 3D Tilt & Shutter Reveal */}
                    <div className="w-full lg:w-1/2 perspective-1000">
                        <motion.div
                            ref={ref}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            style={{
                                rotateX,
                                rotateY
                                // Removed preserve-3d to fix overflow clipping on rounded corners
                            }}
                            onMouseMove={handleMouseMove}
                            onMouseLeave={handleMouseLeave}
                            className="relative w-full aspect-[3/2] rounded-[1.5rem] sm:rounded-[2.5rem] overflow-hidden shadow-2xl cursor-pointer group"
                        >
                            {/* Shutter Reveal Block */}
                            <motion.div
                                initial={{ x: "0%" }}
                                whileInView={{ x: "100%" }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, ease: "easeInOut", delay: 0.2 }}
                                className="absolute inset-0 bg-white z-20"
                            />

                            <Image
                                src="/img/hero-modern-growth.png"
                                alt="Modern Industrial Manufacturing"
                                fill
                                className="object-cover"
                            />

                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent pointer-events-none" />

                            {/* Rotating Badge - Bottom Left */}
                            <div className="absolute bottom-6 left-6 z-30 pointer-events-none">
                                <div className="relative w-28 h-28 hidden md:flex items-center justify-center">
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                        className="absolute inset-0 w-full h-full"
                                    >
                                        <svg viewBox="0 0 100 100" className="w-full h-full">
                                            <path
                                                id="circlePath2"
                                                d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                                                fill="transparent"
                                            />
                                            <text className="text-[11px] font-bold uppercase tracking-widest text-white fill-current">
                                                <textPath href="#circlePath2" startOffset="0%">
                                                    Quality • Certified • Since 1999 •
                                                </textPath>
                                            </text>
                                        </svg>
                                    </motion.div>
                                    <div className="absolute bg-white/10 backdrop-blur-md rounded-full w-10 h-10 flex items-center justify-center text-white border border-white/30">
                                        <Star className="w-5 h-5 fill-current" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
}

"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, CheckCircle2, Factory, ShieldCheck, Globe, ArrowRight } from "lucide-react";
import Values from "@/components/Values";

export default function AboutPage() {
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" }
        }
    };

    const imageVariants: Variants = {
        hidden: { opacity: 0, scale: 0.95, x: 20 },
        visible: {
            opacity: 1,
            scale: 1,
            x: 0,
            transition: { duration: 1.2, ease: "easeOut" }
        }
    };

    const industries = [
        { name: "Petrochemical", icon: Factory },
        { name: "Aerospace", icon: ShieldCheck },
        { name: "Power Generation", icon: Globe },
        { name: "Pharmaceutical", icon: ShieldCheck }
    ];

    return (
        <main className="min-h-screen bg-white overflow-x-hidden">
            {/* Premium Banner with Wave */}
            <section className="relative h-[55vh] min-h-[500px] flex items-center justify-center bg-slate-900 overflow-hidden">
                <motion.div
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    className="absolute inset-0 z-0"
                >
                    <Image
                        src="/img/slide-bg-1.jpg"
                        alt="Metal Ministry Banner"
                        fill
                        className="object-cover opacity-30 grayscale"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-blue-900/40 to-slate-900/90 mix-blend-multiply" />
                </motion.div>

                <div className="container mx-auto px-4 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="text-center"
                    >
                        <motion.h1
                            initial={{ opacity: 0, letterSpacing: "0.2em" }}
                            animate={{ opacity: 1, letterSpacing: "0.1em" }}
                            transition={{ duration: 1.2, delay: 0.6 }}
                            className="text-5xl md:text-7xl font-black text-white mb-6 uppercase tracking-tight"
                        >
                            ABOUT US
                        </motion.h1>
                        <nav className="flex items-center justify-center space-x-3 text-blue-400 font-bold uppercase text-[10px] tracking-widest">
                            <Link href="/" className="hover:text-white transition-colors">HOME</Link>
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500/50" />
                            <span className="text-white">ABOUT US</span>
                        </nav>
                    </motion.div>
                </div>

                {/* Bottom Wave Divider - Transition into Content Section */}
                <div className="absolute bottom-0 left-0 w-full z-20 overflow-hidden leading-[0]">
                    <svg
                        className="relative block w-full h-[60px] md:h-[120px]"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 24 150 28"
                        preserveAspectRatio="none"
                    >
                        <defs>
                            <path
                                id="about-page-wave"
                                d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
                            />
                        </defs>
                        <g className="parallax">
                            <motion.use
                                href="#about-page-wave"
                                x="48"
                                y="0"
                                fill="#ffffff"
                                animate={{ x: [-90, 85] }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            />
                        </g>
                    </svg>
                </div>
            </section>

            {/* Intro Section: Text and Image */}
            <section className="py-24 lg:py-32">
                <div className="container mx-auto px-4 md:px-6">
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24"
                    >
                        {/* Left: Text Content */}
                        <div className="w-full lg:w-3/5 space-y-8">
                            <motion.div variants={itemVariants}>
                                <div className="inline-flex items-center space-x-2 bg-blue-50 px-4 py-1 rounded-full text-blue-600 font-black tracking-widest text-[10px] uppercase mb-4">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                                    <span>Since 1998</span>
                                </div>
                                <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-[1.1] tracking-tight">
                                    Pioneering the Future of <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Industrial Alloys</span>
                                </h2>
                            </motion.div>

                            <motion.div variants={itemVariants} className="w-20 h-1.5 bg-blue-600 rounded-full" />

                            <motion.div variants={itemVariants} className="space-y-6 text-slate-600 text-lg leading-relaxed font-medium">
                                <p>
                                    <span className="text-slate-900 font-bold">Metal Ministry Inc.</span> stands at the intersection of traditional metallurgy and futuristic engineering. As a premier maker and exporter, we provide critical solutions in <span className="text-blue-600">Nickel Alloy</span>, <span className="text-blue-600">Stainless Steel</span>, and <span className="text-blue-600">Exotic Metals</span>.
                                </p>
                                <p>
                                    Our reputation is built on two decades of unwavering commitment to technical precision. Managed by industry experts, we bridge the gap between complex industrial requirements and material perfection.
                                </p>
                                <p>
                                    From aerospace to petrochemicals, our products power the engines of global progress, serving as a benchmark for quality and reliability across 30+ countries.
                                </p>
                            </motion.div>
                        </div>

                        {/* Right: Modern Image Frame */}
                        <motion.div
                            variants={imageVariants}
                            className="w-full lg:w-2/5"
                        >
                            <div className="relative group rounded-[2.5rem] overflow-hidden shadow-[0_32px_64px_-12px_rgba(0,0,0,0.14)] border-4 border-white transition-transform duration-700 hover:scale-[1.02]">
                                <Image
                                    src="/img/about1.jpg"
                                    alt="Metal Ministry Facility"
                                    width={700}
                                    height={500}
                                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Values Component (Clean and Professional) */}
            <Values />

            {/* Product Specialization Section with Top Wave */}
            <section className="relative pt-[140px] pb-24 lg:pb-32 bg-white overflow-hidden">
                {/* Top Wave Divider - Transition from Dark Values Section */}
                <div className="absolute top-0 left-0 w-full z-20 overflow-hidden leading-[0] transform rotate-180">
                    <svg
                        className="relative block w-full h-[60px] md:h-[120px]"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 24 150 28"
                        preserveAspectRatio="none"
                    >
                        <defs>
                            <path
                                id="spec-top-wave"
                                d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
                            />
                        </defs>
                        <g className="parallax">
                            <motion.use
                                href="#spec-top-wave"
                                x="48"
                                y="0"
                                fill="#0f172a"
                                animate={{ x: [-90, 85] }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            />
                        </g>
                    </svg>
                </div>
                <div className="container mx-auto px-4 md:px-6">
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        className="flex flex-col lg:flex-row-reverse items-center gap-16 lg:gap-24"
                    >
                        <div className="w-full lg:w-1/2 space-y-8">
                            <motion.h3 variants={itemVariants} className="text-4xl font-extra-bold text-slate-900 tracking-tight">Technical Specialization</motion.h3>
                            <motion.p variants={itemVariants} className="text-lg text-slate-600 leading-relaxed font-medium">
                                We meticulously source and supply high-performance alloys across a vast spectrum of industrial forms, ensuring compliance with global directives.
                            </motion.p>
                            <motion.ul variants={containerVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4">
                                {[
                                    "Nickel 200 & 201",
                                    "Inconel 600/625/718",
                                    "Hastelloy C276/C22",
                                    "Titanium Grades 1-23",
                                    "Monel 400 & K500",
                                    "Incoloy 800/800H/800HT"
                                ].map((item) => (
                                    <motion.li
                                        key={item}
                                        variants={itemVariants}
                                        className="flex items-center space-x-3 text-slate-700 font-bold group px-4 py-3 rounded-xl bg-slate-50 border border-transparent hover:border-blue-200 hover:bg-white transition-all shadow-sm"
                                    >
                                        <CheckCircle2 className="w-5 h-5 text-blue-500 group-hover:scale-110 transition-transform" />
                                        <span className="text-sm uppercase tracking-wide">{item}</span>
                                    </motion.li>
                                ))}
                            </motion.ul>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, x: -50, scale: 1.1 }}
                            whileInView={{ opacity: 1, x: 0, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="w-full lg:w-1/2"
                        >
                            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl group">
                                <Image
                                    src="/img/about2.jpg"
                                    alt="Our Products"
                                    width={800}
                                    height={500}
                                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-blue-600/10 mix-blend-overlay" />
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Industry Applications Section with Top Wave */}
            <section className="relative pt-[140px] py-24 bg-slate-50 overflow-hidden">
                {/* Top Wave Divider - Transition from White Section */}
                <div className="absolute top-0 left-0 w-full z-20 overflow-hidden leading-[0] transform rotate-180">
                    <svg
                        className="relative block w-full h-[60px] md:h-[120px]"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 24 150 28"
                        preserveAspectRatio="none"
                    >
                        <defs>
                            <path
                                id="industry-top-wave"
                                d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
                            />
                        </defs>
                        <g className="parallax">
                            <motion.use
                                href="#industry-top-wave"
                                x="48"
                                y="0"
                                fill="#ffffff"
                                animate={{ x: [-90, 85] }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            />
                        </g>
                    </svg>
                </div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-1 bg-gradient-to-r from-transparent via-blue-100 to-transparent" />
                <div className="container mx-auto px-4 md:px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center max-w-3xl mx-auto mb-20"
                    >
                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 uppercase tracking-tight">Industries We Serve</h2>
                        <div className="h-1.5 w-24 bg-blue-600 mx-auto rounded-full mb-8" />
                        <p className="text-lg text-slate-600 font-medium">
                            Our material solutions are engineered to withstand the most hostile environments across diverse technical sectors.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
                    >
                        {industries.map((item, i) => (
                            <motion.div
                                key={item.name}
                                variants={itemVariants}
                                whileHover={{ y: -10 }}
                                className="p-10 rounded-3xl bg-white border border-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all text-center group relative overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="relative z-10">
                                    <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all transform group-hover:rotate-6">
                                        <item.icon className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" strokeWidth={1.5} />
                                    </div>
                                    <h4 className="font-black text-slate-900 uppercase tracking-widest text-xs">{item.name}</h4>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Quality Statement (Final Simple CTA) with Top Wave */}
            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="relative pt-[140px] pb-24 bg-slate-900 overflow-hidden"
            >
                {/* Top Wave Divider - Transition from Light Gray Section */}
                <div className="absolute top-0 left-0 w-full z-20 overflow-hidden leading-[0] transform rotate-180">
                    <svg
                        className="relative block w-full h-[60px] md:h-[120px]"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 24 150 28"
                        preserveAspectRatio="none"
                    >
                        <defs>
                            <path
                                id="cta-top-wave"
                                d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
                            />
                        </defs>
                        <g className="parallax">
                            <motion.use
                                href="#cta-top-wave"
                                x="48"
                                y="0"
                                fill="#f8fafc"
                                animate={{ x: [-90, 85] }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            />
                        </g>
                    </svg>
                </div>
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <Image src="/img/slide-bg-2.jpg" alt="Bg" fill className="object-cover" />
                </div>
                <div className="container mx-auto px-4 text-center text-white relative z-10">
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        <h2 className="text-3xl md:text-5xl font-black mb-8 uppercase tracking-tight">ISO 10474 / EN 10204 3.1 <br className="hidden md:block" /> Certified Excellence</h2>
                        <div className="h-px w-48 bg-blue-500/30 mx-auto mb-10" />
                        <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
                            Every component we produce is a promise of quality, traceability, and environmental accountability.
                        </p>
                        <Link
                            href="/contact-us"
                            className="inline-flex items-center px-12 py-5 bg-blue-600 text-white font-black rounded-full hover:bg-white hover:text-slate-900 transition-all shadow-2xl shadow-blue-500/20 group"
                        >
                            SECURE CONSULTATION
                            <ArrowRight className="w-5 h-5 ml-4 group-hover:translate-x-2 transition-transform" />
                        </Link>
                    </motion.div>
                </div>
            </motion.section>
        </main>
    );
}

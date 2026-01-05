'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
    ShieldCheck,
    Target,
    Users,
    Zap,
    Search,
    ClipboardCheck,
    Droplets,
    CheckCircle2,
    Star
} from 'lucide-react';

const Microscope = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 18h8" /><path d="M3 22h18" /><path d="M14 22a7 7 0 1 0 0-14h-1" /><path d="M9 14h2" /><path d="M9 12a2 2 0 1 1-2-2V6h6v4.14" /><path d="M12 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
    </svg>
);

const standards = [
    {
        icon: Zap,
        title: "Industry Excellence",
        desc: "We endeavor to be the absolute best in our industry, setting benchmarks for quality."
    },
    {
        icon: Users,
        title: "Client-Centric",
        desc: "We think about our clients first, ensuring every product meets their exact needs."
    },
    {
        icon: Target,
        title: "Honor Duties",
        desc: "We do our closest to perfect to respect our duties and delivery timelines."
    },
    {
        icon: ShieldCheck,
        title: "Integrity",
        desc: "We endeavor to dependably act with respectability, fairness, and transparency."
    },
];

const qualityChecks = [
    {
        title: "Chemical Analysis",
        icon: Droplets,
        desc: "Rigorous chemical testing to ensure precise alloy composition and grade integrity."
    },
    {
        title: "Full Traceability",
        icon: Search,
        desc: "Complete identification marking including Brand, Size, Grade, and Specification."
    },
    {
        title: "Visual Inspection",
        icon: ClipboardCheck,
        desc: "Post-passivation visual checks for every single tube and pipe length."
    },
    {
        title: "Supplementary Testing",
        icon: Microscope,
        desc: "Radiography, Ultrasonic, Eddy Current, and Hot Tensile testing available."
    },
];

export default function QualityPage() {
    return (
        <main className="min-h-screen bg-white">
            {/* Premium Banner with Wave */}
            <section className="relative h-[55vh] min-h-[500px] flex items-center justify-center bg-slate-900 overflow-hidden">
                <motion.div
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    className="absolute inset-0 z-0"
                >
                    <Image
                        src="/img/slide-bg-2.jpg"
                        alt="Quality Assurance Banner"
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
                            QUALITY POLICY
                        </motion.h1>
                        <nav className="flex items-center justify-center space-x-3 text-blue-400 font-bold uppercase text-[10px] tracking-widest">
                            <Link href="/" className="hover:text-white transition-colors">HOME</Link>
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500/50" />
                            <span className="text-white">QUALITY POLICY</span>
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
                                id="quality-page-wave"
                                d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
                            />
                        </defs>
                        <g className="parallax">
                            <motion.use
                                href="#quality-page-wave"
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

            {/* Quality Philosophy */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-4xl font-extrabold text-slate-900 mb-8 leading-tight">
                                Our Dedication to <br />
                                <span className="text-cyan-600 underline decoration-cyan-500/30 underline-offset-8">Uncompromising Quality</span>
                            </h2>
                            <p className="text-slate-600 text-lg leading-relaxed mb-6">
                                Quality Assurance at Metal Ministry Inc. is a procedure created as a method for guaranteeing our clients that every one of their necessities and requirements are met. It is likewise a demeanor of brain, a philosophy of client service that penetrates the whole association.
                            </p>
                            <p className="text-slate-600 text-lg leading-relaxed">
                                Our commitment guarantees to furnish our customers with uncompromising quality and administration. This is accomplished through a team approach where every one of the individuals know about the organization goals and work inside their own particular discipline to make a compelling commitment.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative group"
                        >
                            <div className="absolute -inset-4 bg-cyan-100 rounded-[2.5rem] blur-2xl opacity-30 group-hover:opacity-50 transition duration-700"></div>
                            <div className="relative bg-slate-900 rounded-[2.5rem] p-12 overflow-hidden border border-slate-800 shadow-2xl">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                                <h3 className="text-2xl font-black text-white mb-8 relative z-10">Our Core Standards</h3>
                                <div className="space-y-8 relative z-10">
                                    {standards.map((s, i) => (
                                        <div key={i} className="flex gap-6">
                                            <div className="flex-shrink-0 w-12 h-12 bg-cyan-500/20 rounded-2xl flex items-center justify-center border border-cyan-500/30">
                                                <s.icon className="w-6 h-6 text-cyan-500" />
                                            </div>
                                            <div>
                                                <h4 className="text-white font-bold mb-1">{s.title}</h4>
                                                <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Quality Control Measures */}
            <section className="py-24 bg-slate-50 relative overflow-hidden">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-4xl font-black text-slate-900 mb-6 uppercase tracking-tight">Quality Control</h2>
                        <div className="w-20 h-1.5 bg-cyan-500 mx-auto rounded-full mb-6"></div>
                        <p className="text-slate-600 font-medium text-lg">
                            All products are manufactured under strict process rules and regulations, monitored throughout production to ensure total conformity to specifications.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {qualityChecks.map((check, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white p-10 rounded-[2rem] shadow-xl border border-slate-100 hover:border-cyan-500 transition-all duration-500 group"
                            >
                                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-cyan-500 transition-colors duration-500">
                                    <check.icon className="w-8 h-8 text-cyan-600 group-hover:text-white transition-colors duration-500" />
                                </div>
                                <h3 className="text-xl font-black text-slate-900 mb-4 group-hover:text-cyan-600 transition-colors">{check.title}</h3>
                                <p className="text-slate-600 leading-relaxed text-sm">{check.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Supplementary Tests Banner */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-16 p-8 bg-slate-900 rounded-[2rem] border border-slate-800 text-center md:text-left flex flex-col md:flex-row items-center gap-8 shadow-2xl"
                    >
                        <div className="p-4 bg-cyan-500/20 rounded-2xl border border-cyan-500/30">
                            <Microscope className="w-10 h-10 text-cyan-500" />
                        </div>
                        <div className="flex-grow">
                            <h4 className="text-white font-black text-xl mb-2">Supplementary Advanced Testing</h4>
                            <p className="text-slate-400 text-sm">Ultrasonic, Eddy Current, Hot Tensile, Radiography, and Liquid Penetrate tests are available upon request for high-precision aerospace projects.</p>
                        </div>
                        <div className="flex-shrink-0 grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {["UT", "ECT", "PT", "MT", "RT", "HT"].map(test => (
                                <div key={test} className="px-4 py-2 bg-slate-800 rounded-lg text-xs font-bold text-cyan-400 border border-slate-700">{test}</div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Trust Footer */}
            <section className="py-24 container mx-auto px-4">
                <div className="bg-slate-50 p-12 rounded-[3rem] border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left">
                    <div>
                        <div className="flex items-center justify-center md:justify-start gap-1 mb-6">
                            {[1, 2, 3, 4, 5].map(star => (
                                <Star key={star} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                            ))}
                        </div>
                        <h2 className="text-4xl font-black text-slate-900 mb-4">5/5 Quality Rating</h2>
                        <p className="text-slate-600 font-bold text-lg">Verified across aerospace and marine projects globally.</p>
                    </div>
                    <div className="max-w-md">
                        <p className="text-slate-500 text-sm italic leading-relaxed mb-6">
                            "Special consideration is paid to grade, tolerance, and traceability. Every material we supply is backed by detailed Mill Test Certificates (MTC)."
                        </p>
                        <div className="flex items-center justify-center md:justify-start gap-4">
                            <div className="w-12 h-12 bg-cyan-600 rounded-full flex items-center justify-center text-white font-black">MM</div>
                            <div>
                                <h4 className="font-bold text-slate-900">Metal Ministry Inc.</h4>
                                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Quality Assurance Division</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}


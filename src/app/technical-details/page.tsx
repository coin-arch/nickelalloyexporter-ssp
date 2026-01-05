'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Beaker, ShieldCheck, Microscope, Layers } from 'lucide-react';

const chemicalData = [
    { name: "Alloy 800 H/HT", c: "0.10", si: "≤1.00", mn: "≤1.50", p: "0.030", s: "0.015", cr: "21.5", mo: "-", ni: "32.5", fe: "≥39.5", cu: "-", ti: "0.40", al: "0.40", uns: "N 08810 / 08811" },
    { name: "Alloy 825", c: "0.05", si: "≤0.50", mn: "≤1.00", p: "-", s: "0.030", cr: "21.5", mo: "-", ni: "42.0", fe: "≥22.0", cu: "2.25", ti: "0.90", al: "-", uns: "N 08825" },
    { name: "Alloy DS", c: "0.10", si: "2.25", mn: "1.20", p: "0.040", s: "0.030", cr: "18.0", mo: "-", ni: "38.0", fe: "≥55.0", cu: "-", ti: "-", al: "-", uns: "-" },
    { name: "Alloy 330 Cb", c: "0.08", si: "≤0.50", mn: "2.00", p: "0.020", s: "0.020", cr: "21.5", mo: "-", ni: "35.0", fe: "≥55.0", cu: "-", ti: "-", al: "-", uns: "-" },
    { name: "Alloy 330", c: "0.08", si: "1.10", mn: "≤2.00", p: "0.040", s: "0.030", cr: "18.5", mo: "-", ni: "35.5", fe: "≥55.0", cu: "-", ti: "-", al: "-", uns: "N 08330" },
    { name: "Alloy 904L", c: "0.02", si: "≤1.00", mn: "≤2.00", p: "0.030", s: "0.020", cr: "20.5", mo: "4.50", ni: "25.0", fe: "≥49.0", cu: "1.50", ti: "-", al: "-", uns: "N 08904" },
    { name: "Alloy 926", c: "0.02", si: "≤1.00", mn: "≤2.00", p: "0.030", s: "0.015", cr: "20.5", mo: "6.50", ni: "25.0", fe: "≥25.0", cu: "47.0", ti: "0.75", al: "-", uns: "N 08926" },
    { name: "Alloy A 286", c: "0.080", si: "1.50", mn: "1.50", p: "0.030", s: "0.015", cr: "15.0", mo: "1.30", ni: "25.5", fe: "≥56.0", cu: "-", ti: "2.10", al: "-", uns: "S 66286" },
    { name: "Alloy 20", c: "0.07", si: "≤1.00", mn: "≤2.00", p: "0.045", s: "0.035", cr: "20.0", mo: "2.50", ni: "35.0", fe: "≥30.0", cu: "3.50", ti: "-", al: "-", uns: "B 473" },
    { name: "Alloy 400", c: "0.30", si: "≤0.50", mn: "≤2.00", p: "-", s: "0.024", cr: "-", mo: "-", ni: "≥63.0", fe: "≥2.50", cu: "31.0", ti: "-", al: "-", uns: "N 0440" },
    { name: "Alloy 405", c: "0.30", si: "≤0.50", mn: "≤2.00", p: "0.020", s: "0.025-0.060", cr: "-", mo: "-", ni: "≥63.0", fe: "≥2.50", cu: "Rest/Bal", ti: "-", al: "0.50", uns: "N 04405" },
    { name: "Alloy K-500", c: "0.25", si: "≤0.50", mn: "≤1.50", p: "-", s: "0.010", cr: "-", mo: "-", ni: "≥63.0", fe: "≥2.00", cu: "30.0", ti: "0.60", al: "2.75", uns: "N 0550" },
    { name: "Alloy 600", c: "0.015", si: "≤1.00", mn: "≤1.00", p: "0.020", s: "0.015", cr: "15.5", mo: "-", ni: "≥72.0", fe: "8.00", cu: "-", ti: "-", al: "-", uns: "N 06600" },
    { name: "Alloy 80 A", c: "0.10", si: "≤1.00", mn: "≤1.00", p: "0.015", s: "0.015", cr: "19.5", mo: "-", ni: "≥65.0", fe: "≥3.00", cu: "-", ti: "2.30", al: "1.40", uns: "N 07080" },
    { name: "Alloy 625", c: "0.10", si: "≤0.50", mn: "≤0.50", p: "0.015", s: "0.015", cr: "21.5", mo: "9.00", ni: "≥58.0", fe: "≥5.00", cu: "-", ti: "-", al: "-", uns: "N 06625" },
    { name: "Alloy 82", c: "0.10", si: "≤0.50", mn: "3.00", p: "0.030", s: "0.015", cr: "20.0", mo: "-", ni: "≥67.0", fe: "≥3.00", cu: "-", ti: "-", al: "-", uns: "N 05082" },
    { name: "Alloy 601", c: "0.10", si: "≤0.50", mn: "≤1.00", p: "0.020", s: "0.015", cr: "23.0", mo: "-", ni: "≥60.5", fe: "≥18.0", cu: "-", ti: "0.35", al: "1.35", uns: "N 06601" },
    { name: "Alloy 201", c: "0.20", si: "≤0.35", mn: "≤0.35", p: "-", s: "0.010", cr: "-", mo: "-", ni: "≥99.0", fe: "≥0.50", cu: "-", ti: "-", al: "-", uns: "N 02201" },
    { name: "Alloy 55", c: "0.03", si: "≤0.010", mn: "0.70", p: "0.015", s: "0.010", cr: "-", mo: "-", ni: "45.0", fe: "55.0", cu: "-", ti: "-", al: "-", uns: "-" },
    { name: "Alloy 55 Ti", c: "0.03", si: "≤0.010", mn: "0.70", p: "0.015", s: "0.010", cr: "-", mo: "-", ni: "45.0", fe: "55.0", cu: "-", ti: "0.10", al: "-", uns: "-" },
    { name: "Alloy 212", c: "0.10", si: "≤0.20", mn: "2.00", p: "-", s: "0.010", cr: "-", mo: "-", ni: "≥97.0", fe: "≥0.30", cu: "0.20", ti: "-", al: "-", uns: "-" },
    { name: "Alloy 36", c: "0.10", si: "≤0.35", mn: "≤0.60", p: "0.025", s: "0.025", cr: "≤0.50", mo: "≤0.50", ni: "36.5", fe: "≥59.0", cu: "-", ti: "-", al: "-", uns: "-" },
    { name: "Alloy 30", c: "0.20", si: "2.50", mn: "≤1.50", p: "0.045", s: "0.030", cr: "21.0", mo: "-", ni: "≥29.5", fe: "42.0", cu: "-", ti: "-", al: "-", uns: "-" },
    { name: "Alloy 40", c: "0.15", si: "2.00", mn: "≤1.00", p: "0.045", s: "0.030", cr: "20.0", mo: "-", ni: "36.5", fe: "45.0", cu: "-", ti: "-", al: "-", uns: "-" },
    { name: "Alloy 60", c: "0.15", si: "1.30", mn: "≤1.00", p: "0.045", s: "0.030", cr: "16.0", mo: "-", ni: "62.0", fe: "22.0", cu: "-", ti: "-", al: "-", uns: "N 06004" },
    { name: "Alloy 80/20", c: "0.05", si: "1.30", mn: "≤0.50", p: "0.008", s: "0.008", cr: "20.0", mo: "-", ni: "77.5", fe: "0.50", cu: "-", ti: "-", al: "-", uns: "N 06003" },
];

export default function TechnicalDetailsPage() {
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
                        src="/img/slide-bg-1.jpg"
                        alt="Technical Data Banner"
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
                            TECHNICAL DATA
                        </motion.h1>
                        <nav className="flex items-center justify-center space-x-3 text-blue-400 font-bold uppercase text-[10px] tracking-widest">
                            <Link href="/" className="hover:text-white transition-colors">HOME</Link>
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500/50" />
                            <span className="text-white">TECHNICAL DATA</span>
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
                                id="technical-page-wave"
                                d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
                            />
                        </defs>
                        <g className="parallax">
                            <motion.use
                                href="#technical-page-wave"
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

            {/* Intro Stats */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { icon: Beaker, label: "Chemical Analysis", value: "Precision Tested" },
                            { icon: ShieldCheck, label: "Compliance", value: "UNS / Norm" },
                            { icon: Microscope, label: "Quality Grade", value: "Aerospace Standard" },
                            { icon: Layers, label: "Alloy Range", value: "Super Alloys" },
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-slate-50 p-8 rounded-3xl border border-slate-100 text-center group hover:bg-slate-900 transition-all duration-500"
                            >
                                <stat.icon className="w-10 h-10 text-cyan-500 mx-auto mb-4 group-hover:scale-110 transition-transform duration-500" />
                                <h3 className="text-slate-500 font-bold text-sm uppercase tracking-wider mb-2 group-hover:text-cyan-400">{stat.label}</h3>
                                <p className="text-slate-900 font-black text-xl group-hover:text-white transition-colors">{stat.value}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Main Table Section */}
            <section className="pb-32 container mx-auto px-4">
                <div className="bg-white rounded-[2rem] shadow-2xl border border-slate-100 overflow-hidden">
                    <div className="bg-slate-900 p-8 md:p-12 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <h2 className="text-3xl font-black text-white mb-2">Chemical Composition</h2>
                            <p className="text-slate-400 font-medium italic">All measurements in percentage (%) by weight</p>
                        </div>
                        <div className="px-6 py-3 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-400 font-bold text-sm uppercase tracking-widest">
                            Material Reference Sheet
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-100">
                                    <th className="p-6 text-slate-900 font-black uppercase text-xs tracking-widest sticky left-0 bg-slate-50 z-10 w-[180px]">Designation</th>
                                    {["C", "Si", "Mn", "P", "S", "Cr", "Mo", "Ni", "Fe", "Cu", "Ti", "Al"].map((el) => (
                                        <th key={el} className="p-4 text-slate-500 font-black uppercase text-xs tracking-tighter text-center">{el} %</th>
                                    ))}
                                    <th className="p-6 text-slate-900 font-black uppercase text-xs tracking-widest text-right">UNS / Norm</th>
                                </tr>
                            </thead>
                            <tbody>
                                {chemicalData.map((row, i) => (
                                    <motion.tr
                                        key={i}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true, margin: "-50px" }}
                                        transition={{ delay: i * 0.05 }}
                                        className="border-b border-slate-50 hover:bg-cyan-50/50 transition-colors group"
                                    >
                                        <td className="p-6 font-bold text-slate-900 sticky left-0 bg-white group-hover:bg-cyan-50/50 z-10 shadow-[5px_0_10px_-5px_rgba(0,0,0,0.05)]">
                                            {row.name}
                                        </td>
                                        <td className="p-4 text-center text-slate-600 font-medium">{row.c}</td>
                                        <td className="p-4 text-center text-slate-600 font-medium">{row.si}</td>
                                        <td className="p-4 text-center text-slate-600 font-medium">{row.mn}</td>
                                        <td className="p-4 text-center text-slate-600 font-medium">{row.p}</td>
                                        <td className="p-4 text-center text-slate-600 font-medium">{row.s}</td>
                                        <td className="p-4 text-center text-slate-900 font-bold bg-slate-50/30">{row.cr}</td>
                                        <td className="p-4 text-center text-slate-900 font-bold">{row.mo}</td>
                                        <td className="p-4 text-center text-slate-900 font-bold bg-slate-50/30">{row.ni}</td>
                                        <td className="p-4 text-center text-slate-600 font-medium">{row.fe}</td>
                                        <td className="p-4 text-center text-slate-600 font-medium">{row.cu}</td>
                                        <td className="p-4 text-center text-slate-600 font-medium">{row.ti}</td>
                                        <td className="p-4 text-center text-slate-600 font-medium">{row.al}</td>
                                        <td className="p-6 text-right text-cyan-600 font-black text-xs uppercase tracking-tight">
                                            {row.uns}
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Footnote */}
                <div className="mt-12 p-8 bg-slate-50 rounded-3xl border border-slate-100 flex items-start gap-4">
                    <div className="bg-cyan-500 text-white p-2 rounded-xl">
                        <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            <strong>Note on Specifications:</strong> The technical data provided above is for reference purposes only. Chemical compositions are based on standard industry norms (UNS, ASTM, DIN). Individual batch certifications (MTC - Mill Test Certificate) will be provided with every order to ensure 100% compliance with your specific requirements.
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}

"use client";

import { motion } from "framer-motion";
import { Eye, Target, Award } from "lucide-react";

const values = [
    {
        title: "OUR VISION",
        description: "To be India's most reliable and proficient maker, supplier and exporter in the Steel and Metal business.",
        icon: Eye,
        gradient: "from-blue-400 to-cyan-400"
    },
    {
        title: "OUR MISSION",
        description: "Our Mission is to effectively incorporate qualities to assembling and standards to quality arrangement of products to our customers, crosswise over India.",
        icon: Target,
        gradient: "from-purple-400 to-pink-400"
    },
    {
        title: "QUALITY POLICY",
        description: "Adherence of elite prerequisite of Quality right from acquiring the unrefined material to the finished products.",
        icon: Award,
        gradient: "from-amber-400 to-orange-400"
    },
];

export default function Values() {
    return (
        <section className="min-h-screen flex items-center pt-[180px] pb-24 relative overflow-hidden bg-slate-900">
            {/* Top Wave Divider - Hero-Style Single Layer Transition */}
            <div className="absolute top-0 left-0 w-full z-20 overflow-hidden leading-[0] transform rotate-180">
                <svg
                    className="relative block w-full h-[60px] md:h-[120px]"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 24 150 28"
                    preserveAspectRatio="none"
                >
                    <defs>
                        <path
                            id="values-wave-single"
                            d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
                        />
                    </defs>
                    <g className="parallax">
                        <motion.use
                            href="#values-wave-single"
                            x="48"
                            y="0"
                            fill="#fff"
                            animate={{ x: [-90, 85] }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        />
                    </g>
                </svg>
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
                    {values.map((value, index) => (
                        <motion.div
                            key={value.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="relative group p-8 lg:p-10 rounded-2xl overflow-hidden transition-all duration-500"
                        >
                            {/* Glass Background */}
                            <div className="absolute inset-0 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl transition-colors duration-500 group-hover:bg-white/10" />

                            {/* Hover Gradient Border Glow */}
                            <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-br ${value.gradient} blur-xl`} />

                            {/* Content Container */}
                            <div className="relative z-10 flex flex-col items-center text-center">
                                {/* Icon Halo Effect */}
                                <div className="relative mb-6">
                                    <div className={`absolute inset-0 bg-gradient-to-r ${value.gradient} blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-500 rounded-full`} />
                                    <div className="relative w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-500">
                                        <value.icon className="w-8 h-8 opacity-80 group-hover:opacity-100" strokeWidth={1.5} />
                                    </div>
                                </div>

                                <h3 className="text-2xl font-bold text-white mb-4 tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 transition-all duration-300">
                                    {value.title}
                                </h3>

                                <div className="h-1 w-12 bg-white/20 rounded-full mb-6 group-hover:w-24 group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-cyan-400 transition-all duration-500" />

                                <p className="text-slate-300 leading-relaxed font-light text-lg">
                                    {value.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

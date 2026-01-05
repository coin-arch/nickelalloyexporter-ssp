"use client";

import { motion, motionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const products = [
    { title: "Nickel Alloy", image: "/img/nickel-alloy.jpg", specs: "High Thermal Resistance", href: "/pure-nickel-alloy-200" },
    { title: "Inconel Alloy", image: "/img/inconel-alloy.jpg", specs: "Oxidation Coorossion", href: "/inconel-alloy-600" },
    { title: "Incoloy Alloy", image: "/img/incoloy-alloy.jpg", specs: "High Temperature Strength", href: "/incoloy-alloy-800-800h-800ht" },
    { title: "Nimonic Alloy", image: "/img/nimonic-alloy.jpg", specs: "Aerospace Grade", href: "/nimonic-alloy-75" },
    { title: "Monel Alloy", image: "/img/monel-alloy.jpg", specs: "Marine Engineering", href: "/monel-alloy-400" },
    { title: "Hastelloy Alloy", image: "/img/hastelloy.jpg", specs: "Chemical Processing", href: "/hastelloy-alloy-b2" },
    { title: "Exotic Alloys", image: "/img/exotic-alloy.jpg", specs: "Precision Expansion", href: "/controlled-expansion-invar-36-alloy" },
];

export default function Products() {
    return (
        <section className="pt-[140px] pb-[180px] bg-slate-50 relative overflow-hidden">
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
                            id="products-wave-single"
                            d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
                        />
                    </defs>
                    <g className="parallax">
                        <motion.use
                            href="#products-wave-single"
                            x="48"
                            y="0"
                            fill="#0f172a"
                            animate={{ x: [-90, 85] }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        />
                    </g>
                </svg>
            </div>

            {/* Bottom Wave Divider - Transition to Dark Footer */}
            <div className="absolute bottom-0 left-0 w-full z-20 overflow-hidden leading-[0]">
                <svg
                    className="relative block w-full h-[60px] md:h-[120px]"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 24 150 28"
                    preserveAspectRatio="none"
                >
                    <defs>
                        <path
                            id="products-wave-bottom"
                            d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
                        />
                    </defs>
                    <g className="parallax">
                        <motion.use
                            href="#products-wave-bottom"
                            x="48"
                            y="0"
                            fill="#020617"
                            animate={{ x: [-90, 85] }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        />
                    </g>
                </svg>
            </div>
            <style jsx>{`
                @keyframes shimmer {
                    0% { transform: translateX(-150%) skewX(-15deg); }
                    50%, 100% { transform: translateX(150%) skewX(-15deg); }
                }
                .shimmer-effect {
                    animation: shimmer 2.5s infinite;
                }
                .perspective-1000 {
                    perspective: 1000px;
                }
            `}</style>

            <div className="max-w-6xl mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight uppercase"
                    >
                        OUR PRODUCTS
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-14">
                    {products.map((product, index) => (
                        <ProductCardWrapper
                            key={product.title}
                            product={product}
                            index={index}
                            isLast={index === products.length - 1}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

function ProductCardWrapper({ product, index, isLast }: { product: any; index: number; isLast: boolean }) {
    const x = motionValue(0);
    const y = motionValue(0);

    const mouseX = useSpring(x, { stiffness: 150, damping: 20 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 20 });

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-10deg", "10deg"]);

    const glowX = useTransform(mouseX, [-0.5, 0.5], ["-20%", "120%"]);
    const glowY = useTransform(mouseY, [-0.5, 0.5], ["-20%", "120%"]);

    function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
        const rect = event.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseXRelative = event.clientX - rect.left;
        const mouseYRelative = event.clientY - rect.top;

        x.set(mouseXRelative / width - 0.5);
        y.set(mouseYRelative / height - 0.5);
    }

    function handleMouseLeave() {
        x.set(0);
        y.set(0);
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="relative group perspective-1000"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {/* Ambient Glow Backdrop */}
            <motion.div
                style={{
                    left: glowX,
                    top: glowY,
                }}
                className="absolute w-64 h-64 bg-blue-500/10 blur-[80px] rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-0"
            />

            <Link href={product.href} className="block h-full relative z-10">
                <motion.div
                    style={{
                        rotateX,
                        rotateY,
                        transformStyle: "preserve-3d",
                    }}
                    className="relative h-full bg-white rounded-[2rem] overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.04)] hover:shadow-[0_50px_100px_rgba(0,0,0,0.1)] transition-shadow duration-700 border border-slate-100 group-hover:border-blue-400/20 flex flex-col"
                >
                    {/* Image Section with Depth */}
                    <div className="relative h-56 overflow-hidden bg-slate-50" style={{ transform: "translateZ(30px)" }}>
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-transparent z-10 group-hover:opacity-0 transition-opacity duration-700" />
                        <Image
                            src={product.image}
                            alt={product.title}
                            fill
                            className="object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)]"
                        />

                        {/* Dynamic Badge */}
                        <div className="absolute top-5 left-5 z-20" style={{ transform: "translateZ(50px)" }}>
                            <div className="px-3 py-1 rounded-full bg-slate-900/90 backdrop-blur-md text-white shadow-xl border border-white/10 flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-400 group-hover:animate-ping" />
                                <span className="text-[9px] font-black uppercase tracking-[0.15em]">Certified Premium</span>
                            </div>
                        </div>

                        {/* Glass Overlay on Hover */}
                        <div className="absolute inset-0 bg-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-20" />
                    </div>

                    {/* Content Section with Depth */}
                    <div className="p-8 pb-10 flex-1 flex flex-col relative bg-white" style={{ transform: "translateZ(40px)" }}>
                        <div className="mb-8">
                            <h3 className="text-xl font-bold text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors duration-300">
                                {product.title}
                            </h3>
                        </div>

                        {/* Action Area */}
                        <div className="mt-auto flex items-center justify-between" style={{ transform: "translateZ(60px)" }}>
                            <div className="flex items-center gap-3 group/link">
                                <div className="w-11 h-11 rounded-full bg-slate-50 flex items-center justify-center text-slate-900 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm border border-slate-100 group-hover:border-blue-500">
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </div>
                                <span className="text-xs font-black uppercase tracking-widest text-slate-900 group-hover:text-blue-600 transition-colors">Details</span>
                            </div>
                        </div>

                        {/* Subtle Sapphire Bottom Glow */}
                        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-48 h-24 bg-blue-600/20 blur-[40px] rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-0" />
                    </div>
                </motion.div>
            </Link>
        </motion.div>
    );
}

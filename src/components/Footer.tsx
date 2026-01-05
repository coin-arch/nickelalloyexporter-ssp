"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { Mail, Phone, MapPin, ArrowRight, Instagram, Linkedin, Twitter, Facebook } from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.1
            }
        }
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: "easeOut" }
        }
    };

    return (
        <footer className="relative bg-[#020617] text-slate-400 pt-24 pb-12 overflow-hidden">

            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 pb-20 border-b border-slate-800/50"
                >
                    {/* Brand & Mission */}
                    <motion.div variants={itemVariants} className="space-y-8">
                        <div>
                            <Link href="/" className="inline-block relative w-64 h-16 mb-4 group">
                                <Image
                                    src="/img/logo.png"
                                    alt="Metal Ministry"
                                    fill
                                    className="object-contain object-left scale-125 origin-left brightness-0 invert opacity-90 group-hover:opacity-100 transition-opacity"
                                />
                            </Link>
                            <p className="text-sm leading-relaxed text-slate-500 max-w-xs">
                                Global leaders in high-performance nickel and exotic alloys, delivering precision-engineered materials for critical industrial applications.
                            </p>
                        </div>
                        <div className="flex items-center gap-4">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <Link
                                    key={i}
                                    href="#"
                                    className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500/50 hover:bg-blue-500/10 transition-all duration-300"
                                >
                                    <Icon className="w-5 h-5" />
                                </Link>
                            ))}
                        </div>
                    </motion.div>

                    {/* Quick Navigation */}
                    <motion.div variants={itemVariants}>
                        <h3 className="text-sm font-black uppercase tracking-widest text-white mb-8 flex items-center gap-3">
                            <span className="w-6 h-px bg-blue-500" />
                            Exploration
                        </h3>
                        <ul className="space-y-4">
                            {[
                                { name: "Home", href: "/" },
                                { name: "About", href: "/about" },
                                { name: "Products", href: "#" },
                                { name: "Technical Data", href: "/technical-details" },
                                { name: "Quality", href: "/quality" },
                                { name: "Contact", href: "/contact-us" },
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="group flex items-center text-sm hover:text-white transition-colors duration-300">
                                        <ArrowRight className="w-3.5 h-3.5 mr-3 text-blue-500/50 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                                        <span className="relative overflow-hidden">
                                            {link.name}
                                            <span className="absolute bottom-0 left-0 w-full h-px bg-blue-500/30 -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Key Products */}
                    <motion.div variants={itemVariants}>
                        <h3 className="text-sm font-black uppercase tracking-widest text-white mb-8 flex items-center gap-3">
                            <span className="w-6 h-px bg-blue-500" />
                            Inventory
                        </h3>
                        <ul className="space-y-4">
                            {[
                                { name: "Nickel Alloy", href: "/pure-nickel-alloy-200" },
                                { name: "Inconel Alloy", href: "/inconel-alloy-600" },
                                { name: "Incoloy Alloy", href: "/incoloy-alloy-800-800h-800ht" },
                                { name: "Nimonic Alloy", href: "/nimonic-alloy-75" },
                                { name: "Monel Alloy", href: "/monel-alloy-400" },
                                { name: "Hastelloy Alloy", href: "/hastelloy-alloy-b2" },
                                { name: "Exotic Alloys", href: "/controlled-expansion-invar-36-alloy" },
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="group flex items-center text-sm hover:text-white transition-colors duration-300">
                                        <ArrowRight className="w-3.5 h-3.5 mr-3 text-blue-500/50 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                                        <span>{link.name}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Communication Hub */}
                    <motion.div variants={itemVariants}>
                        <h3 className="text-sm font-black uppercase tracking-widest text-white mb-8 flex items-center gap-3">
                            <span className="w-6 h-px bg-blue-500" />
                            Connect
                        </h3>
                        <div className="space-y-6">
                            <div className="group flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-xs uppercase tracking-tighter text-slate-500 font-bold mb-1">HQ Distribution</p>
                                    <p className="text-sm text-slate-400 leading-relaxed">
                                        517, Prasad Chambers, Opera House, Mumbai - 400004.
                                    </p>
                                </div>
                            </div>
                            <div className="group flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-tighter text-slate-500 font-bold mb-1">Quick Line</p>
                                    <a href="tel:+919892171042" className="text-sm text-slate-400 hover:text-white transition-colors">
                                        +91 98921 71042
                                    </a>
                                </div>
                            </div>
                            <div className="group flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-tighter text-slate-500 font-bold mb-1">Inquiry Hub</p>
                                    <a href="mailto:enquiry@metalministry.in" className="text-sm text-slate-400 hover:text-white transition-colors">
                                        enquiry@metalministry.in
                                    </a>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Bottom Bar */}
                <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-6 border-t border-slate-800/50">
                    <div className="text-xs font-medium text-slate-500 flex items-center gap-4">
                        <span>© {currentYear} Metal Ministry Inc.</span>
                        <span className="w-1 h-1 rounded-full bg-slate-700" />
                        <Link href="#" className="hover:text-blue-500 transition-colors">Privacy Protocol</Link>
                    </div>

                    <p className="text-[10px] md:text-right font-bold text-slate-600 uppercase tracking-widest leading-relaxed max-w-xl">
                        All trademarks, registered trademarks and properties/grades mentioned herein are the property of their respective owners.
                    </p>
                </div>
            </div>

            {/* Signature Accent Line */}
            <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
        </footer>
    );
}

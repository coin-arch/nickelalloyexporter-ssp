"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const [mobileActiveDropdown, setMobileActiveDropdown] = useState<string | null>(null);
    const [isScrolled, setIsScrolled] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 20);
    });

    const toggleMenu = () => setIsOpen(!isOpen);

    const navigation = [
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
        {
            name: "Products",
            href: "#",
            children: [
                { name: "Nickel Alloy", href: "/pure-nickel-alloy-200" },
                { name: "Inconel Alloy", href: "/inconel-alloy-600" },
                { name: "Incoloy Alloy", href: "/incoloy-alloy-800-800h-800ht" },
                { name: "Nimonic Alloy", href: "/nimonic-alloy-75" },
                { name: "Monel Alloy", href: "/monel-alloy-400" },
                { name: "Hastelloy Alloy", href: "/hastelloy-alloy-b2" },
                { name: "Exotic Alloys", href: "/controlled-expansion-invar-36-alloy" },
            ],
        },
        { name: "Technical Details", href: "/technical-details" },
        { name: "Quality", href: "/quality" },
        { name: "Contact", href: "/contact-us" },
    ];

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300",
                    isScrolled
                        ? "bg-white shadow-md py-2 border-b border-slate-100"
                        : "bg-transparent py-4 bg-gradient-to-b from-black/50 to-transparent" // Added gradient for better text legibility if needed
                )}
            >
                <div className="container mx-auto px-4 md:px-6">
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <Link href="/" className="relative flex items-center flex-shrink-0 group">
                            <div className={cn(
                                "relative transition-all duration-300",
                                isScrolled
                                    ? "w-40 h-12 sm:w-64 sm:h-20"
                                    : "w-48 h-14 sm:w-80 sm:h-24"
                            )}>
                                <Image
                                    src="/img/logo.png"
                                    alt="Metal Ministry"
                                    fill
                                    className={cn(
                                        "object-contain object-left transition-all duration-300 scale-110 sm:scale-125 origin-left",
                                        !isScrolled && "brightness-0 invert drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]"
                                    )}
                                    priority
                                />
                            </div>
                        </Link>

                        {/* Desktop Menu */}
                        <div className="hidden lg:flex items-center space-x-2">
                            {navigation.map((item) => (
                                <div
                                    key={item.name}
                                    className="relative group"
                                    onMouseEnter={() => item.children && setActiveDropdown(item.name)}
                                    onMouseLeave={() => item.children && setActiveDropdown(null)}
                                >
                                    <Link
                                        href={item.href}
                                        className={cn(
                                            "px-4 py-2 text-sm font-medium rounded-full transition-all relative z-10 flex items-center",
                                            isScrolled
                                                ? "text-slate-700 hover:text-blue-600 hover:bg-slate-100"
                                                : "text-white hover:text-white hover:bg-white/20"
                                        )}
                                    >
                                        <span className="flex items-center">
                                            {item.name}
                                            {item.children && (
                                                <ChevronDown className={cn("w-3 h-3 ml-1 transition-transform duration-200", activeDropdown === item.name && "rotate-180")} />
                                            )}
                                        </span>
                                    </Link>

                                    {/* Dropdown Menu */}
                                    <AnimatePresence>
                                        {item.children && activeDropdown === item.name && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 15, x: "-50%", scale: 0.95 }}
                                                animate={{ opacity: 1, y: 0, x: "-50%", scale: 1 }}
                                                exit={{ opacity: 0, y: 15, x: "-50%", scale: 0.95 }}
                                                transition={{
                                                    type: "spring",
                                                    stiffness: 300,
                                                    damping: 24
                                                }}
                                                style={{ left: "50%", originY: 0 }}
                                                className="absolute top-full mt-2 w-60 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden p-2 z-50"
                                            >
                                                <motion.div
                                                    initial="hidden"
                                                    animate="visible"
                                                    variants={{
                                                        hidden: { opacity: 0 },
                                                        visible: {
                                                            opacity: 1,
                                                            transition: {
                                                                staggerChildren: 0.05
                                                            }
                                                        }
                                                    }}
                                                    className="flex flex-col gap-1"
                                                >
                                                    {item.children.map((child) => (
                                                        <motion.div
                                                            key={child.name}
                                                            variants={{
                                                                hidden: { opacity: 0, y: 5 },
                                                                visible: { opacity: 1, y: 0 }
                                                            }}
                                                        >
                                                            <Link
                                                                href={child.href}
                                                                className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-all group/item"
                                                            >
                                                                {child.name}
                                                                <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all text-blue-500" />
                                                            </Link>
                                                        </motion.div>
                                                    ))}
                                                </motion.div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </div>

                        {/* Get Quote & Mobile Toggle */}
                        <div className="flex items-center gap-4">
                            <Link
                                href="/contact-us"
                                className={cn(
                                    "hidden md:inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold text-white transition-all rounded-full hover:shadow-lg",
                                    isScrolled
                                        ? "bg-slate-900 hover:bg-blue-600"
                                        : "bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white hover:text-slate-900"
                                )}
                            >
                                Get Quote
                            </Link>

                            <button
                                onClick={toggleMenu}
                                className={cn(
                                    "lg:hidden p-2 rounded-full transition-colors",
                                    isScrolled
                                        ? "text-slate-600 hover:bg-slate-100"
                                        : "text-white hover:bg-white/20"
                                )}
                            >
                                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </button>
                        </div>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Full Screen Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
                        animate={{ opacity: 1, clipPath: "circle(150% at 100% 0%)" }}
                        exit={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="fixed inset-0 z-40 bg-white/98 backdrop-blur-3xl pt-32 px-6"
                    >
                        <div className="flex flex-col space-y-6 max-w-lg mx-auto h-full overflow-y-auto pb-20">
                            <div className="w-48 h-12 relative mb-6">
                                <Image src="/img/logo.png" alt="Metal Ministry" fill className="object-contain object-left" />
                            </div>

                            {navigation.map((item, idx) => (
                                <motion.div
                                    key={item.name}
                                    initial={{ opacity: 0, x: -30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 + idx * 0.05 }}
                                >
                                    <div className="group">
                                        {item.children ? (
                                            <button
                                                onClick={() => setMobileActiveDropdown(mobileActiveDropdown === item.name ? null : item.name)}
                                                className="w-full text-2xl font-bold text-slate-800 flex items-center justify-between py-2 border-b border-transparent group-hover:border-slate-100 transition-all text-left"
                                            >
                                                <span className={cn(mobileActiveDropdown === item.name && "text-blue-600")}>{item.name}</span>
                                                <ChevronDown className={cn("w-5 h-5 transition-transform", mobileActiveDropdown === item.name ? "rotate-180 text-blue-600" : "opacity-30")} />
                                            </button>
                                        ) : (
                                            <Link
                                                href={item.href}
                                                onClick={() => setIsOpen(false)}
                                                className="text-2xl font-bold text-slate-800 flex items-center justify-between py-2 border-b border-transparent group-hover:border-slate-100 transition-all"
                                            >
                                                <span className="group-hover:text-blue-600 transition-colors">{item.name}</span>
                                            </Link>
                                        )}

                                        {/* Mobile Submenu */}
                                        <AnimatePresence>
                                            {item.children && mobileActiveDropdown === item.name && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    className="mt-2 pl-4 space-y-3 overflow-hidden"
                                                >
                                                    {item.children.map((child) => (
                                                        <Link
                                                            key={child.name}
                                                            href={child.href}
                                                            onClick={() => setIsOpen(false)}
                                                            className="block text-slate-500 text-lg hover:text-blue-600 hover:translate-x-1 transition-all"
                                                        >
                                                            {child.name}
                                                        </Link>
                                                    ))}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

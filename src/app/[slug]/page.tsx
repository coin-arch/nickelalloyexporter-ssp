import { supabase } from "@/lib/supabase";
import DynamicContent from "@/components/DynamicContent";
import ProductSidebar from "@/components/ProductSidebar";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import * as motion from "framer-motion/client";

interface ProductPageProps {
    params: { slug: string };
}

async function getProduct(slug: string) {
    const { data, error } = await supabase
        .from('post')
        .select('*')
        .eq('slug', slug)
        .single();

    if (error || !data) {
        return null;
    }

    return data;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
    const { slug } = await params;
    const product = await getProduct(slug);

    if (!product) {
        return {
            title: "Product Not Found",
        };
    }

    return {
        title: product.meta_title || product.title,
        description: product.meta_description,
        keywords: product.keywords,
    };
}

export default async function ProductPage({ params }: ProductPageProps) {
    const { slug } = await params;
    const product = await getProduct(slug);

    if (!product) {
        notFound();
    }

    // Determine breadcrumb and title
    const titleParts = product.title.split('|');
    const mainTitle = titleParts[0].trim();

    // Map categories to images
    const categoryImages: Record<string, string> = {
        "Nickel Alloy": "/img/nickel-alloy.jpg",
        "Inconel Alloy": "/img/inconel-alloy.jpg",
        "Incoloy Alloy": "/img/incoloy-alloy.jpg",
        "Nimonic Alloy": "/img/nimonic-alloy.jpg",
        "Monel Alloy": "/img/monel-alloy.jpg",
        "Hastelloy Alloy": "/img/hastelloy.jpg",
        "Exotic Alloys": "/img/exotic-alloy.jpg",
        "Titanium": "/img/hero-manufacturing.png",
        "Tantalum": "/img/hero-quality.png",
        "Zirconium": "/img/hero-products.png",
        "Molybdenum": "/img/hero-modern-growth.png"
    };

    // Find the category for the current product to set the banner image
    // Note: In a real app we might fetch the category from the DB, but for now we fallback gracefully
    const bannerImage = "/img/slide-bg-1.jpg";

    return (
        <main className="min-h-screen bg-white">
            {/* Premium Banner with Wave Animation */}
            <section className="relative h-[45vh] min-h-[400px] flex items-center justify-center bg-slate-900 overflow-hidden">
                <motion.div
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    className="absolute inset-0 z-0"
                >
                    <Image
                        src={bannerImage}
                        alt={mainTitle}
                        fill
                        className="object-cover opacity-30 grayscale"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-blue-900/40 to-slate-900/90 mix-blend-multiply" />
                </motion.div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                    >
                        <h1 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tight leading-tight">
                            {mainTitle}
                        </h1>
                        <nav className="flex items-center justify-center space-x-3 text-blue-400 font-bold uppercase text-[10px] tracking-widest">
                            <Link href="/" className="hover:text-white transition-colors">HOME</Link>
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500/50" />
                            <span className="text-slate-400">PRODUCTS</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500/50" />
                            <span className="text-white">{mainTitle}</span>
                        </nav>
                    </motion.div>
                </div>

                {/* Parallax Wave Animation Divider */}
                <div className="absolute bottom-0 left-0 w-full z-20 overflow-hidden leading-[0]">
                    <svg
                        className="relative block w-full h-[60px] md:h-[100px]"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 24 150 28"
                        preserveAspectRatio="none"
                    >
                        <defs>
                            <path
                                id="header-wave"
                                d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
                            />
                        </defs>
                        <g className="parallax">
                            <motion.use
                                href="#header-wave"
                                x="48"
                                y="0"
                                fill="#f8fafc" // bg-slate-50
                                animate={{ x: [-90, 85] }}
                                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                            />
                        </g>
                    </svg>
                </div>
            </section>

            <section className="py-20 bg-slate-50 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                        {/* Main Content - 8 Columns */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="lg:col-span-8 bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200"
                        >
                            <DynamicContent content={product.structured_content} />
                        </motion.div>

                        {/* Sidebar - 4 Columns */}
                        <div className="lg:col-span-4 h-fit">
                            <ProductSidebar />
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}

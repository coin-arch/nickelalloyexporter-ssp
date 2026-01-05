'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

interface Product {
    name: string;
    slug: string;
}

interface Category {
    name: string;
    products: Product[];
}

const productCategories: Category[] = [
    {
        name: "Nickel Alloy",
        products: [
            { name: "NICKEL ALLOY 200", slug: "pure-nickel-alloy-200" },
            { name: "NICKEL ALLOY 201", slug: "pure-nickel-alloy-201" }
        ]
    },
    {
        name: "Inconel Alloy",
        products: [
            { name: "INCONEL ALLOY 600", slug: "inconel-alloy-600" },
            { name: "INCOCONEL ALLOY 601", slug: "inconel-alloy-601" },
            { name: "INCONEL ALLOY 617", slug: "inconel-alloy-617" },
            { name: "INCONEL ALLOY 625", slug: "inconel-alloy-625" },
            { name: "INCONEL ALLOY 686", slug: "inconel-alloy-686" },
            { name: "INCONEL ALLOY 690", slug: "inconel-alloy-690" },
            { name: "INCONEL ALLOY 693", slug: "inconel-alloy-693" },
            { name: "INCONEL ALLOY 718", slug: "inconel-alloy-718" },
            { name: "INCONEL ALLOY 722", slug: "inconel-alloy-722" },
            { name: "INCONEL ALLOY 751", slug: "inconel-alloy-751" },
            { name: "INCONEL ALLOY X750", slug: "inconel-alloy-x750" },
            { name: "INCONEL UNS N06230", slug: "inconel-alloy-uns-n06230" }
        ]
    },
    {
        name: "Incoloy Alloy",
        products: [
            { name: "INCOLOY ALLOY 800/800H/800HT", slug: "incoloy-alloy-800-800h-800ht" },
            { name: "INCOLOY ALLOY 825", slug: "incoloy-alloy-825" },
            { name: "INCOLOY ALLOY 890", slug: "incoloy-alloy-890" },
            { name: "INCOLOY ALLOY 945/945X", slug: "incoloy-alloy-945-945x" },
            { name: "INCOLOY ALLOY DS", slug: "incoloy-alloy-ds" },
            { name: "INCOLOY ALLOY 20", slug: "incoloy-alloy-20" }
        ]
    },
    {
        name: "Nimonic Alloy",
        products: [
            { name: "NIMONIC ALLOY 75", slug: "nimonic-alloy-75" },
            { name: "NIMONIC ALLOY 80A", slug: "nimonic-alloy-80a" },
            { name: "NIMONIC ALLOY 90", slug: "nimonic-alloy-90" },
            { name: "NIMONIC ALLOY 263", slug: "nimonic-alloy-263" },
            { name: "NIMONIC ALLOY 901", slug: "nimonic-alloy-901" }
        ]
    },
    {
        name: "Monel Alloy",
        products: [
            { name: "MONEL ALLOY 400", slug: "monel-alloy-400" },
            { name: "MONEL ALLOY R-405", slug: "monel-alloy-r405" },
            { name: "MONEL ALLOY K500", slug: "monel-alloy-k500" }
        ]
    },
    {
        name: "Hastelloy Alloy",
        products: [
            { name: "HASTELLOY ALLOY B2", slug: "hastelloy-alloy-b2" },
            { name: "HASTELLOY ALLOY B3", slug: "hastelloy-alloy-b3" },
            { name: "HASTELLOY ALLOY C22", slug: "hastelloy-alloy-c22" },
            { name: "HASTELLOY ALLOY C276", slug: "hastelloy-alloy-c276" },
            { name: "HASTELLOY ALLOY C2000", slug: "hastelloy-alloy-c2000" },
            { name: "HASTELLOY ALLOY C4", slug: "hastelloy-alloy-c4" },
            { name: "HASTELLOY ALLOY X", slug: "hastelloy-alloy-x" }
        ]
    },
    {
        name: "Titanium",
        products: [
            { name: "TITANIUM ALLOYS", slug: "titanium-alloys" },
            { name: "TITANIUM GRADE 1", slug: "titanium-grade-1" },
            { name: "TITANIUM GRADE 2", slug: "titanium-grade-2" },
            { name: "TITANIUM GRADE 3", slug: "titanium-grade-3" },
            { name: "TITANIUM GRADE 4", slug: "titanium-grade-4" },
            { name: "TITANIUM GRADE 5", slug: "titanium-grade-5" },
            { name: "TITANIUM GRADE 7", slug: "titanium-grade-7" },
            { name: "TITANIUM GRADE 9", slug: "titanium-grade-9" },
            { name: "TITANIUM GRADE 12", slug: "titanium-grade-12" },
            { name: "TITANIUM GRADE 23", slug: "titanium-grade-23" }
        ]
    },
    {
        name: "Tantalum",
        products: [
            { name: "TANTALUM", slug: "tantalum" },
            { name: "TANTALUM PIPES/TUBES", slug: "tantalum-pipes-tubes" },
            { name: "TANTALUM ROD/BAR", slug: "tantalum-rod-round-bar" },
            { name: "TANTALUM SHEET/PLATE", slug: "tantalum-sheet-plate" },
            { name: "TANTALUM STRIP/COIL", slug: "tantalum-strip-coil-foil" },
            { name: "TANTALUM WIRE", slug: "tantalum-wire" }
        ]
    },
    {
        name: "Zirconium",
        products: [
            { name: "ZIRCONIUM", slug: "zirconium" },
            { name: "ZIRCONIUM PIPES/TUBES", slug: "zirconium-pipes-tubes" },
            { name: "ZIRCONIUM ROD/BAR", slug: "zirconium-rod-round-bar" },
            { name: "ZIRCONIUM SHEETS/PLATES", slug: "zirconium-sheets-plates" },
            { name: "ZIRCONIUM WIRE", slug: "zirconium-wire" }
        ]
    },
    {
        name: "Molybdenum",
        products: [
            { name: "MOLYBDENUM", slug: "molybdenum" },
            { name: "MOLYBDENUM FOIL", slug: "molybdenum-foil" },
            { name: "MOLYBDENUM PLATE", slug: "molybdenum-plate" },
            { name: "MOLYBDENUM ROD", slug: "molybdenum-rod" },
            { name: "MOLYBDENUM SHEETS", slug: "molybdenum-sheets" },
            { name: "MOLYBDENUM TUBES", slug: "molybdenum-tubes" },
            { name: "MOLYBDENUM WIRE", slug: "molybdenum-wire" }
        ]
    },
    {
        name: "Exotic Alloys",
        products: [
            { name: "INVAR ALLOY 36", slug: "controlled-expansion-invar-36-alloy" },
            { name: "INVAR ALLOY 42", slug: "low-expansion-nilo-nickel-alloy-invar-42" },
            { name: "INVAR ALLOY 48", slug: "low-expansion-nilo-nickel-alloy-invar-48" },
            { name: "ALLOY 52", slug: "glass-sealing-alloy-52" },
            { name: "KOVAR", slug: "kovar-alloy" },
            { name: "WASPALOY", slug: "waspaloy-alloy" },
            { name: "MU METAL", slug: "magnetic-shielding-mu-metal-alloy" },
            { name: "HIPERCO 50/50A", slug: "soft-magnetic-hiperco-50-50a-alloy" },
            { name: "STAINLESS STEEL 13-8PH", slug: "stainless-steel-13-8ph" },
            { name: "STAINLESS STEEL 15-5PH", slug: "stainless-steel-15-5ph" },
            { name: "STAINLESS STEEL 17-4PH", slug: "stainless-steel-17-4ph" },
            { name: "STAINLESS STEEL 17-7PH", slug: "stainless-steel-17-7ph" },
            { name: "ALLOY 188", slug: "nickel-alloy-188" },
            { name: "ALLOY 330", slug: "nickel-alloy-330" },
            { name: "ALLOY A286", slug: "nickel-alloy-a286" },
            { name: "MARAGING 250/300/350", slug: "maraging-steel-250-300-350" },
            { name: "NIOBIUM", slug: "niobium" },
            { name: "NICKEL SILVER ALLOY", slug: "nickel-silver-alloys" }
        ]
    }
];

export default function ProductSidebar() {
    const pathname = usePathname();
    const currentSlug = pathname.split('/').pop() || '';

    const activeCategory = productCategories.find(category =>
        category.products.some(product => product.slug === currentSlug)
    );

    if (!activeCategory) return null;

    return (
        <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-full space-y-8"
        >
            {/* Unique Category Widget */}
            <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-slate-700 to-slate-900 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
                    <div className="bg-slate-900 px-8 py-6 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                        <h3 className="text-white font-black text-xl tracking-tight uppercase relative z-10 flex items-center">
                            <span className="w-2 h-8 bg-cyan-500 mr-4 rounded-full"></span>
                            {activeCategory.name}
                        </h3>
                    </div>
                    <ul className="py-4 px-2">
                        {activeCategory.products.map((product, idx) => (
                            <motion.li
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.05 }}
                                key={product.slug}
                            >
                                <Link
                                    href={`/${product.slug}`}
                                    className={`group flex items-center px-6 py-3.5 text-sm font-bold transition-all duration-300 rounded-2xl mb-1 ${currentSlug === product.slug
                                        ? 'text-cyan-600 bg-cyan-50 shadow-inner'
                                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                                        }`}
                                >
                                    <span className={`w-1.5 h-1.5 rounded-full mr-3 transition-all duration-300 ${currentSlug === product.slug ? 'bg-cyan-500 scale-125' : 'bg-slate-300 group-hover:bg-cyan-400'
                                        }`}></span>
                                    {product.name}
                                </Link>
                            </motion.li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Unique Enquiry Widget */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-slate-950 rounded-3xl p-8 shadow-2xl relative overflow-hidden group border border-slate-800"
            >
                <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-600/10 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-cyan-600/20 transition-all duration-700"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-slate-600/5 rounded-full -ml-16 -mb-16 blur-2xl"></div>

                <h3 className="text-2xl font-black text-white mb-6 relative z-10 tracking-tight">
                    Quick <span className="text-cyan-500">Enquiry</span>
                </h3>

                <form className="space-y-4 relative z-10">
                    <div className="group/input">
                        <input
                            type="text"
                            placeholder="Your Name"
                            className="w-full bg-slate-900/50 border-2 border-slate-800 rounded-xl px-5 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-600/50 focus:bg-slate-900 transition-all duration-300"
                        />
                    </div>
                    <div className="group/input">
                        <input
                            type="email"
                            placeholder="Email Address"
                            className="w-full bg-slate-900/50 border-2 border-slate-800 rounded-xl px-5 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-600/50 focus:bg-slate-900 transition-all duration-300"
                        />
                    </div>
                    <div className="group/input">
                        <textarea
                            rows={4}
                            placeholder="Your Message..."
                            className="w-full bg-slate-900/50 border-2 border-slate-800 rounded-xl px-5 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-600/50 focus:bg-slate-900 transition-all duration-300 resize-none"
                        ></textarea>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full bg-gradient-to-r from-slate-800 to-slate-950 text-white font-black py-4 rounded-xl shadow-lg border border-slate-700 hover:border-cyan-500 transition-all duration-300 uppercase tracking-widest text-xs"
                    >
                        Send Message
                    </motion.button>
                </form>
            </motion.div>

            {/* Direct Contact Card */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden border border-slate-700"
            >
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" /></svg>
                </div>
                <h4 className="font-black text-xl mb-6 relative z-10 uppercase tracking-tight text-cyan-500">Contact Sales</h4>
                <div className="space-y-4 relative z-10">
                    <a href="tel:+919892171042" className="flex items-center space-x-4 group/contact hover:translate-x-1 transition-transform">
                        <div className="bg-slate-800 p-3 rounded-xl border border-slate-700 group-hover/contact:border-cyan-500 transition-colors">
                            <svg className="w-5 h-5 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                        </div>
                        <span className="font-bold text-lg tracking-tight text-white group-hover/contact:text-cyan-400 transition-colors">+91-9892171042</span>
                    </a>
                    <a href="mailto:enquiry@metalministry.in" className="flex items-center space-x-4 group/contact hover:translate-x-1 transition-transform">
                        <div className="bg-slate-800 p-3 rounded-xl border border-slate-700 group-hover/contact:border-cyan-500 transition-colors">
                            <svg className="w-5 h-5 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <span className="font-bold text-sm break-all text-white group-hover/contact:text-cyan-400 transition-colors">enquiry@metalministry.in</span>
                    </a>
                </div>
            </motion.div>
        </motion.aside>
    );
}

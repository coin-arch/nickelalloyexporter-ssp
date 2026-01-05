"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface ProductCardProps {
    title: string;
    image: string;
    href: string;
}

export default function ProductCard({ title, image, href }: ProductCardProps) {
    return (
        <Link href={href} className="group block h-full">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-slate-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 h-full flex flex-col">
                <div className="relative h-56 w-full overflow-hidden">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                        <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">
                            {title}
                        </h3>
                        <div className="w-12 h-1 bg-blue-100 group-hover:bg-blue-600 transition-colors duration-300 mb-4" />
                    </div>

                    <div className="flex items-center text-blue-600 font-medium text-sm mt-4">
                        Read more <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                </div>
            </div>
        </Link>
    );
}

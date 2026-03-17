"use client";

import { motion } from "framer-motion";
import { Heart, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import Image from "next/image";

const MERCH_ITEMS = [
    {
        id: 1,
        name: "NEON HEAVYWEIGHT HOODIE",
        price: 85,
        image1: "/images/merch_hoodie.png", // 교체됨
        image2: "/images/merch_hoodie.png",
        category: "Apparel"
    },
    {
        id: 2,
        name: "PARASITE LIMITED SPLATTER VINYL",
        price: 45,
        image1: "/images/merch_vinyl.png", // 교체됨
        image2: "/images/merch_vinyl.png",
        category: "Music"
    },
    {
        id: 3,
        name: "CÉLINE SCIAMMA DIRECTOR'S CUT HOODIE",
        price: 75,
        image1: "/images/merch_hoodie.png", // 교체됨
        image2: "/images/merch_hoodie.png",
        category: "Apparel"
    }
];

export default function MerchShop() {
    const { addItem } = useCartStore();

    return (
        <section className="w-full bg-[#E5E5E5] px-6 py-32 text-[#111111]">
            {/* Header Section */}
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                <div>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-[#555] uppercase tracking-[0.2em] text-sm font-bold mb-4"
                    >
                        Store
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        viewport={{ once: true }}
                        className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tighter leading-none"
                    >
                        COLLECT THE<br />ARCHIVE
                    </motion.h2>
                </div>

                <motion.button
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    viewport={{ once: true }}
                    className="border-b-2 border-[#111] pb-1 font-bold tracking-widest uppercase hover:text-[#555] hover:border-[#555] transition-colors"
                >
                    View All Products
                </motion.button>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16 max-w-7xl mx-auto">
                {MERCH_ITEMS.map((item, idx) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: idx * 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="group flex flex-col"
                    >
                        {/* Image Container with precise aspect ratio */}
                        <div className="relative aspect-[4/5] bg-white overflow-hidden mb-6 flex items-center justify-center p-8">
                            <Image
                                src={item.image1}
                                alt={item.name}
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className="object-contain p-8 mix-blend-multiply transition-transform duration-700 ease-out group-hover:scale-105"
                            />

                            {/* Overlay UI - Minimalist Slide Up */}
                            <div className="absolute bottom-0 left-0 w-full p-6 flex justify-between items-end translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out bg-gradient-to-t from-black/50 via-black/20 to-transparent">

                                <button className="bg-white/90 backdrop-blur-sm text-black p-3 rounded-full hover:bg-black hover:text-white transition-colors">
                                    <Heart size={20} />
                                </button>

                                <button
                                    onClick={() => addItem(item)}
                                    className="bg-black text-white font-bold py-3 px-6 rounded-full flex items-center gap-2 hover:bg-[#EFFF04] hover:text-black transition-colors uppercase tracking-wider text-sm"
                                >
                                    <ShoppingBag size={18} />
                                    Add
                                </button>
                            </div>
                        </div>

                        {/* Product Info - Clean Typography */}
                        <div className="flex flex-col gap-2">
                            <span className="text-xs font-bold text-[#777] uppercase tracking-widest">{item.category}</span>
                            <div className="flex justify-between items-start gap-4">
                                <h3 className="font-display text-2xl font-bold uppercase tracking-tight leading-none text-balance">{item.name}</h3>
                                <p className="font-sans font-medium text-xl whitespace-nowrap">${item.price}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

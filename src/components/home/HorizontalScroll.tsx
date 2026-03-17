"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const WATCH_NOW_FILMS = [
    { id: 1, title: "PIG", image: "/images/horizontal_scroll_1.png" },
    { id: 2, title: "SPENCER", image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=2574&auto=format&fit=crop" },
    { id: 3, title: "FLEE", image: "/images/horizontal_scroll_1.png" },
    { id: 4, title: "THE WORST PERSON IN THE WORLD", image: "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?q=80&w=2656&auto=format&fit=crop" },
    { id: 5, title: "MEMORIA", image: "/images/horizontal_scroll_1.png" },
    { id: 6, title: "TITANE", image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2659&auto=format&fit=crop" },
];

export default function HorizontalScroll() {
    const scrollRef = useRef<HTMLDivElement>(null);

    return (
        <section className="w-full bg-black py-24 text-white overflow-hidden border-t border-neutral-900 border-b border-b-neutral-900">
            <div className="px-6 mb-12">
                <h2 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tighter">
                    Watch at Home
                </h2>
            </div>

            <div className="relative w-full">
                <motion.div
                    ref={scrollRef}
                    className="flex gap-6 px-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-8"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                >
                    {WATCH_NOW_FILMS.map((film) => (
                        <div
                            key={film.id}
                            className="relative flex-none w-[80vw] md:w-[25vw] aspect-[2/3] snap-start group cursor-pointer"
                        >
                            <div className="absolute inset-0 bg-neutral-900 overflow-hidden">
                                <Image
                                    src={film.image}
                                    alt={film.title}
                                    fill
                                    sizes="(max-width: 768px) 80vw, 25vw"
                                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 opacity-80 group-hover:opacity-100"
                                />
                            </div>
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <span className="font-display text-3xl font-bold tracking-tighter text-brand-yellow">PLAY</span>
                            </div>
                            <div className="absolute bottom-4 left-4 right-4 text-center">
                                <h3 className="font-display text-2xl font-bold tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-md">
                                    {film.title}
                                </h3>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

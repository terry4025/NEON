"use client";

import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const HERO_SLIDES = [
    {
        id: 1,
        title: "ANORA",
        subtitle: "A NEW COMEDY FROM SEAN BAKER",
        image: "/images/hero_bg.png",
    },
    {
        id: 2,
        title: "LONGLEGS",
        subtitle: "IN THEATERS EVERYWHERE",
        image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2525&auto=format&fit=crop",
    },
    {
        id: 3,
        title: "CUCKOO",
        subtitle: "STARRING HUNTER SCHAFER",
        image: "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?q=80&w=2656&auto=format&fit=crop",
    }
];

export default function HeroCarousel() {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 40 });
    const [selectedIndex, setSelectedIndex] = useState(0);

    const scrollPrev = useCallback(() => {
        if (emblaApi) emblaApi.scrollPrev();
    }, [emblaApi]);

    const scrollNext = useCallback(() => {
        if (emblaApi) emblaApi.scrollNext();
    }, [emblaApi]);

    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        setSelectedIndex(emblaApi.selectedScrollSnap());
    }, [emblaApi, setSelectedIndex]);

    useEffect(() => {
        if (!emblaApi) return;
        onSelect();
        emblaApi.on('select', onSelect);
        emblaApi.on('reInit', onSelect);
    }, [emblaApi, onSelect]);

    // Autoplay
    useEffect(() => {
        if (!emblaApi) return;
        const interval = setInterval(() => {
            emblaApi.scrollNext();
        }, 5000);
        return () => clearInterval(interval);
    }, [emblaApi]);

    return (
        <section className="relative w-full h-screen overflow-hidden group">
            <div className="overflow-hidden w-full h-full" ref={emblaRef}>
                <div className="flex w-full h-full">
                    {HERO_SLIDES.map((slide, index) => (
                        <div key={slide.id} className="relative flex-[0_0_100%] min-w-0 w-full h-full">
                            <Image
                                src={slide.image}
                                alt={slide.title}
                                fill
                                priority={index === 0}
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-black/40" />

                            {/* Content */}
                            {selectedIndex === index && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                                    <motion.p
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.6, delay: 0.2 }}
                                        className="text-white text-lg md:text-2xl font-bold tracking-widest mb-4 uppercase"
                                    >
                                        {slide.subtitle}
                                    </motion.p>
                                    <motion.h2
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                                        className="text-white text-7xl md:text-[10rem] font-display font-bold leading-none tracking-tighter"
                                    >
                                        {slide.title}
                                    </motion.h2>
                                    <motion.button
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ duration: 0.6, delay: 0.6 }}
                                        className="mt-8 px-8 py-4 bg-brand-yellow text-brand-dark font-bold tracking-wider hover:bg-white transition-colors"
                                    >
                                        WATCH TRAILER
                                    </motion.button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Navigation Arrows */}
            <button
                className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all opacity-0 group-hover:opacity-100"
                onClick={scrollPrev}
            >
                &#8592;
            </button>
            <button
                className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all opacity-0 group-hover:opacity-100"
                onClick={scrollNext}
            >
                &#8594;
            </button>

            {/* Progress Bar Container */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-64 h-1 bg-white/20 overflow-hidden">
                <motion.div
                    key={selectedIndex}
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 5, ease: "linear" }}
                    className="h-full bg-brand-yellow"
                />
            </div>
        </section>
    );
}

"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const FILMS = [
    { id: 1, title: "PARASITE", director: "BONG JOON HO", image: "/images/film_grid_1.png" },
    { id: 2, title: "PORTRAIT OF A LADY ON FIRE", director: "CÉLINE SCIAMMA", image: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?q=80&w=2574&auto=format&fit=crop" },
    { id: 3, title: "TRIANGLE OF SADNESS", director: "RUBEN ÖSTLUND", image: "https://images.unsplash.com/photo-1542204637-e67bc7d41e48?q=80&w=2670&auto=format&fit=crop" },
    { id: 4, title: "I, TONYA", director: "CRAIG GILLESPIE", image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=2574&auto=format&fit=crop" },
];

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function FilmGrid() {
    return (
        <section className="w-full bg-brand-dark px-6 py-24 text-white">
            <div className="flex justify-between items-end mb-16">
                <h2 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tighter">
                    In Theaters
                </h2>
                <button className="hidden md:block uppercase tracking-widest text-sm hover:text-brand-yellow transition-colors border-b border-white hover:border-brand-yellow pb-1">
                    View All Films
                </button>
            </div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8"
            >
                {FILMS.map((film) => (
                    <motion.div
                        key={film.id}
                        variants={itemVariants}
                        className="group flex flex-col gap-4"
                    >
                        <Link href={`/films/${film.id}`} className="flex flex-col gap-4 cursor-pointer">
                            <motion.div
                                layoutId={`film-image-${film.id}`}
                                className="relative overflow-hidden aspect-[4/3] bg-neutral-900"
                            >
                                <Image
                                    src={film.image}
                                    alt={film.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                />
                            </motion.div>
                            <div>
                                <h3 className="font-display text-3xl font-bold tracking-tighter group-hover:text-brand-yellow transition-colors">{film.title}</h3>
                                <p className="text-neutral-400 text-sm tracking-widest uppercase mt-1">DIR. {film.director}</p>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}

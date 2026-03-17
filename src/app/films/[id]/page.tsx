import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export const runtime = 'edge';

// 임시 영화 데이터 (FilmGrid.tsx와 동일하게 유지)
const FILMS = [
    { id: 1, title: "PARASITE", director: "BONG JOON HO", image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=2670&auto=format&fit=crop", description: "BONG JOON HO’S FIERCELY COMIC AND DEVASTATING MASTERPIECE ON CLASS DIVIDE." },
    { id: 2, title: "PORTRAIT OF A LADY ON FIRE", director: "CÉLINE SCIAMMA", image: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?q=80&w=2574&auto=format&fit=crop", description: "CÉLINE SCIAMMA’S BREATHTAKING STORY OF ART, DESIRE, AND FORBIDDEN LOVE ON AN ISOLATED ISLAND." },
    { id: 3, title: "TRIANGLE OF SADNESS", director: "RUBEN ÖSTLUND", image: "https://images.unsplash.com/photo-1542204637-e67bc7d41e48?q=80&w=2670&auto=format&fit=crop", description: "RUBEN ÖSTLUND’S WICKED AND WILD SATIRE ON WEALTH, POWER, AND SURVIVAL." },
    { id: 4, title: "I, TONYA", director: "CRAIG GILLESPIE", image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=2574&auto=format&fit=crop", description: "THE DARKLY COMEDIC AND UNFORGETTABLE TRUE STORY OF FIGURE SKATER TONYA HARDING." },
];

export default function FilmDetailPage({ params }: { params: { id: string } }) {
    const film = FILMS.find(f => f.id === parseInt(params.id));

    if (!film) {
        return notFound();
    }

    return (
        <section className="min-h-screen bg-brand-dark pt-24 px-6 md:px-12 text-white flex flex-col items-center">
            <div className="w-full max-w-[1600px] mb-8">
                <Link href="/" className="inline-block uppercase tracking-widest text-sm hover:text-brand-yellow transition-colors border-b border-white hover:border-brand-yellow pb-1">
                    ← Back to Home
                </Link>
            </div>

            <div className="w-full max-w-[1600px] flex flex-col md:flex-row gap-12 md:gap-24">
                <motion.div
                    layoutId={`film-image-${film.id}`}
                    className="w-full md:w-1/2 relative aspect-[4/3] md:aspect-[3/4] overflow-hidden bg-neutral-900"
                >
                    <Image
                        src={film.image}
                        alt={film.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                        priority
                    />
                </motion.div>

                <div className="w-full md:w-1/2 flex flex-col justify-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="font-display text-6xl md:text-8xl lg:text-9xl font-bold uppercase tracking-tighter text-brand-yellow"
                    >
                        {film.title}
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="mt-6 border-t border-neutral-700 pt-6"
                    >
                        <p className="text-neutral-400 text-lg md:text-xl tracking-widest uppercase mb-4">
                            DIR. {film.director}
                        </p>
                        <p className="text-neutral-200 text-xl font-inter leading-relaxed uppercase">
                            {film.description}
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

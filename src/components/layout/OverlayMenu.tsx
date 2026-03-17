"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useUIStore } from "@/store/useUIStore";
import Link from "next/link";
import { X } from "lucide-react";

const NAV_LINKS = [
    { name: "HOME", href: "/" },
    { name: "FILMS", href: "#films" },
    { name: "SHOP", href: "#shop" },
    { name: "ABOUT", href: "#about" },
];

export default function OverlayMenu() {
    const { isMenuOpen, closeMenu } = useUIStore();

    return (
        <AnimatePresence>
            {isMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: "-100%" }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: "-100%" }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="fixed inset-0 z-50 bg-brand-yellow text-brand-dark flex flex-col pt-24 px-8"
                >
                    <button
                        onClick={closeMenu}
                        aria-label="Close Menu"
                        className="absolute top-8 right-8 text-brand-dark hover:scale-110 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black rounded p-2"
                    >
                        <X size={48} strokeWidth={1.5} />
                    </button>

                    <nav aria-label="Overlay Navigation" className="flex flex-col gap-6 mt-12">
                        {NAV_LINKS.map((link, idx) => (
                            <motion.div
                                key={link.name}
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 + idx * 0.1, duration: 0.5 }}
                            >
                                <Link
                                    href={link.href}
                                    onClick={closeMenu}
                                    className="font-display text-6xl md:text-8xl font-bold uppercase tracking-tighter hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-black rounded inline-block"
                                >
                                    {link.name}
                                </Link>
                            </motion.div>
                        ))}
                    </nav>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

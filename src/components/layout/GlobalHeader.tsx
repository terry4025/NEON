"use client";

import Link from "next/link";
import { Search, Heart, User, ShoppingCart, Menu } from "lucide-react";
import { useUIStore } from "@/store/useUIStore";
import OverlayMenu from "./OverlayMenu";

export default function GlobalHeader() {
    const { toggleMenu } = useUIStore();

    return (
        <>
            <header className="fixed top-0 left-0 w-full z-40 px-6 py-6 flex items-center justify-between mix-blend-difference text-white">
                <Link href="/" aria-label="Go to homepage" className="font-display text-4xl font-bold tracking-tighter focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow rounded">
                    NEON
                </Link>

                <nav aria-label="Main Navigation" className="flex items-center gap-6">
                    <div className="hidden md:flex items-center gap-6">
                        <button aria-label="Search" className="hover:text-brand-yellow transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow rounded p-1"><Search size={20} /></button>
                        <button aria-label="Wishlist" className="hover:text-brand-yellow transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow rounded p-1"><Heart size={20} /></button>
                        <button aria-label="User Account" className="hover:text-brand-yellow transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow rounded p-1"><User size={20} /></button>
                        <button aria-label="Shopping Cart" className="hover:text-brand-yellow transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow rounded p-1"><ShoppingCart size={20} /></button>
                    </div>

                    <button
                        onClick={toggleMenu}
                        aria-label="Open Overlay Menu"
                        aria-expanded={false} // Zustand store에서 state를 가져와 처리할 수도 있으나 간단히 둠
                        className="flex items-center gap-2 hover:text-brand-yellow transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow rounded p-1"
                    >
                        <Menu size={32} />
                    </button>
                </nav>
            </header>
            <OverlayMenu />
        </>
    );
}

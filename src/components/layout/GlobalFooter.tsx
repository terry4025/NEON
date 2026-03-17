"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function GlobalFooter() {
    const footerRef = useRef<HTMLElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);

    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger);

        if (footerRef.current && textRef.current) {
            gsap.fromTo(textRef.current,
                { y: 150, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    scrollTrigger: {
                        trigger: footerRef.current,
                        start: "top bottom",
                        end: "bottom bottom",
                        scrub: 1, // 스크롤에 맞춰 1초 지연으로 부드럽게 따라옴
                    }
                }
            );
        }
    }, { scope: footerRef });

    return (
        <footer ref={footerRef} className="w-full bg-brand-dark text-white pt-24 pb-12 px-6 flex flex-col items-center border-t border-neutral-800 overflow-hidden">
            <div className="w-full flex justify-between items-end mb-24 z-10">
                <nav aria-label="Footer Navigation">
                    <ul className="flex flex-col gap-2 text-neutral-400">
                        <li><a href="#" className="hover:text-brand-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow rounded transition-colors inline-block">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-brand-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow rounded transition-colors inline-block">Terms of Service</a></li>
                        <li><a href="#" className="hover:text-brand-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow rounded transition-colors inline-block">Contact</a></li>
                    </ul>
                </nav>
                <div role="group" aria-label="Social Media Links" className="flex gap-4">
                    <button aria-label="Instagram" className="w-10 h-10 rounded-full border border-neutral-600 flex items-center justify-center hover:bg-brand-yellow hover:text-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow transition-all">In</button>
                    <button aria-label="Twitter" className="w-10 h-10 rounded-full border border-neutral-600 flex items-center justify-center hover:bg-brand-yellow hover:text-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow transition-all">Tw</button>
                    <button aria-label="YouTube" className="w-10 h-10 rounded-full border border-neutral-600 flex items-center justify-center hover:bg-brand-yellow hover:text-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow transition-all">Yt</button>
                </div>
            </div>

            {/* Massive Typography Logo */}
            <h1 ref={textRef} className="font-display text-[15vw] leading-none font-bold tracking-tighter text-brand-yellow select-none origin-bottom">
                NEON
            </h1>
            <p className="mt-8 text-neutral-600 text-sm z-10">© {new Date().getFullYear()} NEON RATED, LLC. ALL RIGHTS RESERVED.</p>
        </footer>
    );
}

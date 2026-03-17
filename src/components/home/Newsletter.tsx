"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Newsletter() {
    const containerRef = useRef<HTMLDivElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);

    const [email, setEmail] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [statusMsg, setStatusMsg] = useState("");
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setStatusMsg("");

        try {
            const res = await fetch("/api/newsletter", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            const data = await res.json();

            if (res.ok) {
                setIsSuccess(true);
                setStatusMsg("WELCOME TO NEON.");
                setEmail("");
            } else {
                setIsSuccess(false);
                setStatusMsg(data.message || "Something went wrong.");
            }
        } catch (error) {
            setIsSuccess(false);
            setStatusMsg("Network Error.");
        } finally {
            setIsLoading(false);
        }
    };

    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger);

        if (containerRef.current && bgRef.current) {
            // 배경 페이드 및 스케일 패럴랙스
            gsap.fromTo(bgRef.current,
                { opacity: 0, scale: 1.1 },
                {
                    opacity: 0.3,
                    scale: 1,
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 80%",
                        end: "bottom center",
                        scrub: true,
                    }
                }
            );
        }
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="relative w-full py-40 overflow-hidden bg-brand-dark text-white border-t border-neutral-900 border-b flex items-center justify-center">
            <div ref={bgRef} className="absolute inset-0 z-0 hidden md:block">
                <Image
                    src="/images/newsletter_bg.png"
                    alt="Cinematic background"
                    fill
                    className="object-cover"
                />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative z-10 w-full max-w-3xl px-6 flex flex-col items-center text-center"
            >
                <h2 className="font-display text-5xl md:text-8xl font-bold uppercase tracking-tighter mb-6">
                    Stay in the dark
                </h2>
                <p className="text-neutral-400 mb-10 text-lg md:text-xl font-medium max-w-xl">
                    Sign up to receive the latest news on NEON films, upcoming releases, exclusive merch drops, and more.
                </p>

                <form className="w-full flex flex-col sm:flex-row gap-4" onSubmit={handleSubmit}>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ENTER YOUR EMAIL ADDRESS"
                        disabled={isLoading}
                        className="flex-1 bg-transparent border-b-2 border-white/30 text-white placeholder-white/50 py-4 px-2 focus:outline-none focus:border-brand-yellow transition-colors font-mono uppercase tracking-widest text-sm disabled:opacity-50"
                        required
                    />
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="bg-white text-brand-dark font-display font-bold text-xl uppercase px-8 py-4 hover:bg-brand-yellow transition-colors tracking-tighter disabled:bg-neutral-600 disabled:text-neutral-400"
                    >
                        {isLoading ? "SUBSCRIBING..." : "SUBSCRIBE"}
                    </button>
                </form>

                {statusMsg && (
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`mt-6 font-mono font-medium ${isSuccess ? "text-brand-yellow" : "text-red-500"}`}
                    >
                        {statusMsg}
                    </motion.p>
                )}
            </motion.div>
        </section>
    );
}

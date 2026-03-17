'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Preloader() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // 임시 로딩 시뮬레이션 기간
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2200);
        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    key="preloader"
                    initial={{ opacity: 1 }}
                    exit={{ y: '-100%' }}
                    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
                    className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand-dark text-brand-yellow overflow-hidden origin-top"
                >
                    <div className="overflow-hidden mb-12">
                        <motion.h1
                            initial={{ y: '100%' }}
                            animate={{ y: '0%' }}
                            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
                            className="font-oswald text-6xl md:text-9xl uppercase tracking-tighter"
                        >
                            NEON
                        </motion.h1>
                    </div>
                    <div className="absolute bottom-10 left-10 right-10 md:left-20 md:right-20 h-[1px] bg-brand-dark overflow-hidden">
                        <motion.div
                            initial={{ x: '-100%' }}
                            animate={{ x: '100%' }}
                            transition={{ duration: 2, ease: 'easeInOut' }}
                            className="w-full h-full bg-brand-yellow"
                        />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

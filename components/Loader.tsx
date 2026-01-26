'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader() {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => {
            setCount((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(() => setIsVisible(false), 500); // Wait a bit at 100%
                    return 100;
                }
                // Random increment for "raw" feel
                return Math.min(prev + Math.floor(Math.random() * 10) + 1, 100);
            });
        }, 100);

        return () => clearInterval(interval);
    }, []);

    return (
        <AnimatePresence mode="wait">
            {isVisible && (
                <motion.div
                    key="loader"
                    initial={{ y: 0 }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                    className="fixed inset-0 z-[100] bg-brand-charcoal text-brand-cream flex flex-col items-center justify-center overflow-hidden"
                >
                    <div className="font-display font-bold text-[25vw] leading-none">
                        {count}%
                    </div>
                    <div className="font-mono uppercase tracking-widest mt-4 opacity-50">
                        Loading Vibes
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

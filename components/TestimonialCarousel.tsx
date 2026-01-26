'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';

const TESTIMONIALS = [
    { id: 1, text: "Best vibe in the city. The chaos is the point.", author: "@Alex", rotate: "rotate-2" },
    { id: 2, text: "The espresso hits different when it's loud.", author: "@Sam", rotate: "-rotate-1" },
    { id: 3, text: "Finally a place that doesn't feel like a library.", author: "@Jordan", rotate: "rotate-3" },
    { id: 4, text: "I came for the burger, stayed for the jazz.", author: "@Casey", rotate: "-rotate-2" },
];

export default function TestimonialCarousel() {
    const containerRef = useRef<HTMLDivElement>(null);

    return (
        <section className="py-32 bg-brand-red overflow-hidden relative">
            {/* <div className="absolute inset-0 bg-[url('/noise.png')] opacity-5 pointer-events-none" /> Removed missing asset */}

            <div className="mb-12 text-center">
                <h2 className="font-display font-bold text-6xl text-brand-cream uppercase">The Word<br />On The Street</h2>
            </div>

            <motion.div
                ref={containerRef}
                className="flex cursor-grab active:cursor-grabbing overflow-x-auto no-scrollbar px-10 pb-20 pt-10 gap-8"
                drag="x"
                dragConstraints={{ right: 0, left: -1000 }}
            >
                {TESTIMONIALS.map((t) => (
                    <motion.div
                        key={t.id}
                        className={`min-w-[300px] md:min-w-[400px] bg-white text-brand-charcoal p-8 shadow-xl ${t.rotate} transform transition-transform hover:scale-105 hover:z-10 hover:rotate-0`}
                        style={{
                            clipPath: "polygon(0% 0%, 100% 0%, 100% 98%, 98% 100%, 2% 100%, 0% 98%) border-box", // Subtle cut corners like a receipt
                            backgroundImage: "radial-gradient(#000000 1px, transparent 0)",
                            backgroundSize: "20px 20px"
                        }}
                    >
                        <div className="font-mono text-xs uppercase text-gray-400 mb-6 flex justify-between">
                            <span>RECEIPT #{1020 + t.id}</span>
                            <span>02/26/2026</span>
                        </div>

                        <p className="font-display font-bold text-2xl uppercase leading-tight mb-8">
                            "{t.text}"
                        </p>

                        <div className="font-mono text-sm text-right border-t border-dashed border-gray-300 pt-4">
                            - {t.author}
                        </div>

                        <div className="mt-8 text-center">
                            <span className="font-mono text-xs text-gray-400">***** 5 STARS</span>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}

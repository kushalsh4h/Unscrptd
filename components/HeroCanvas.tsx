'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import clsx from 'clsx';

export default function HeroCanvas() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Logo Animation: Starts huge, scales down to header position
    const logoScale = useTransform(scrollYProgress, [0, 0.8], [15, 1]);
    const logoY = useTransform(scrollYProgress, [0, 0.8], ["0%", "-40%"]);
    const logoOpacity = useTransform(scrollYProgress, [0.8, 0.9], [1, 0]); // Fade out slightly at the end if needed? Or keep it. 
    // actually, let's keep it visible at the top or let it blend into the header. 
    // For now, let's make it arrive at the "standard" header position.

    // Text Overlays Opacity
    const opacity1 = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
    const opacity2 = useTransform(scrollYProgress, [0.25, 0.5], [0, 1]);
    const opacity2Out = useTransform(scrollYProgress, [0.5, 0.55], [1, 0]);
    const opacity3 = useTransform(scrollYProgress, [0.55, 0.75], [0, 1]);
    const opacity3Out = useTransform(scrollYProgress, [0.75, 0.8], [1, 0]);
    const opacity4 = useTransform(scrollYProgress, [0.85, 1], [0, 1]);

    return (
        <div ref={containerRef} className="h-[400vh] relative bg-brand-red">
            <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">

                {/* The Massive Logo */}
                <motion.div
                    style={{ scale: logoScale, y: logoY }}
                    className="z-10 font-display font-bold text-brand-cream tracking-tighter text-[15vw] md:text-[10vw] whitespace-nowrap"
                >
                    UNSCRPTD
                </motion.div>

                {/* Text Overlays */}
                {/* 0-25%: NO SCRIPTS */}
                <motion.div
                    style={{ opacity: opacity1 }}
                    className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none"
                >
                    <h2 className="text-[8vw] font-display text-brand-cream/80 uppercase">No Scripts.</h2>
                </motion.div>

                {/* 25-50%: JUST GOOD FOOD */}
                <motion.div
                    style={{ opacity: opacity2 }}
                    className="absolute inset-0 flex items-center justify-start pl-10 md:pl-32 z-20 pointer-events-none"
                >
                    <motion.h2
                        style={{ opacity: opacity2Out }}
                        className="text-[6vw] font-bold font-display text-brand-gold uppercase text-left leading-none"
                    >
                        Just<br />Good<br />Food.
                    </motion.h2>
                </motion.div>

                {/* 55-75%: UNFILTERED VIBES */}
                <motion.div
                    style={{ opacity: opacity3 }}
                    className="absolute inset-0 flex items-center justify-end pr-10 md:pr-32 z-20 pointer-events-none"
                >
                    <motion.h2
                        style={{ opacity: opacity3Out }}
                        className="text-[6vw] font-bold font-display text-brand-cream italic uppercase text-right leading-none"
                    >
                        And<br />Unfiltered<br />Vibes.
                    </motion.h2>
                </motion.div>

                {/* 85-100%: WELCOME */}
                <motion.div
                    style={{ opacity: opacity4 }}
                    className="absolute bottom-20 w-full text-center z-20"
                >
                    <p className="text-brand-cream font-sans text-xl tracking-widest uppercase">Welcome to</p>
                </motion.div>

            </div>
        </div>
    );
}

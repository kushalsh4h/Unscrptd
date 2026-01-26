'use client';

import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LocationFooter() {
    return (
        <footer className="bg-brand-charcoal text-brand-cream relative z-10">

            {/* Map Placeholder - Stylized */}
            <div className="w-full h-[50vh] bg-stone-900 relative overflow-hidden flex items-center justify-center">
                <iframe
                    src="https://maps.google.com/maps?q=Unscripted+Cafe+Malad+West&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: "grayscale(100%) invert(90%) contrast(1.2)" }}
                    allowFullScreen
                    loading="lazy"
                    className="absolute inset-0 opacity-80 pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal to-transparent pointer-events-none" />

                <div className="relative z-10 flex flex-col items-center pointer-events-none">
                    <div className="w-4 h-4 bg-brand-red rounded-full animate-ping absolute" />
                    <div className="w-4 h-4 bg-brand-red rounded-full relative border-2 border-white" />
                    <span className="mt-4 font-mono text-xs tracking-widest bg-black/50 px-2 py-1 rounded">UNSCRPTD CAFE</span>
                </div>
            </div>

            <div className="container mx-auto py-24 px-6 md:px-12">
                <div className="flex flex-col md:flex-row justify-between items-end border-b border-white/20 pb-20 mb-20">

                    <div className="mb-10 md:mb-0">
                        <h2 className="text-[15vw] md:text-[10vw] font-display font-bold leading-[0.8]">
                            FIND<br />US.
                        </h2>
                    </div>

                    <div className="flex flex-col items-start md:items-end text-left md:text-right gap-8">
                        <address className="not-italic font-sans text-xl md:text-2xl opacity-80">
                            Evershine Nagar, Malad (W)<br />
                            Mumbai, Maharashtra<br />
                            <a href="tel:+918928663227" className="hover:text-brand-gold transition-colors mt-2 block">+91 89286 63227</a>
                        </address>

                        <motion.a
                            href="https://maps.app.goo.gl/kf9pxAZmny5dTvhTA?g_st=ipc"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="group flex items-center gap-4 bg-brand-cream text-brand-red px-8 py-4 rounded-full font-bold text-xl uppercase tracking-wide hover:bg-brand-gold transition-colors"
                        >
                            Get Directions
                            <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </motion.a>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between font-mono text-sm text-white/40 uppercase tracking-widest">
                    <p>© 2026 UNSCRPTD. NO RIGHTS RESERVED.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="https://www.instagram.com/unscrptd.bombay/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
                        <a href="https://www.zomato.com/mumbai/unscrptd-malad-west" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Zomato</a>
                        <a href="https://www.swiggy.com/restaurants/unscrptd-cafe-and-bar-malad-west-mumbai-1276216/dineout" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Swiggy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

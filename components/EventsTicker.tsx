'use client';

import { motion } from 'framer-motion';

const EVENTS = [
    { id: 1, date: "02/14", day: "FRI", title: "Valentines Jazz Trio", time: "8:00 PM" },
    { id: 2, date: "02/16", day: "SUN", title: "Open Mic Night", time: "7:30 PM" },
    { id: 3, date: "02/20", day: "THU", title: "Latte Art Throwdown", time: "6:00 PM" },
];

export default function EventsTicker() {
    return (
        <section className="bg-brand-charcoal text-brand-gold py-20 overflow-hidden border-t-4 border-brand-gold">

            {/* Infinite Marquee */}
            <div className="flex whitespace-nowrap overflow-hidden">
                <motion.div
                    className="flex shrink-0 font-display font-bold text-[8vw] md:text-[6vw] uppercase leading-none"
                    animate={{ x: "-100%" }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
                >
                    <span className="mr-8">ALL DAY CAFE • YOUR LOCAL AT NIGHT • PET FRIENDLY • NOW POURING 12PM - 1AM (TUE-SUN) •</span>
                    <span className="mr-8">ALL DAY CAFE • YOUR LOCAL AT NIGHT • PET FRIENDLY • NOW POURING 12PM - 1AM (TUE-SUN) •</span>
                </motion.div>
                <motion.div
                    className="flex shrink-0 font-display font-bold text-[8vw] md:text-[6vw] uppercase leading-none"
                    animate={{ x: "-100%" }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
                >
                    <span className="mr-8">Open Mic Night • Live Jazz • Latte Art Throwdown •</span>
                    <span className="mr-8">Open Mic Night • Live Jazz • Latte Art Throwdown •</span>
                </motion.div>
            </div>

            {/* Events List */}
            <div className="max-w-4xl mx-auto mt-20 px-4">
                <h3 className="text-brand-cream font-sans uppercase tracking-widest mb-8 border-b border-white/20 pb-2">Upcoming Events</h3>

                <div className="space-y-4">
                    {EVENTS.map((event) => (
                        <div
                            key={event.id}
                            className="group flex flex-col md:flex-row items-baseline md:items-center justify-between p-6 border border-white/10 rounded-2xl hover:bg-white/5 transition-colors cursor-default"
                        >
                            <div className="flex items-baseline gap-6 mb-2 md:mb-0">
                                <span className="font-display font-bold text-4xl text-brand-cream">{event.date}</span>
                                <span className="font-mono text-brand-gold">{event.day}</span>
                            </div>

                            <div className="flex-grow md:text-center">
                                <h4 className="font-display font-bold text-2xl group-hover:translate-x-2 transition-transform">{event.title}</h4>
                            </div>

                            <div className="font-mono text-brand-cream/60">
                                {event.time}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </section>
    );
}

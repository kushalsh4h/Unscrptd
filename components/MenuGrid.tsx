'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import { Coffee, Utensils } from 'lucide-react';

const EATS = [
    { id: 1, name: "Magic Shrooms", price: "₹450", desc: "Fried mushroom patty, creamy mushrooms, truffle aioli, brioche.", span: "md:col-span-2 md:row-span-2", color: "bg-orange-100" },
    { id: 2, name: "Burnt Butter Hummus", price: "₹330", desc: "Silky hummus, nutty caramelized burnt butter, ragi chips.", span: "md:col-span-1 md:row-span-1", color: "bg-yellow-100" },
    { id: 3, name: "Truffle Parm Fries", price: "₹340", desc: "House fries, truffle oil, parmesan snow.", span: "md:col-span-1 md:row-span-2", color: "bg-red-100" },
    { id: 4, name: "The Unscrptd Mousse", price: "₹350", desc: "Callebaut dark chocolate, olive oil, sea salt.", span: "md:col-span-2 md:row-span-1", color: "bg-stone-200" },
];

const SIPS = [
    { id: 5, name: "Unscrptd Picante", price: "₹850", desc: "Spicy tequila, pineapple, pickled jalapeño & lime.", span: "md:col-span-1 md:row-span-2", color: "bg-amber-100" },
    { id: 6, name: "Watermelon Whisper", price: "₹240", desc: "Cool, crisp & herbaceous zero-proof refresher.", span: "md:col-span-2 md:row-span-1", color: "bg-emerald-100" },
    { id: 7, name: "Midnight Brew", price: "₹650", desc: "Bitter, creamy, sweet vodka & coffee concentrate.", span: "md:col-span-1 md:row-span-1", color: "bg-stone-100" },
    { id: 8, name: "Citrus Basilica", price: "₹250", desc: "Vibrant citrusy refresher with a soft herbal twist.", span: "md:col-span-2 md:row-span-2", color: "bg-amber-50" },
];

export default function MenuGrid() {
    const [activeTab, setActiveTab] = useState<'eats' | 'sips'>('eats');

    const items = activeTab === 'eats' ? EATS : SIPS;

    return (
        <section className="py-20 px-4 md:px-10 bg-brand-cream text-brand-red min-h-screen">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <h2 className="text-[12vw] md:text-[6vw] font-display font-bold leading-none">
                        THE<br />MENU
                    </h2>

                    {/* Toggle Switch */}
                    <div className="flex bg-brand-red p-1 rounded-full mt-6 md:mt-0">
                        <button
                            onClick={() => setActiveTab('eats')}
                            className={clsx(
                                "px-8 py-3 rounded-full font-bold transition-all flex items-center gap-2",
                                activeTab === 'eats' ? "bg-brand-cream text-brand-red" : "text-brand-cream hover:bg-white/10"
                            )}
                        >
                            <Utensils size={18} /> Eats
                        </button>
                        <button
                            onClick={() => setActiveTab('sips')}
                            className={clsx(
                                "px-8 py-3 rounded-full font-bold transition-all flex items-center gap-2",
                                activeTab === 'sips' ? "bg-brand-cream text-brand-red" : "text-brand-cream hover:bg-white/10"
                            )}
                        >
                            <Coffee size={18} /> Sips
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[200px] gap-4">
                    <AnimatePresence mode="wait">
                        {items.map((item) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                                transition={{ duration: 0.3 }}
                                whileHover={{ scale: 1.02, rotate: 1 }}
                                className={clsx(
                                    "rounded-3xl p-6 md:p-8 flex flex-col justify-between group relative overflow-hidden",
                                    item.span,
                                    item.color,
                                    "text-brand-charcoal"
                                )}
                            >
                                <div className="z-10">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-display font-bold text-2xl md:text-3xl">{item.name}</h3>
                                        <span className="font-mono font-bold text-xl">{item.price}</span>
                                    </div>
                                    <p className="font-sans text-lg opacity-80">{item.desc}</p>
                                </div>

                                {/* Decorative Circle */}
                                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

            </div>
        </section>
    );
}

"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const universes = [
    {
        title: "Villas d'Exception",
        description: "Élégance et sérénité absolue",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop",
        className: "md:col-span-2 md:row-span-2",
    },
    {
        title: "Appartements Urbains",
        description: "Le luxe au cœur des cités",
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1935&auto=format&fit=crop",
        className: "md:col-span-1 md:row-span-1",
    },
    {
        title: "Bureaux Premium",
        description: "L'excellence professionnelle",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
        className: "md:col-span-1 md:row-span-1",
    },
    {
        title: "Investissement",
        description: "Patrimoine et rentabilité",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
        className: "md:col-span-2 md:row-span-1",
    },
];

export default function Collections() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="font-serif text-4xl md:text-5xl mb-4">Nos Univers</h2>
                    <p className="text-muted-foreground font-light">Explorez nos collections curatées par type de bien.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
                    {universes.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`group relative overflow-hidden rounded-xl bg-slate-100 ${item.className}`}
                        >
                            <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                            <div className="absolute bottom-0 left-0 p-8">
                                <h3 className="text-white font-serif text-2xl mb-1">{item.title}</h3>
                                <p className="text-white/70 text-sm font-light">{item.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

"use client";

import { motion } from "framer-motion";

const STATS = [
    { label: "Années d'expérience", value: "10+" },
    { label: "Biens vendus", value: "500+" },
    { label: "Clients satisfaits", value: "98%" },
    { label: "Dakar & Paris", value: "2 Agences" },
];

export default function AgencyStats() {
    return (
        <section className="bg-white py-20 border-y border-slate-100">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                    {STATS.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="text-center space-y-2"
                        >
                            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 tracking-tighter">
                                {stat.value}
                            </h2>
                            <p className="text-xs lg:text-sm uppercase tracking-widest text-muted-foreground font-medium">
                                {stat.label}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

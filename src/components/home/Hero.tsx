"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
                    alt="Luxury Architecture"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/40" />
            </div>

            {/* Content */}
            <div className="container relative z-10 px-4 text-center text-white">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="max-w-3xl mx-auto"
                >
                    <h1 className="font-serif text-5xl md:text-7xl mb-6 tracking-tight">
                        L'Art de Vivre
                    </h1>
                    <p className="font-sans text-lg md:text-xl mb-10 text-white/80 font-light max-w-xl mx-auto">
                        Découvrez une sélection exclusive de propriétés d'exception dans les lieux les plus prisés du monde.
                    </p>
                    <div className="flex flex-col sm:row items-center justify-center gap-4">
                        <Button size="lg" className="bg-white text-black hover:bg-slate-200 min-w-[200px]">
                            Nos Biens
                        </Button>
                        <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 min-w-[200px]">
                            Nous Contacter
                        </Button>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
            >
                <div className="flex flex-col items-center gap-2">
                    <span className="text-white/50 text-[10px] uppercase tracking-[0.2em] font-sans">Découvrir</span>
                    <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
                </div>
            </motion.div>
        </section>
    );
}

"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AgencyHero() {
    return (
        <section className="relative bg-slate-50 overflow-hidden">
            <div className="container mx-auto px-4 py-20 lg:py-32">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <h1 className="font-serif text-5xl lg:text-7xl leading-[1.1] tracking-tight text-slate-900">
                            Plus qu'une agence, <br />
                            <span className="text-primary italic">un partenaire de vie</span>
                        </h1>
                        <p className="text-lg lg:text-xl text-muted-foreground font-light leading-relaxed max-w-xl">
                            Depuis plus de 10 ans, nous redéfinissons les standards de l'immobilier d'exception.
                            Notre approche combine une expertise locale pointue et une vision internationale
                            pour accompagner nos clients dans leurs projets les plus ambitieux.
                        </p>
                        <p className="text-muted-foreground font-light leading-relaxed max-w-xl">
                            Nous croyons que chaque pierre a une histoire et que chaque demeure est le théâtre
                            d'une vie future. C'est cette conviction qui guide chacune de nos actions.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className="relative h-[400px] lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl"
                    >
                        <Image
                            src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
                            alt="Bureau de l'agence"
                            fill
                            className="object-cover"
                            priority
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, MapPin, Smartphone } from "lucide-react";

const VALUES = [
    {
        title: "Transparence Totale",
        description: "Nous croyons en une communication honnête et sans compromis pour bâtir une confiance durable.",
        icon: Search,
        color: "bg-blue-50 text-blue-600",
    },
    {
        title: "Expertise Locale",
        description: "Une connaissance approfondie des quartiers les plus prestigieux pour vous conseiller au mieux.",
        icon: MapPin,
        color: "bg-amber-50 text-amber-600",
    },
    {
        title: "Innovation Digitale",
        description: "Utilisation des dernières technologies pour valoriser vos biens et optimiser votre recherche.",
        icon: Smartphone,
        color: "bg-emerald-50 text-emerald-600",
    },
];

export default function AgencyValues() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
                    <h2 className="font-serif text-4xl leading-tight">Nos Valeurs Fondamentales</h2>
                    <p className="text-muted-foreground font-light italic">L'excellence au service de vos projets immobiliers.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {VALUES.map((value, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <Card className="h-full border-none shadow-xl shadow-slate-200/50 hover:shadow-2xl transition-all duration-300">
                                <CardHeader className="space-y-6">
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${value.color}`}>
                                        <value.icon className="w-6 h-6" />
                                    </div>
                                    <CardTitle className="font-serif text-xl">{value.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground font-light leading-relaxed">
                                        {value.description}
                                    </p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

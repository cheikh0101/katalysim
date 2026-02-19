"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const TEAM_MEMBERS = [
    {
        name: "Marc-Antoine Dubois",
        role: "Directeur Général",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop",
    },
    {
        name: "Hélène de Saint-Exupéry",
        role: "Responsable Ventes Prestige",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
    },
    {
        name: "Thomas Legrand",
        role: "Expert Immobilier Senior",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop",
    },
    {
        name: "Sofia Diallo",
        role: "Conseillère en Investissement",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop",
    },
];

export default function TeamSection() {
    return (
        <section className="py-24 bg-slate-50">
            <div className="container mx-auto px-4">
                <div className="max-w-2xl mb-16 space-y-4">
                    <h2 className="font-serif text-4xl lg:text-5xl leading-tight">Nos Experts à votre service</h2>
                    <p className="text-muted-foreground text-lg font-light leading-relaxed">
                        Une équipe passionnée et dédiée à l'excellence immobilière.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {TEAM_MEMBERS.map((member, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group"
                        >
                            <div className="relative aspect-[3/4] mb-6 overflow-hidden rounded-2xl">
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                                    <Button size="icon" variant="secondary" className="rounded-full w-10 h-10 border-none">
                                        <Linkedin className="w-4 h-4" />
                                    </Button>
                                    <Button size="icon" variant="secondary" className="rounded-full w-10 h-10 border-none">
                                        <Mail className="w-4 h-4" />
                                    </Button>
                                </div>
                            </div>
                            <div className="space-y-1">
                                <h3 className="font-serif text-xl group-hover:text-primary transition-colors duration-300">{member.name}</h3>
                                <p className="text-sm text-muted-foreground font-light uppercase tracking-wider">{member.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

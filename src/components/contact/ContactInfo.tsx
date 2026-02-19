"use client";

import { MapPin, Phone, Mail, Clock } from "lucide-react";
import PropertyMap from "@/components/properties/PropertyMap";

export default function ContactInfo() {
    const contactDetails = [
        {
            icon: MapPin,
            label: "Notre Adresse",
            value: "123 Avenue Leopold Sedar Senghor, Dakar, Sénégal",
            href: "https://maps.google.com/?q=Dakar+Senegal",
        },
        {
            icon: Phone,
            label: "Téléphone",
            value: "+221 33 824 56 78",
            href: "tel:+221338245678",
        },
        {
            icon: Mail,
            label: "Email",
            value: "contact@agence-prestige.sn",
            href: "mailto:contact@agence-prestige.sn",
        },
        {
            icon: Clock,
            label: "Horaires d'ouverture",
            value: "Lun - Ven : 09h00 - 18h00",
            href: null,
        },
    ];

    return (
        <div className="space-y-12">
            <div className="space-y-8">
                {contactDetails.map((item, index) => (
                    <div key={index} className="flex gap-4 group">
                        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-300">
                            <item.icon className="w-5 h-5 text-primary/60 group-hover:text-primary transition-colors duration-300" />
                        </div>
                        <div className="space-y-1 pt-1">
                            <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">{item.label}</p>
                            {item.href ? (
                                <a
                                    href={item.href}
                                    target={item.href.startsWith('http') ? "_blank" : undefined}
                                    rel={item.href.startsWith('http') ? "noopener noreferrer" : undefined}
                                    className="text-lg font-serif hover:text-primary transition-colors duration-300 block"
                                >
                                    {item.value}
                                </a>
                            ) : (
                                <p className="text-lg font-serif">{item.value}</p>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <div className="space-y-4">
                <h3 className="font-serif text-2xl">Où nous trouver</h3>
                <PropertyMap location="Avenue Leopold Sedar Senghor, Dakar, Senegal" />
            </div>
        </div>
    );
}

import { PROPERTIES } from "@/lib/properties-data";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    ChevronLeft,
    MapPin,
    Bed,
    Bath,
    Square,
    Calendar,
    CheckCircle2
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import PropertyMap from "@/components/properties/PropertyMap";
import AgentContactCard from "@/components/properties/AgentContactCard";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function PropertyDetailPage({ params }: PageProps) {
    const { id } = await params;
    const property = PROPERTIES.find((p) => p.id === id);

    if (!property) {
        notFound();
    }

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("fr-FR", {
            style: "currency",
            currency: "EUR",
            maximumFractionDigits: 0,
        }).format(price);
    };

    return (
        <div className="flex min-h-screen flex-col bg-white">
            <Navbar />

            <main className="flex-grow pt-32 pb-24">
                <div className="container mx-auto px-4">
                    {/* Header */}
                    <div className="mb-10">
                        <Button variant="ghost" size="sm" asChild className="mb-6 -ml-2 text-muted-foreground hover:text-primary transition-colors">
                            <Link href="/acheter" className="flex items-center gap-2">
                                <ChevronLeft className="w-4 h-4" />
                                Dernières annonces
                            </Link>
                        </Button>

                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <Badge variant="outline" className="uppercase tracking-widest text-[10px] font-medium border-slate-200">
                                        {property.type}
                                    </Badge>
                                    <Badge className="uppercase tracking-widest text-[10px] font-medium bg-slate-900">
                                        En vente
                                    </Badge>
                                    {property.exclusive && (
                                        <Badge className="uppercase tracking-widest text-[10px] font-medium bg-primary/10 text-primary border-none">
                                            Exclusif
                                        </Badge>
                                    )}
                                </div>
                                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-tight">{property.title}</h1>
                                <div className="flex items-center gap-2 text-muted-foreground font-light">
                                    <MapPin className="w-4 h-4 text-primary" />
                                    <span>{property.location}</span>
                                </div>
                            </div>

                            <div className="text-left md:text-right pb-1">
                                <p className="text-3xl md:text-4xl font-serif text-primary mb-1">{formatPrice(property.price)}</p>
                                <p className="text-sm text-muted-foreground font-light italic">Frais d'agence inclus</p>
                            </div>
                        </div>
                    </div>

                    {/* Bento Gallery */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[400px] md:h-[600px] mb-16 overflow-hidden rounded-2xl">
                        <div className="md:col-span-2 relative h-full">
                            <Image
                                src={property.image}
                                alt={property.title}
                                fill
                                className="object-cover hover:scale-105 transition-transform duration-700"
                                priority
                            />
                        </div>
                        <div className="hidden md:flex flex-col gap-4 md:col-span-1">
                            <div className="relative h-1/2 overflow-hidden">
                                <Image
                                    src="https://images.unsplash.com/photo-1600566752355-35099ddf884a?q=80&w=1000&auto=format&fit=crop"
                                    alt="Interior 1"
                                    fill
                                    className="object-cover hover:scale-110 transition-transform duration-700"
                                />
                            </div>
                            <div className="relative h-1/2 overflow-hidden">
                                <Image
                                    src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1000&auto=format&fit=crop"
                                    alt="Interior 2"
                                    fill
                                    className="object-cover hover:scale-110 transition-transform duration-700"
                                />
                            </div>
                        </div>
                        <div className="hidden md:flex flex-col gap-4 md:col-span-1">
                            <div className="relative h-1/2 overflow-hidden">
                                <Image
                                    src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1000&auto=format&fit=crop"
                                    alt="Interior 3"
                                    fill
                                    className="object-cover hover:scale-110 transition-transform duration-700"
                                />
                            </div>
                            <div className="relative h-1/2 overflow-hidden">
                                <Image
                                    src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1000&auto=format&fit=crop"
                                    alt="Interior 4"
                                    fill
                                    className="object-cover hover:scale-110 transition-transform duration-700"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                        <div className="lg:col-span-2 space-y-16">
                            {/* Description */}
                            <section className="space-y-6">
                                <h2 className="font-serif text-3xl pb-2 border-b border-slate-100">À propos de ce bien</h2>
                                <div className="prose prose-slate max-w-none text-muted-foreground font-light leading-relaxed">
                                    <p>
                                        Situé au cœur d'un environnement privilégié, ce bien d'exception offre des prestations haut de gamme et un raffinement rare.
                                        Chaque espace a été conçu pour optimiser la lumière naturelle et offrir une expérience de vie incomparable.
                                    </p>
                                    <p>
                                        Les matériaux nobles tels que le bois massif, la pierre naturelle et le verre se marient harmonieusement pour créer une atmosphère
                                        contemporaine et chaleureuse. Les volumes généreux et la fluidité de circulation confèrent à cette propriété un caractère unique
                                        sur le marché actuel.
                                    </p>
                                </div>

                                {/* Stats Grid */}
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 py-8 border-y border-slate-50">
                                    <div className="flex flex-col items-center gap-2 text-center">
                                        <Square className="w-5 h-5 text-primary/60" />
                                        <span className="text-sm font-medium">{property.surface} m²</span>
                                        <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-light">Surface</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-2 text-center">
                                        <Bed className="w-5 h-5 text-primary/60" />
                                        <span className="text-sm font-medium">{property.beds > 0 ? property.beds : 'N/A'}</span>
                                        <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-light font-sans">Chambres</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-2 text-center">
                                        <Bath className="w-5 h-5 text-primary/60" />
                                        <span className="text-sm font-medium">{property.baths}</span>
                                        <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-light">Salles de bain</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-2 text-center">
                                        <Calendar className="w-5 h-5 text-primary/60" />
                                        <span className="text-sm font-medium">2021</span>
                                        <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-light">Construction</span>
                                    </div>
                                </div>
                            </section>

                            {/* Features */}
                            <section className="space-y-6">
                                <h2 className="font-serif text-3xl pb-2 border-b border-slate-100">Équipements & Prestations</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-12">
                                    {property.features.concat(["Système de sécurité", "Domotique intégrée", "Climatisation réversible", "Garage triple"]).map((feature, index) => (
                                        <div key={index} className="flex items-center gap-3 text-muted-foreground font-light">
                                            <CheckCircle2 className="w-4 h-4 text-primary/40 flex-shrink-0" />
                                            <span className="text-sm">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Map */}
                            <section className="space-y-6">
                                <h2 className="font-serif text-3xl pb-2 border-b border-slate-100">Localisation</h2>
                                <PropertyMap location={property.location} />
                            </section>
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-1">
                            <AgentContactCard />
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

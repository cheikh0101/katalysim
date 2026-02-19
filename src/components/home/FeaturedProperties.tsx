import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bed, Bath, Square, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const featuredProperties = [
    {
        id: 1,
        title: "Villa Méditerranée",
        location: "Saint-Tropez, France",
        price: "4 250 000 €",
        image: "https://images.unsplash.com/photo-1613977257363-707ba934320b?q=80&w=2070&auto=format&fit=crop",
        beds: 5,
        baths: 4,
        sqft: 320,
        exclusive: true,
    },
    {
        id: 2,
        title: "Penthouses Horizon",
        location: "Dubaï, UAE",
        price: "1 890 000 €",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070&auto=format&fit=crop",
        beds: 3,
        baths: 3,
        sqft: 210,
        exclusive: false,
    },
    {
        id: 3,
        title: "Château de Chêne",
        location: "Genève, Suisse",
        price: "7 400 000 €",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop",
        beds: 8,
        baths: 7,
        sqft: 850,
        exclusive: true,
    },
];

export default function FeaturedProperties() {
    return (
        <section className="py-24 bg-slate-50">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:row items-center justify-between gap-6 mb-16">
                    <div>
                        <h2 className="font-serif text-4xl md:text-5xl mb-4 text-center md:text-left">Opportunités du moment</h2>
                        <p className="text-muted-foreground font-light text-center md:text-left">Une sélection rigoureuse de nos biens les plus prestigieux.</p>
                    </div>
                    <Button variant="outline" size="lg" asChild>
                        <Link href="/acheter">Voir tous les biens</Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {featuredProperties.map((property) => (
                        <Card key={property.id} className="overflow-hidden border-none shadow-xl hover:shadow-2xl transition-shadow duration-300 bg-white">
                            <CardHeader className="p-0 relative h-72">
                                <Image
                                    src={property.image}
                                    alt={property.title}
                                    fill
                                    className="object-cover"
                                />
                                {property.exclusive && (
                                    <Badge className="absolute top-4 left-4 bg-black/80 text-white border-none backdrop-blur-sm">
                                        Exclusif
                                    </Badge>
                                )}
                            </CardHeader>
                            <CardContent className="p-6">
                                <div className="flex items-center gap-1 text-muted-foreground text-xs mb-3">
                                    <MapPin className="w-3 h-3" />
                                    <span>{property.location}</span>
                                </div>
                                <h3 className="font-serif text-2xl mb-2">{property.title}</h3>
                                <p className="text-primary font-medium text-lg mb-6">{property.price}</p>

                                <div className="grid grid-cols-3 gap-4 py-4 border-t border-slate-100 italic">
                                    <div className="flex flex-col items-center gap-1 text-muted-foreground">
                                        <Bed className="w-4 h-4" />
                                        <span className="text-[10px] uppercase tracking-wider">{property.beds} Lits</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-1 text-muted-foreground border-x border-slate-100">
                                        <Bath className="w-4 h-4" />
                                        <span className="text-[10px] uppercase tracking-wider">{property.baths} Bains</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-1 text-muted-foreground">
                                        <Square className="w-4 h-4" />
                                        <span className="text-[10px] uppercase tracking-wider">{property.sqft} m²</span>
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter className="p-6 pt-0">
                                <Button className="w-full">Consulter le dossier</Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}

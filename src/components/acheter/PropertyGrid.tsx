"use client";

import { useState, useMemo } from "react";
import { PROPERTIES, Property } from "@/lib/properties-data";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bed, Bath, Square, MapPin, SlidersHorizontal, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Filters, { FilterState } from "./Filters";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export default function PropertyGrid() {
    const [filters, setFilters] = useState<FilterState>({
        search: "",
        type: "all",
        maxPrice: 10000000,
    });

    const filteredProperties = useMemo(() => {
        return PROPERTIES.filter((property) => {
            const matchesSearch =
                property.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                property.location.toLowerCase().includes(filters.search.toLowerCase());
            const matchesType = filters.type === "all" || property.type === filters.type;
            const matchesPrice = property.price <= filters.maxPrice;

            return matchesSearch && matchesType && matchesPrice;
        });
    }, [filters]);

    const clearFilters = () => {
        setFilters({
            search: "",
            type: "all",
            maxPrice: 10000000,
        });
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("fr-FR", {
            style: "currency",
            currency: "EUR",
            maximumFractionDigits: 0,
        }).format(price);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block space-y-8 sticky top-24 h-fit">
                <div className="pb-6 border-b border-slate-100">
                    <h2 className="font-serif text-2xl">Filtres</h2>
                </div>
                <Filters filters={filters} setFilters={setFilters} onClear={clearFilters} />
            </aside>

            {/* Main Content */}
            <div className="lg:col-span-3 space-y-8">
                {/* Mobile Filter Trigger */}
                <div className="lg:hidden flex justify-between items-center bg-slate-50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">
                        {filteredProperties.length} biens trouvés
                    </p>
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="outline" size="sm" className="gap-2">
                                <SlidersHorizontal className="w-4 h-4" />
                                Filtrer
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="w-[300px]">
                            <SheetHeader className="mb-8">
                                <SheetTitle className="font-serif text-2xl">Filtres</SheetTitle>
                            </SheetHeader>
                            <Filters filters={filters} setFilters={setFilters} onClear={clearFilters} />
                        </SheetContent>
                    </Sheet>
                </div>

                {/* Results Info (Desktop) */}
                <div className="hidden lg:flex justify-between items-center pb-6 border-b border-slate-100">
                    <p className="text-sm text-muted-foreground font-light italic">
                        Affichage de {filteredProperties.length} sur {PROPERTIES.length} propriétés d'exception
                    </p>
                </div>

                {/* Property Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filteredProperties.length > 0 ? (
                            filteredProperties.map((property) => (
                                <motion.div
                                    key={property.id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.4 }}
                                >
                                    <Card className="overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-300 bg-white group h-full flex flex-col">
                                        <CardHeader className="p-0 relative h-64 overflow-hidden">
                                            <Image
                                                src={property.image}
                                                alt={property.title}
                                                fill
                                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                                            />
                                            {property.exclusive && (
                                                <Badge className="absolute top-4 left-4 bg-black/80 text-white border-none backdrop-blur-sm">
                                                    Exclusif
                                                </Badge>
                                            )}
                                        </CardHeader>
                                        <CardContent className="p-6 flex-grow">
                                            <div className="flex items-center gap-1 text-muted-foreground text-xs mb-3 font-light">
                                                <MapPin className="w-3 h-3" />
                                                <span>{property.location}</span>
                                            </div>
                                            <h3 className="font-serif text-xl mb-2">{property.title}</h3>
                                            <p className="text-primary font-medium text-lg mb-6">{formatPrice(property.price)}</p>

                                            <div className="grid grid-cols-3 gap-4 py-4 border-t border-slate-50 italic">
                                                <div className="flex flex-col items-center gap-1 text-muted-foreground">
                                                    <Bed className="w-4 h-4" />
                                                    <span className="text-[10px] uppercase tracking-wider">{property.beds > 0 ? property.beds : 'N/A'}</span>
                                                </div>
                                                <div className="flex flex-col items-center gap-1 text-muted-foreground border-x border-slate-50">
                                                    <Bath className="w-4 h-4" />
                                                    <span className="text-[10px] uppercase tracking-wider">{property.baths}</span>
                                                </div>
                                                <div className="flex flex-col items-center gap-1 text-muted-foreground">
                                                    <Square className="w-4 h-4" />
                                                    <span className="text-[10px] uppercase tracking-wider">{property.surface} m²</span>
                                                </div>
                                            </div>
                                        </CardContent>
                                        <CardFooter className="p-6 pt-0 mt-auto">
                                            <Button className="w-full" asChild>
                                                <Link href={`/acheter/${property.id}`}>Découvrir le bien</Link>
                                            </Button>
                                        </CardFooter>
                                    </Card>
                                </motion.div>
                            ))
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="col-span-full py-20 text-center space-y-4"
                            >
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-50 mb-4">
                                    <Search className="w-6 h-6 text-muted-foreground" />
                                </div>
                                <h3 className="font-serif text-2xl">Aucun bien ne correspond à vos critères</h3>
                                <p className="text-muted-foreground max-w-sm mx-auto font-light">
                                    Affinez votre recherche ou réinitialisez les filtres pour découvrir d'autres opportunités.
                                </p>
                                <Button variant="outline" onClick={clearFilters} className="mt-8">
                                    Réinitialiser les filtres
                                </Button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}

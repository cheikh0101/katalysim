"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Search, X } from "lucide-react";

export interface FilterState {
    search: string;
    type: string;
    maxPrice: number;
}

interface FiltersProps {
    filters: FilterState;
    setFilters: (filters: FilterState) => void;
    onClear: () => void;
}

export default function Filters({ filters, setFilters, onClear }: FiltersProps) {
    const formatPrice = (value: number) => {
        return new Intl.NumberFormat("fr-FR", {
            style: "currency",
            currency: "EUR",
            maximumFractionDigits: 0,
        }).format(value);
    };

    return (
        <div className="space-y-8">
            {/* Search */}
            <div className="space-y-2">
                <Label htmlFor="search" className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Recherche</Label>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                        id="search"
                        placeholder="Ville, mot-clé..."
                        className="pl-10"
                        value={filters.search}
                        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                    />
                </div>
            </div>

            {/* Type */}
            <div className="space-y-2">
                <Label className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Type de bien</Label>
                <Select
                    value={filters.type}
                    onValueChange={(value) => setFilters({ ...filters, type: value })}
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Tous les types" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">Tous les types</SelectItem>
                        <SelectItem value="villa">Villas</SelectItem>
                        <SelectItem value="appartement">Appartements</SelectItem>
                        <SelectItem value="bureau">Bureaux</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {/* Price Range */}
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Budget Max</Label>
                    <span className="text-sm font-serif italic text-primary">{formatPrice(filters.maxPrice)}</span>
                </div>
                <Slider
                    defaultValue={[filters.maxPrice]}
                    max={10000000}
                    step={100000}
                    value={[filters.maxPrice]}
                    onValueChange={(value) => setFilters({ ...filters, maxPrice: value[0] })}
                    className="py-4"
                />
                <div className="flex justify-between text-[10px] text-muted-foreground uppercase tracking-widest">
                    <span>0€</span>
                    <span>10M€</span>
                </div>
            </div>

            {/* Clear Filters */}
            <Button
                variant="ghost"
                size="sm"
                onClick={onClear}
                className="w-full text-xs text-muted-foreground hover:text-primary transition-colors flex items-center justify-center gap-2"
            >
                <X className="w-3 h-3" />
                Réinitialiser les filtres
            </Button>
        </div>
    );
}

export type PropertyType = 'villa' | 'appartement' | 'bureau';

export interface Property {
    id: string;
    title: string;
    price: number;
    location: string;
    type: PropertyType;
    surface: number;
    beds: number;
    baths: number;
    image: string;
    features: string[];
    exclusive?: boolean;
}

export const PROPERTIES: Property[] = [
    {
        id: "1",
        title: "Villa Méditerranée",
        price: 4250000,
        location: "Saint-Tropez, France",
        type: "villa",
        surface: 320,
        beds: 5,
        baths: 4,
        image: "https://images.unsplash.com/photo-1613977257363-707ba934320b?q=80&w=2070&auto=format&fit=crop",
        features: ["Piscine à débordement", "Vue mer", "Domotique"],
        exclusive: true,
    },
    {
        id: "2",
        title: "Penthouse Horizon",
        price: 1890000,
        location: "Dubaï, UAE",
        type: "appartement",
        surface: 210,
        beds: 3,
        baths: 3,
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070&auto=format&fit=crop",
        features: ["Terrasse panoramique", "Spa privé", "Conciergerie"],
    },
    {
        id: "3",
        title: "Château de Chêne",
        price: 7400000,
        location: "Genève, Suisse",
        type: "villa",
        surface: 850,
        beds: 8,
        baths: 7,
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop",
        features: ["Parc privé", "Cave à vin", "Héliport"],
        exclusive: true,
    },
    {
        id: "4",
        title: "Bureaux Skyview",
        price: 3500000,
        location: "La Défense, Paris",
        type: "bureau",
        surface: 450,
        beds: 0,
        baths: 2,
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
        features: ["Certifié HQE", "Open space modulable", "Parking"],
    },
    {
        id: "5",
        title: "Appartement Haussmannien",
        price: 2100000,
        location: "Paris VIII, France",
        type: "appartement",
        surface: 145,
        beds: 3,
        baths: 2,
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=2080&auto=format&fit=crop",
        features: ["Parquet point de Hongrie", "Moulures", "Cheminée"],
    },
    {
        id: "6",
        title: "Villa Contemporaine",
        price: 2850000,
        location: "Marrakech, Maroc",
        type: "villa",
        surface: 400,
        beds: 4,
        baths: 5,
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop",
        features: ["Jardin paysager", "Piscine chauffée", "Pool house"],
    },
    {
        id: "7",
        title: "Loft Industriel",
        price: 950000,
        location: "Berlin, Allemagne",
        type: "appartement",
        surface: 180,
        beds: 2,
        baths: 2,
        image: "https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=2070&auto=format&fit=crop",
        features: ["Hauteur sous plafond", "Briques apparentes", "Toit-terrasse"],
    },
    {
        id: "8",
        title: "Espace Coworking Luxe",
        price: 1200000,
        location: "Singapour",
        type: "bureau",
        surface: 300,
        beds: 0,
        baths: 3,
        image: "https://images.unsplash.com/photo-1562654501-a0ccc0af3fb1?q=80&w=2064&auto=format&fit=crop",
        features: ["Design biophilique", "Salles de conférence", "Bar lounge"],
    },
    {
        id: "9",
        title: "Villa sur l'Eau",
        price: 5900000,
        location: "Maldives",
        type: "villa",
        surface: 250,
        beds: 2,
        baths: 2,
        image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?q=80&w=2073&auto=format&fit=crop",
        features: ["Accès direct lagon", "Plancher de verre", "Majordome 24h"],
        exclusive: true,
    },
    {
        id: "10",
        title: "Appartement Minimaliste",
        price: 1450000,
        location: "Tokyo, Japon",
        type: "appartement",
        surface: 90,
        beds: 1,
        baths: 1,
        image: "https://images.unsplash.com/photo-1505691938895-1758d7eaa511?q=80&w=2070&auto=format&fit=crop",
        features: ["Vue mont Fuji", "Zen garden", "Technologie japonaise"],
    },
];

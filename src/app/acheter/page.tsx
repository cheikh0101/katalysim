import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PropertyGrid from "@/components/acheter/PropertyGrid";

export default function AcheterPage() {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-grow pt-32 pb-24">
                <div className="container mx-auto px-4">
                    <div className="mb-16">
                        <h1 className="font-serif text-5xl md:text-6xl mb-6 tracking-tight">Notre Collection</h1>
                        <p className="text-muted-foreground text-lg font-light max-w-2xl leading-relaxed">
                            Explorez notre sélection exclusive de propriétés d'exception.
                            De la villa méditerranéenne au penthouse urbain, découvrez l'excellence immobilière.
                        </p>
                    </div>

                    <PropertyGrid />
                </div>
            </main>
            <Footer />
        </div>
    );
}

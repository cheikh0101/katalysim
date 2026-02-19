import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactForm from "@/components/contact/ContactForm";

export default function ContactPage() {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-grow pt-32 pb-24 bg-slate-50/30">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center mb-16 space-y-4">
                        <h1 className="font-serif text-5xl md:text-6xl tracking-tight">Parlons de votre projet</h1>
                        <p className="text-muted-foreground text-lg font-light max-w-2xl mx-auto">
                            Que vous cherchiez la perle rare ou que vous souhaitiez valoriser votre patrimoine,
                            notre équipe d'experts est à votre entière disposition.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                        {/* Information Column */}
                        <div className="space-y-12">
                            <div className="space-y-6">
                                <h2 className="font-serif text-3xl">Coordonnées</h2>
                                <p className="text-muted-foreground font-light leading-relaxed">
                                    Venez nous rencontrer dans nos bureaux ou contactez-nous par
                                    téléphone pour une première estimation gratuite.
                                </p>
                            </div>
                            <ContactInfo />
                        </div>

                        {/* Form Column */}
                        <div>
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

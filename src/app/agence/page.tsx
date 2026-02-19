import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AgencyHero from "@/components/agence/AgencyHero";
import AgencyStats from "@/components/agence/AgencyStats";
import AgencyValues from "@/components/agence/AgencyValues";
import TeamSection from "@/components/agence/TeamSection";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AgencePage() {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-grow pt-20">
                <AgencyHero />
                <AgencyStats />
                <AgencyValues />
                <TeamSection />

                {/* Bottom CTA */}
                <section className="py-24 bg-white">
                    <div className="container mx-auto px-4">
                        <div className="max-w-4xl mx-auto text-center space-y-8 bg-slate-900 text-white p-12 md:p-20 rounded-[40px] relative overflow-hidden shadow-2xl">
                            <div className="relative z-10 space-y-6">
                                <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight">
                                    Prêt à concrétiser <br className="hidden md:block" /> votre projet ?
                                </h2>
                                <p className="text-slate-400 text-lg md:text-xl font-light max-w-2xl mx-auto">
                                    Que vous souhaitiez vendre, acheter ou investir, nos experts sont là pour vous accompagner à chaque étape du chemin.
                                </p>
                                <div className="pt-4">
                                    <Button size="lg" className="h-14 px-10 rounded-full text-lg font-light tracking-wide bg-white text-slate-900 hover:bg-slate-100 border-none" asChild>
                                        <Link href="/contact">Contactez-nous aujourd'hui</Link>
                                    </Button>
                                </div>
                            </div>

                            {/* Abstract Background Decoration */}
                            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-primary/20 rounded-full blur-[100px]" />
                            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-slate-800/40 rounded-full blur-[100px]" />
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}

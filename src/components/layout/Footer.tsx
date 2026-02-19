import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
    return (
        <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="font-serif text-2xl text-white mb-6 block">
                            AGENCE
                        </Link>
                        <p className="max-w-xs text-sm leading-relaxed text-slate-500">
                            Spécialiste de l'immobilier de prestige, nous vous accompagnons dans vos projets les plus exclusifs partout dans le monde.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-medium mb-6">Liens rapides</h4>
                        <ul className="space-y-4 text-sm">
                            <li><Link href="/acheter" className="hover:text-white transition-colors">Propriétés</Link></li>
                            <li><Link href="/agence" className="hover:text-white transition-colors">L'Agence</Link></li>
                            <li><Link href="/investir" className="hover:text-white transition-colors">Investissement</Link></li>
                            <li><Link href="/contact" className="hover:text-white transition-colors">Nous contacter</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-medium mb-6">Contact</h4>
                        <ul className="space-y-4 text-sm">
                            <li>contact@agence.com</li>
                            <li>+33 1 23 45 67 89</li>
                            <li>8 Avenue de l'Opéra, Paris</li>
                        </ul>
                    </div>
                </div>

                <Separator className="bg-slate-900 mb-8" />

                <div className="flex flex-col md:row items-center justify-between gap-4 text-xs font-medium tracking-wide">
                    <p>© {new Date().getFullYear()} AGENCE. Tous droits réservés.</p>
                    <div className="flex space-x-6">
                        <Link href="/mentions-legales" className="hover:text-white transition-colors">Mentions Légales</Link>
                        <Link href="/cookies" className="hover:text-white transition-colors">Politique de Cookies</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

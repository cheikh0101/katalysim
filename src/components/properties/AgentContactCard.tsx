"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MessageCircle } from "lucide-react";
import Link from "next/link";

export default function AgentContactCard() {
    return (
        <Card className="shadow-lg border-none sticky top-24">
            <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-6">
                <div className="h-16 w-16 rounded-full overflow-hidden outline outline-offset-2 outline-slate-100 flex-shrink-0">
                    <img
                        src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop"
                        alt="Jean-Christophe Meyer"
                        className="h-full w-full object-cover"
                    />
                </div>
                <div className="flex flex-col">
                    <CardTitle className="font-serif text-lg">Jean-Christophe Meyer</CardTitle>
                    <p className="text-sm text-muted-foreground font-light">Expert Immobilier Senior</p>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <Button className="w-full justify-start gap-3 h-12" variant="outline" asChild>
                    <a href="tel:+33123456789">
                        <Phone className="w-4 h-4" />
                        01 23 45 67 89
                    </a>
                </Button>
                <Button className="w-full justify-start gap-3 h-12" variant="outline" asChild>
                    <a href="mailto:jc.meyer@agence.com">
                        <Mail className="w-4 h-4" />
                        Envoyer un message
                    </a>
                </Button>
                <Button className="w-full justify-start gap-3 h-12 bg-[#25D366] hover:bg-[#20ba59] text-white border-none" asChild>
                    <a href="https://wa.me/33123456789" target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="w-4 h-4 fill-current" />
                        WhatsApp
                    </a>
                </Button>
            </CardContent>
        </Card>
    );
}

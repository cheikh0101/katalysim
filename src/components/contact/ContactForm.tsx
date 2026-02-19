"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Send } from "lucide-react";

const formSchema = z.object({
    nom: z.string().min(2, {
        message: "Le nom doit contenir au moins 2 caractères.",
    }),
    email: z.string().email({
        message: "Veuillez entrer une adresse email valide.",
    }),
    telephone: z.string().optional().refine((val) => !val || val.length >= 8, {
        message: "Le numéro de téléphone est trop court.",
    }),
    sujet: z.string().min(1, {
        message: "Veuillez sélectionner un sujet.",
    }),
    message: z.string().min(10, {
        message: "Le message doit contenir au moins 10 caractères.",
    }),
});

export default function ContactForm() {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            nom: "",
            email: "",
            telephone: "",
            sujet: "",
            message: "",
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values);
        toast.success("Message envoyé !", {
            description: "Nous vous recontacterons sous 24h.",
        });
        form.reset();
    }

    return (
        <div className="bg-white p-8 md:p-12 rounded-[32px] shadow-2xl shadow-slate-200/50 border border-slate-50 relative overflow-hidden">
            <div className="relative z-10">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormField
                                control={form.control}
                                name="nom"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Nom Complet</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Votre nom" className="h-12 bg-slate-50/50 border-slate-100 focus:bg-white transition-all" {...field} />
                                        </FormControl>
                                        <FormMessage className="text-[10px]" />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Email</FormLabel>
                                        <FormControl>
                                            <Input placeholder="votre@email.com" className="h-12 bg-slate-50/50 border-slate-100 focus:bg-white transition-all" {...field} />
                                        </FormControl>
                                        <FormMessage className="text-[10px]" />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormField
                                control={form.control}
                                name="telephone"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Téléphone (Optionnel)</FormLabel>
                                        <FormControl>
                                            <Input placeholder="+221 XX XXX XX XX" className="h-12 bg-slate-50/50 border-slate-100 focus:bg-white transition-all" {...field} />
                                        </FormControl>
                                        <FormMessage className="text-[10px]" />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="sujet"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Sujet</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                                            <FormControl>
                                                <SelectTrigger className="h-12 bg-slate-50/50 border-slate-100 focus:bg-white transition-all">
                                                    <SelectValue placeholder="Sélectionnez un sujet" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="achat">Projet d'Achat</SelectItem>
                                                <SelectItem value="vente">Projet de Vente</SelectItem>
                                                <SelectItem value="estimation">Demande d'Estimation</SelectItem>
                                                <SelectItem value="autre">Autre demande</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage className="text-[10px]" />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <FormField
                            control={form.control}
                            name="message"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Votre Message</FormLabel>
                                    <FormControl>
                                        <Textarea
                                            placeholder="Décrivez votre projet en quelques lignes..."
                                            className="min-h-[150px] bg-slate-50/50 border-slate-100 focus:bg-white transition-all resize-none"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage className="text-[10px]" />
                                </FormItem>
                            )}
                        />

                        <Button type="submit" className="w-full h-14 rounded-full text-lg font-light tracking-wide gap-3 group">
                            <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            Envoyer la demande
                        </Button>
                    </form>
                </Form>
            </div>

            {/* Decorative background element */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-primary/5 rounded-full blur-2xl" />
            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-32 h-32 bg-slate-100 rounded-full blur-2xl" />
        </div>
    );
}

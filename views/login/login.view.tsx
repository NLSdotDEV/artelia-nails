import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LoginForm } from "./components/LoginForm";

export function LoginView() {
  return (
    <div className="min-h-screen bg-blush-base flex flex-col items-center justify-center px-5 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-1">
          <span className="font-cinzel text-3xl font-bold tracking-[0.22em] text-bordeaux uppercase block">
            Artélia
          </span>
          <span className="text-[10px] tracking-[0.3em] uppercase text-warm-neutral/75 font-medium block">
            Espace Administration • Daloa
          </span>
        </div>

        <Card className="bg-white/95 border-rose-accent/25 shadow-luxury rounded-2xl">
          <CardHeader className="text-center pb-2">
            <CardTitle className="font-cinzel text-xl text-bordeaux uppercase tracking-wide">
              Connexion Atelier
            </CardTitle>
            <p className="text-xs text-warm-neutral/80 pt-1">
              Accédez au tableau de bord pour gérer la galerie, les prestations
              et les disponibilités.
            </p>
          </CardHeader>
          <CardContent className="pt-4">
            <LoginForm />
          </CardContent>
        </Card>

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-bordeaux hover:text-rose-vibrant transition-colors"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Retour au site</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

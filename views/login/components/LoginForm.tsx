"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginAdmin } from "../services/login.service";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const result = await loginAdmin(email, password);
      if (result.error) {
        setErrorMessage(result.error);
        setIsSubmitting(false);
        return;
      }

      router.push("/admin/dashboard");
      router.refresh();
    } catch {
      setErrorMessage("Une erreur réseau est survenue. Veuillez réessayer.");
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="admin-email">Adresse e-mail</Label>
        <Input
          id="admin-email"
          type="email"
          autoComplete="email"
          required
          placeholder="admin@artelia-nails.ci"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="admin-password">Mot de passe</Label>
        <Input
          id="admin-password"
          type="password"
          autoComplete="current-password"
          required
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      {errorMessage && (
        <p
          role="alert"
          className="rounded-md bg-rose-vibrant/10 border border-rose-vibrant/30 px-3 py-2 text-xs font-medium text-bordeaux"
        >
          {errorMessage}
        </p>
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-11 rounded-full bg-bordeaux hover:bg-bordeaux-dark text-white text-xs font-semibold uppercase tracking-[0.2em]"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            <span>Connexion en cours...</span>
          </>
        ) : (
          <>
            <Lock className="size-3.5" aria-hidden="true" />
            <span>Se Connecter</span>
          </>
        )}
      </Button>
    </form>
  );
}

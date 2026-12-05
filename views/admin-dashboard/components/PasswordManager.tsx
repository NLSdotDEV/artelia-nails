"use client";

import { useState, type FormEvent } from "react";
import { KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function PasswordManager() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    if (newPassword !== confirmPassword) {
      setFeedback({
        type: "error",
        message: "La confirmation ne correspond pas au nouveau mot de passe.",
      });
      return;
    }

    setIsSaving(true);
    try {
      const response = await fetch("/api/admin/password", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword,
          newPassword,
          confirmPassword,
        }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setFeedback({
          type: "error",
          message: data.error ?? "Impossible de mettre à jour le mot de passe.",
        });
        return;
      }

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setFeedback({
        type: "success",
        message: "Mot de passe mis à jour avec succès.",
      });
    } catch {
      setFeedback({
        type: "error",
        message: "Erreur réseau lors de la mise à jour.",
      });
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Card className="bg-white border-rose-accent/25 shadow-luxury rounded-2xl">
      <CardHeader>
        <CardTitle className="font-cinzel text-lg text-bordeaux uppercase">
          Sécurité • Mot de Passe
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="current-password">Mot de passe actuel</Label>
            <Input
              id="current-password"
              type="password"
              required
              autoComplete="current-password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="new-password">
                Nouveau mot de passe (6 à 10 caractères)
              </Label>
              <Input
                id="new-password"
                type="password"
                required
                minLength={6}
                maxLength={10}
                autoComplete="new-password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="confirm-password">Confirmer le mot de passe</Label>
              <Input
                id="confirm-password"
                type="password"
                required
                minLength={6}
                maxLength={10}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>

          {feedback && (
            <p
              role={feedback.type === "error" ? "alert" : undefined}
              className={
                feedback.type === "error"
                  ? "text-xs font-medium text-rose-vibrant bg-rose-vibrant/10 px-3 py-2 rounded-md"
                  : "text-xs font-medium text-bordeaux bg-card-soft px-3 py-2 rounded-md"
              }
            >
              {feedback.message}
            </p>
          )}

          <Button
            type="submit"
            disabled={isSaving}
            className="h-10 px-8 rounded-full bg-bordeaux hover:bg-bordeaux-dark text-white text-xs font-semibold uppercase tracking-widest"
          >
            <KeyRound className="size-3.5" aria-hidden="true" />
            <span>
              {isSaving ? "Mise à jour..." : "Changer le mot de passe"}
            </span>
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

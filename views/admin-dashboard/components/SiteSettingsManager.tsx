"use client";

import { useState, type FormEvent } from "react";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { SiteSettingsRecord } from "@/services/content/site-content.service";

interface SiteSettingsManagerProps {
  initialSettings: SiteSettingsRecord;
}

export function SiteSettingsManager({
  initialSettings,
}: SiteSettingsManagerProps) {
  const [settings, setSettings] = useState<SiteSettingsRecord>(initialSettings);
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });

      const data = (await response.json()) as {
        settings?: SiteSettingsRecord;
        error?: string;
      };

      if (!response.ok || !data.settings) {
        setFeedback(data.error ?? "Impossible de sauvegarder les paramètres.");
        return;
      }

      setSettings(data.settings);
      setFeedback("Paramètres du salon mis à jour avec succès.");
    } catch {
      setFeedback("Erreur réseau lors de la sauvegarde.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Card className="max-w-3xl bg-white border-rose-accent/25 shadow-luxury rounded-2xl">
      <CardHeader>
        <CardTitle className="font-cinzel text-lg text-bordeaux uppercase">
          Paramètres du Salon &amp; Disponibilités
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="setting-availability">
                Prochain créneau affiché
              </Label>
              <Input
                id="setting-availability"
                value={settings.availabilityLabel}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    availabilityLabel: e.target.value,
                  }))
                }
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="setting-whatsapp">Lien WhatsApp Business</Label>
              <Input
                id="setting-whatsapp"
                value={settings.whatsappUrl}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    whatsappUrl: e.target.value,
                  }))
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="setting-addr1">Adresse (Ligne 1)</Label>
              <Input
                id="setting-addr1"
                value={settings.addressLine1}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    addressLine1: e.target.value,
                  }))
                }
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="setting-addr2">Pays / Ville (Ligne 2)</Label>
              <Input
                id="setting-addr2"
                value={settings.addressLine2}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    addressLine2: e.target.value,
                  }))
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="setting-coords">Libellé Coordonnées GPS</Label>
              <Input
                id="setting-coords"
                value={settings.coordinatesLabel}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    coordinatesLabel: e.target.value,
                  }))
                }
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="setting-maps">URL Google Maps</Label>
              <Input
                id="setting-maps"
                value={settings.mapsUrl}
                onChange={(e) =>
                  setSettings((prev) => ({ ...prev, mapsUrl: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="setting-phone">Téléphone</Label>
              <Input
                id="setting-phone"
                value={settings.phoneLabel}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    phoneLabel: e.target.value,
                  }))
                }
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="setting-email">E-mail</Label>
              <Input
                id="setting-email"
                value={settings.email}
                onChange={(e) =>
                  setSettings((prev) => ({ ...prev, email: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="setting-tuefri">Mar - Ven</Label>
              <Input
                id="setting-tuefri"
                value={settings.tueFriHours}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    tueFriHours: e.target.value,
                  }))
                }
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="setting-sat">Samedi</Label>
              <Input
                id="setting-sat"
                value={settings.satHours}
                onChange={(e) =>
                  setSettings((prev) => ({ ...prev, satHours: e.target.value }))
                }
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="setting-sun">Dimanche (VIP)</Label>
              <Input
                id="setting-sun"
                value={settings.sunHours}
                onChange={(e) =>
                  setSettings((prev) => ({ ...prev, sunHours: e.target.value }))
                }
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="setting-mon">Lundi</Label>
              <Input
                id="setting-mon"
                value={settings.monHours}
                onChange={(e) =>
                  setSettings((prev) => ({ ...prev, monHours: e.target.value }))
                }
              />
            </div>
          </div>

          {feedback && (
            <p className="text-xs font-medium text-bordeaux bg-card-soft px-3 py-2 rounded-md">
              {feedback}
            </p>
          )}

          <Button
            type="submit"
            disabled={isSaving}
            className="h-10 px-8 rounded-full bg-bordeaux hover:bg-bordeaux-dark text-white text-xs font-semibold uppercase tracking-widest"
          >
            <Save className="size-3.5" aria-hidden="true" />
            <span>
              {isSaving ? "Enregistrement..." : "Sauvegarder les paramètres"}
            </span>
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

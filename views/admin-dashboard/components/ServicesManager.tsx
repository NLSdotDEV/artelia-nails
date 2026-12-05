"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { ServiceRecord } from "@/services/content/site-content.service";
import { cn } from "@/services/ui/utils";
import { ImageUploader } from "./ImageUploader";

interface ServicesManagerProps {
  initialItems: ServiceRecord[];
}

interface ServiceFormState {
  title: string;
  tag: string;
  tagTone: "bordeaux" | "gold" | "soft" | "rose";
  description: string;
  duration: string;
  price: string;
  imageUrl: string;
  sortOrder: number;
}

const EMPTY_FORM: ServiceFormState = {
  title: "",
  tag: "",
  tagTone: "bordeaux",
  description: "",
  duration: "",
  price: "",
  imageUrl: "",
  sortOrder: 0,
};

export function ServicesManager({ initialItems }: ServicesManagerProps) {
  const router = useRouter();
  const [items, setItems] = useState<ServiceRecord[]>(initialItems);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [togglingId, setTogglingId] = useState<number | null>(null);
  const [form, setForm] = useState<ServiceFormState>({
    ...EMPTY_FORM,
    sortOrder: initialItems.length + 1,
  });
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  function startEdit(item: ServiceRecord) {
    setEditingId(item.id);
    setForm({
      title: item.title,
      tag: item.tag,
      tagTone: item.tagTone,
      description: item.description,
      duration: item.duration,
      price: item.price,
      imageUrl: item.imageUrl,
      sortOrder: item.sortOrder,
    });
    setFeedback(null);
  }

  function resetForm() {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, sortOrder: items.length + 1 });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setFeedback(null);

    try {
      const endpoint = editingId
        ? `/api/admin/services/${editingId}`
        : "/api/admin/services";
      const method = editingId ? "PATCH" : "POST";

      const response = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        item?: ServiceRecord;
        error?: string;
      };

      if (!response.ok || !data.item) {
        setFeedback(data.error ?? "Impossible d'enregistrer la prestation.");
        return;
      }

      if (editingId) {
        setItems((prev) =>
          prev
            .map((entry) => (entry.id === editingId ? data.item! : entry))
            .sort((a, b) => a.sortOrder - b.sortOrder)
        );
        setFeedback("Prestation mise à jour.");
      } else {
        setItems((prev) =>
          [...prev, data.item!].sort((a, b) => a.sortOrder - b.sortOrder)
        );
        setFeedback("Nouvelle prestation ajoutée.");
      }
      resetForm();
    } catch {
      setFeedback("Erreur réseau lors de l'enregistrement.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleTogglePublish(item: ServiceRecord) {
    const nextPublished = !item.isPublished;
    setTogglingId(item.id);
    setFeedback(null);

    // Optimistically update the card right away so hidden state is immediate.
    setItems((prev) =>
      prev.map((entry) =>
        entry.id === item.id ? { ...entry, isPublished: nextPublished } : entry
      )
    );

    try {
      const response = await fetch(`/api/admin/services/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPublished: nextPublished }),
      });
      const data = (await response.json()) as {
        item?: ServiceRecord;
        error?: string;
      };
      if (response.ok && data.item) {
        setItems((prev) =>
          prev.map((entry) => (entry.id === item.id ? data.item! : entry))
        );
        setFeedback(
          nextPublished
            ? `"${item.title}" est maintenant visible sur le site.`
            : `"${item.title}" est maintenant masqué du site.`
        );
        router.refresh();
      } else {
        setItems((prev) =>
          prev.map((entry) =>
            entry.id === item.id
              ? { ...entry, isPublished: item.isPublished }
              : entry
          )
        );
        setFeedback(data.error ?? "Impossible de modifier la visibilité.");
      }
    } catch {
      setItems((prev) =>
        prev.map((entry) =>
          entry.id === item.id
            ? { ...entry, isPublished: item.isPublished }
            : entry
        )
      );
      setFeedback("Erreur réseau lors de la mise à jour.");
    } finally {
      setTogglingId(null);
    }
  }

  async function handleDelete(id: number) {
    const response = await fetch(`/api/admin/services/${id}`, {
      method: "DELETE",
    });
    if (response.ok) {
      setItems((prev) => prev.filter((entry) => entry.id !== id));
      if (editingId === id) resetForm();
      setFeedback("Prestation supprimée.");
      router.refresh();
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <Card className="lg:col-span-5 bg-white border-rose-accent/25 shadow-luxury rounded-2xl">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="font-cinzel text-lg text-bordeaux uppercase">
            {editingId ? "Modifier la prestation" : "Nouvelle prestation"}
          </CardTitle>
          {editingId && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={resetForm}
              className="text-xs text-warm-neutral"
            >
              <X className="size-3.5" aria-hidden="true" />
              <span>Annuler</span>
            </Button>
          )}
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <ImageUploader
              label="Photo de la prestation"
              value={form.imageUrl}
              onChange={(url) => setForm((prev) => ({ ...prev, imageUrl: url }))}
            />

            <div className="space-y-1.5">
              <Label htmlFor="service-title">Nom de la prestation</Label>
              <Input
                id="service-title"
                required
                placeholder="Ex : Manucure Signature Artélia"
                value={form.title}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, title: e.target.value }))
                }
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="service-tag">Badge</Label>
                <Input
                  id="service-tag"
                  required
                  placeholder="Ex : Best-Seller"
                  value={form.tag}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, tag: e.target.value }))
                  }
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="service-tone">Couleur du badge</Label>
                <select
                  id="service-tone"
                  value={form.tagTone}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      tagTone: e.target.value as ServiceFormState["tagTone"],
                    }))
                  }
                  className="border-rose-accent/35 h-10 w-full rounded-md border bg-white px-3 text-sm text-warm-neutral outline-none focus-visible:border-bordeaux"
                >
                  <option value="bordeaux">Bordeaux</option>
                  <option value="gold">Doré</option>
                  <option value="soft">Rose Poudré</option>
                  <option value="rose">Rose Accent</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="service-price">Tarif</Label>
                <Input
                  id="service-price"
                  required
                  placeholder="45 000 FCFA"
                  value={form.price}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, price: e.target.value }))
                  }
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="service-duration">Durée</Label>
                <Input
                  id="service-duration"
                  required
                  placeholder="Durée: 1h45"
                  value={form.duration}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, duration: e.target.value }))
                  }
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="service-order">Ordre</Label>
                <Input
                  id="service-order"
                  type="number"
                  value={form.sortOrder}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      sortOrder: Number(e.target.value),
                    }))
                  }
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="service-description">Description</Label>
              <Textarea
                id="service-description"
                required
                placeholder="Décrivez les étapes et bénéfices du soin..."
                value={form.description}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, description: e.target.value }))
                }
              />
            </div>

            {feedback && (
              <p className="text-xs font-medium text-bordeaux bg-card-soft px-3 py-2 rounded-md">
                {feedback}
              </p>
            )}

            <Button
              type="submit"
              disabled={isSaving}
              className="w-full h-10 rounded-full bg-bordeaux hover:bg-bordeaux-dark text-white text-xs font-semibold uppercase tracking-widest"
            >
              <Plus className="size-3.5" aria-hidden="true" />
              <span>
                {isSaving
                  ? "Enregistrement..."
                  : editingId
                    ? "Enregistrer les modifications"
                    : "Ajouter la prestation"}
              </span>
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {items.map((item) => (
          <Card
            key={item.id}
            className={cn(
              "rounded-2xl overflow-hidden py-0 gap-0 flex flex-col transition-all",
              item.isPublished
                ? "bg-white border-rose-accent/25 shadow-sm"
                : "bg-cream-soft/70 border-dashed border-warm-neutral/35 shadow-none"
            )}
          >
            <div className="relative h-40 bg-card-soft">
              <img
                src={item.imageUrl}
                alt={item.altText}
                className={cn(
                  "w-full h-full object-cover transition-all",
                  !item.isPublished && "opacity-45 grayscale-[40%]"
                )}
              />
              <Badge className="absolute top-2.5 left-2.5 bg-bordeaux text-white border-0 text-[10px] font-bold">
                {item.tag}
              </Badge>
              <Badge
                className={cn(
                  "absolute top-2.5 right-2.5 border-0 text-[10px] font-semibold",
                  item.isPublished
                    ? "bg-emerald-600/90 text-white"
                    : "bg-warm-neutral text-white"
                )}
              >
                {item.isPublished ? "Visible" : "Masqué du site"}
              </Badge>
            </div>

            <CardContent className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3
                    className={cn(
                      "font-cinzel font-bold text-sm",
                      item.isPublished
                        ? "text-bordeaux"
                        : "text-warm-neutral/75 line-through"
                    )}
                  >
                    {item.title}
                  </h3>
                  <span className="font-cinzel font-bold text-xs text-bordeaux shrink-0">
                    {item.price}
                  </span>
                </div>
                <p className="text-[11px] text-warm-neutral/70 mt-0.5">
                  {item.duration}
                </p>
                <p className="text-xs text-warm-neutral/80 line-clamp-2 mt-1.5">
                  {item.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-rose-accent/15">
                <Button
                  type="button"
                  variant="ghost"
                  size="xs"
                  disabled={togglingId === item.id}
                  onClick={() => handleTogglePublish(item)}
                  className={cn(
                    item.isPublished
                      ? "text-warm-neutral hover:text-bordeaux"
                      : "text-bordeaux font-semibold hover:bg-card-soft"
                  )}
                >
                  {togglingId === item.id ? (
                    <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
                  ) : item.isPublished ? (
                    <>
                      <EyeOff className="size-3.5" aria-hidden="true" />
                      <span>Masquer</span>
                    </>
                  ) : (
                    <>
                      <Eye className="size-3.5" aria-hidden="true" />
                      <span>Publier</span>
                    </>
                  )}
                </Button>

                <div className="flex items-center gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    aria-label="Modifier"
                    onClick={() => startEdit(item)}
                    className="text-bordeaux hover:bg-card-soft"
                  >
                    <Pencil className="size-3.5" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    aria-label="Supprimer"
                    onClick={() => handleDelete(item.id)}
                    className="text-rose-vibrant hover:bg-rose-vibrant/10"
                  >
                    <Trash2 className="size-3.5" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

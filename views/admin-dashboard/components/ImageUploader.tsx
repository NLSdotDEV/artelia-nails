"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { ImagePlus, Loader2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
}

export function ImageUploader({
  value,
  onChange,
  label = "Image",
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadError(null);
    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !data.url) {
        setUploadError(data.error ?? "Échec du téléversement.");
      } else {
        onChange(data.url);
      }
    } catch {
      setUploadError("Erreur réseau lors du téléversement.");
    } finally {
      setIsUploading(false);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  }

  return (
    <div className="space-y-2.5">
      <Label>{label}</Label>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="w-20 h-20 rounded-xl overflow-hidden bg-card-soft border border-rose-accent/30 shrink-0 flex items-center justify-center">
          {value ? (
            <img
              src={value}
              alt="Aperçu"
              className="w-full h-full object-cover"
            />
          ) : (
            <ImagePlus className="size-6 text-rose-accent" aria-hidden="true" />
          )}
        </div>

        <div className="flex-1 w-full space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isUploading}
              onClick={() => inputRef.current?.click()}
              className="rounded-full border-bordeaux/40 text-bordeaux hover:bg-card-soft text-xs"
            >
              {isUploading ? (
                <>
                  <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
                  <span>Téléversement...</span>
                </>
              ) : (
                <>
                  <Upload className="size-3.5" aria-hidden="true" />
                  <span>Téléverser une photo</span>
                </>
              )}
            </Button>
          </div>

          <Input
            type="text"
            placeholder="Ou collez une URL d'image (/assets/... ou https://...)"
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
        </div>
      </div>

      {uploadError && (
        <p className="text-xs font-medium text-rose-vibrant">{uploadError}</p>
      )}
    </div>
  );
}

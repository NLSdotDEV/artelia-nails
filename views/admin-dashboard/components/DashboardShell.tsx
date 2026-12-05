"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ExternalLink, Images, LogOut, Settings, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/services/ui/utils";
import type {
  GalleryRecord,
  ServiceRecord,
  SiteSettingsRecord,
} from "@/services/content/site-content.service";
import { GalleryManager } from "./GalleryManager";
import { PasswordManager } from "./PasswordManager";
import { ServicesManager } from "./ServicesManager";
import { SiteSettingsManager } from "./SiteSettingsManager";

interface DashboardShellProps {
  adminName: string;
  adminEmail: string;
  galleryItems: GalleryRecord[];
  serviceItems: ServiceRecord[];
  siteSettings: SiteSettingsRecord;
}

type ActiveTab = "gallery" | "services" | "settings";

export function DashboardShell({
  adminName,
  adminEmail,
  galleryItems,
  serviceItems,
  siteSettings,
}: DashboardShellProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<ActiveTab>("gallery");

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-blush-base text-warm-neutral">
      <header className="sticky top-0 z-40 bg-[#F5E6E6]/95 backdrop-blur-md border-b border-[#E8D1D3]/80">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 h-20 flex items-center justify-between gap-4">
          <div>
            <span className="font-cinzel text-xl sm:text-2xl font-bold tracking-[0.2em] text-bordeaux uppercase block leading-none">
              Artélia Admin
            </span>
            <span className="text-[11px] text-warm-neutral/75">
              Connecté : {adminName} ({adminEmail})
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="rounded-full border-bordeaux/30 text-bordeaux hover:bg-card-soft text-xs"
            >
              <Link href="/">
                <ExternalLink className="size-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Voir le site</span>
              </Link>
            </Button>

            <Button
              type="button"
              size="sm"
              onClick={handleLogout}
              className="rounded-full bg-bordeaux hover:bg-bordeaux-dark text-white text-xs"
            >
              <LogOut className="size-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Déconnexion</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 py-8 sm:py-10 space-y-8">
        <div className="flex flex-wrap items-center gap-2 border-b border-rose-accent/25 pb-4">
          <Button
            type="button"
            variant={activeTab === "gallery" ? "default" : "outline"}
            onClick={() => setActiveTab("gallery")}
            className={cn(
              "rounded-full text-xs uppercase tracking-wider",
              activeTab === "gallery"
                ? "bg-bordeaux text-white hover:bg-bordeaux-dark"
                : "border-rose-accent/30 text-bordeaux hover:bg-card-soft"
            )}
          >
            <Images className="size-3.5" aria-hidden="true" />
            <span>Galerie ({galleryItems.length})</span>
          </Button>

          <Button
            type="button"
            variant={activeTab === "services" ? "default" : "outline"}
            onClick={() => setActiveTab("services")}
            className={cn(
              "rounded-full text-xs uppercase tracking-wider",
              activeTab === "services"
                ? "bg-bordeaux text-white hover:bg-bordeaux-dark"
                : "border-rose-accent/30 text-bordeaux hover:bg-card-soft"
            )}
          >
            <Sparkles className="size-3.5" aria-hidden="true" />
            <span>Prestations ({serviceItems.length})</span>
          </Button>

          <Button
            type="button"
            variant={activeTab === "settings" ? "default" : "outline"}
            onClick={() => setActiveTab("settings")}
            className={cn(
              "rounded-full text-xs uppercase tracking-wider",
              activeTab === "settings"
                ? "bg-bordeaux text-white hover:bg-bordeaux-dark"
                : "border-rose-accent/30 text-bordeaux hover:bg-card-soft"
            )}
          >
            <Settings className="size-3.5" aria-hidden="true" />
            <span>Paramètres</span>
          </Button>
        </div>

        {activeTab === "gallery" && (
          <GalleryManager initialItems={galleryItems} />
        )}
        {activeTab === "services" && (
          <ServicesManager initialItems={serviceItems} />
        )}
        {activeTab === "settings" && (
          <div className="max-w-3xl space-y-6">
            <SiteSettingsManager initialSettings={siteSettings} />
            <PasswordManager />
          </div>
        )}
      </main>
    </div>
  );
}

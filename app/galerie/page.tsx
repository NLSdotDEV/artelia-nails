import type { Metadata } from "next";
import { GalerieView } from "@/views/galerie/galerie.view";

export const metadata: Metadata = {
  title: "Galerie de Créations | Artélia Nail's Beauty • Daloa",
  description:
    "Explorez les créations signatures d'Artélia Nail's Beauty à Daloa : nail art couture, manucure mariée, chrome nacré et soins haute précision.",
};

export default function GaleriePage() {
  return <GalerieView />;
}

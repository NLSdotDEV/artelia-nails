import type { Metadata, Viewport } from "next";
import {
  Cinzel,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title:
    "Artélia Nail's Beauty • Haute Manucure & Soins d'Exception | Daloa",
  description:
    "Niché au cœur de Daloa, notre atelier célèbre l’élégance ivoirienne alliée à la rigueur des protocoles russes.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${cinzel.variable} ${playfairDisplay.variable} ${plusJakartaSans.variable} scroll-smooth`}
    >
      <body className="bg-blush-base text-warm-neutral font-sans antialiased min-h-screen overflow-x-hidden selection:bg-bordeaux selection:text-white">
        {children}
      </body>
    </html>
  );
}

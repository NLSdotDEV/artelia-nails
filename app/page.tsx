import { Suspense } from "react";
import { HomeView } from "@/views/home/home.view";

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-blush-base" />}>
      <HomeView />
    </Suspense>
  );
}

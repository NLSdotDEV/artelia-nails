import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getAuthenticatedAdmin } from "@/services/auth/auth.service";
import { AdminDashboardView } from "@/views/admin-dashboard/admin-dashboard.view";

export const metadata: Metadata = {
  title: "Tableau de Bord | Artélia Nail's Beauty",
  description:
    "Gestion de la galerie, des prestations et des disponibilités Artélia Nail's Beauty.",
};

async function ProtectedDashboard() {
  await connection();
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  return (
    <AdminDashboardView adminName={admin.name} adminEmail={admin.email} />
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-blush-base" />}>
      <ProtectedDashboard />
    </Suspense>
  );
}

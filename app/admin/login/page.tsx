import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getAuthenticatedAdmin } from "@/services/auth/auth.service";
import { LoginView } from "@/views/login/login.view";

export const metadata: Metadata = {
  title: "Connexion Administration | Artélia Nail's Beauty",
  description: "Connexion à l'espace d'administration Artélia Nail's Beauty.",
};

async function LoginGate() {
  await connection();
  const admin = await getAuthenticatedAdmin();
  if (admin) {
    redirect("/admin/dashboard");
  }

  return <LoginView />;
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-blush-base" />}>
      <LoginGate />
    </Suspense>
  );
}

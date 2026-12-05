import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getAuthenticatedAdmin } from "@/services/auth/auth.service";

async function AdminRedirect() {
  await connection();
  const admin = await getAuthenticatedAdmin();
  if (admin) {
    redirect("/admin/dashboard");
  }
  redirect("/admin/login");
  return null;
}

export default function AdminIndexPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-blush-base" />}>
      <AdminRedirect />
    </Suspense>
  );
}

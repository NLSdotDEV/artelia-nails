import {
  getSiteSettings,
  listGalleryItems,
  listServiceItems,
} from "@/services/content/site-content.service";
import { DashboardShell } from "./components/DashboardShell";

interface AdminDashboardViewProps {
  adminName: string;
  adminEmail: string;
}

export async function AdminDashboardView({
  adminName,
  adminEmail,
}: AdminDashboardViewProps) {
  const [galleryItems, serviceItems, siteSettings] = await Promise.all([
    listGalleryItems(true),
    listServiceItems(true),
    getSiteSettings(),
  ]);

  return (
    <DashboardShell
      adminName={adminName}
      adminEmail={adminEmail}
      galleryItems={galleryItems}
      serviceItems={serviceItems}
      siteSettings={siteSettings}
    />
  );
}

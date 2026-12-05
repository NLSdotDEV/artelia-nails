import "server-only";
import { AdminUser } from "@/entities";
import { hashPassword, verifyPassword } from "@/services/auth/auth.service";
import { getEm } from "@/services/database/database.service";

export interface UpdatePasswordResult {
  ok: boolean;
  error?: string;
}

export async function updateAdminPassword(
  userId: number,
  currentPassword: string,
  newPassword: string
): Promise<UpdatePasswordResult> {
  const em = await getEm();
  const admin = await em.findOne(AdminUser, { id: userId });

  if (!admin) {
    return { ok: false, error: "Compte administrateur introuvable." };
  }

  if (!verifyPassword(currentPassword, admin.passwordHash)) {
    return { ok: false, error: "Le mot de passe actuel est incorrect." };
  }

  if (newPassword.length < 6 || newPassword.length > 10) {
    return {
      ok: false,
      error: "Le nouveau mot de passe doit contenir entre 6 et 10 caractères.",
    };
  }

  admin.passwordHash = hashPassword(newPassword);
  await em.flush();

  return { ok: true };
}

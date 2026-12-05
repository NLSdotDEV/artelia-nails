import { NextResponse } from "next/server";
import { AdminUser } from "@/entities";
import {
  setSessionCookie,
  verifyPassword,
} from "@/services/auth/auth.service";
import { getEm, isDatabaseConfigured } from "@/services/database/database.service";
import { ensureDatabaseSeeded } from "@/services/database/seed.service";

export async function POST(request: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      {
        error:
          "Base de données PostgreSQL non configurée (DATABASE_URL manquant).",
      },
      { status: 503 }
    );
  }

  let body: { email?: unknown; password?: unknown };
  try {
    body = (await request.json()) as { email?: unknown; password?: unknown };
  } catch {
    return NextResponse.json(
      { error: "Requête JSON invalide." },
      { status: 400 }
    );
  }

  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!email || !password) {
    return NextResponse.json(
      { error: "Veuillez saisir votre e-mail et votre mot de passe." },
      { status: 400 }
    );
  }

  await ensureDatabaseSeeded();
  const em = await getEm();
  const admin = await em.findOne(AdminUser, { email });

  if (!admin || !verifyPassword(password, admin.passwordHash)) {
    return NextResponse.json(
      { error: "Identifiants incorrects. Veuillez réessayer." },
      { status: 401 }
    );
  }

  await setSessionCookie({
    userId: admin.id,
    email: admin.email,
    name: admin.name,
  });

  return NextResponse.json({
    ok: true,
    user: { email: admin.email, name: admin.name },
  });
}

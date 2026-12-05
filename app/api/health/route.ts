import { connection, NextResponse } from "next/server";
import { getEm, isDatabaseConfigured } from "@/services/database/database.service";

export async function GET() {
  await connection();

  if (!isDatabaseConfigured()) {
    return NextResponse.json({
      status: "ok",
      database: "not_configured",
    });
  }

  const em = await getEm();
  await em.getConnection().execute("SELECT 1");

  return NextResponse.json({
    status: "ok",
    database: "connected",
  });
}

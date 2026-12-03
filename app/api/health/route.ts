import { connection, NextResponse } from "next/server";
import { getEm } from "@/services/database/database.service";

export async function GET() {
  await connection();
  const em = await getEm();
  await em.getConnection().execute("SELECT 1");

  return NextResponse.json({
    status: "ok",
    database: "connected",
  });
}

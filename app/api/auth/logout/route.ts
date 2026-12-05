import { NextResponse } from "next/server";
import { clearSessionCookie } from "@/services/auth/auth.service";

export async function POST() {
  await clearSessionCookie();
  return NextResponse.json({ ok: true });
}

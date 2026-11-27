import { NextResponse } from "next/server";
import { makeId, sessions } from "../../../lib";

export const runtime = "nodejs";
export async function POST() {
  const link = process.env.LINK4M_URL;
  if (!link || link.includes("example")) {
    return NextResponse.json({ error: "Chưa cấu hình LINK4M_URL trong Environment Variables của Vercel." }, { status: 503 });
  }
  const sessionId = makeId();
  sessions.set(sessionId, { createdAt: Date.now(), verified: false });
  // The destination must be configured to return to /api/callback with
  // session and signature parameters according to your Link4M integration.
  return NextResponse.json({ sessionId, continueUrl: link });
}
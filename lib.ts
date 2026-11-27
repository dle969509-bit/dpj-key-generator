import crypto from "crypto";

type SessionData = { createdAt: number; verified: boolean; key?: string };
declare global {
  // Demo storage only. Serverless instances may not share memory.
  // Replace with Redis/DB before production.
  var __dpjSessions: Map<string, SessionData> | undefined;
}
export const sessions = globalThis.__dpjSessions ?? (globalThis.__dpjSessions = new Map());

export function makeId() {
  return crypto.randomBytes(12).toString("hex").toUpperCase();
}
export function makeKey() {
  return "DPJ_" + crypto.randomBytes(6).toString("hex").toUpperCase();
}
export function safeEqual(a: string, b: string) {
  const aa = Buffer.from(a); const bb = Buffer.from(b);
  return aa.length === bb.length && crypto.timingSafeEqual(aa, bb);
}
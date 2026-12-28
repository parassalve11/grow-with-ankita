import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "gwa_admin";
const DAYS = 7;

const same = (a, b) => timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

// The password is part of the key, so changing it signs everyone out.
function sign(value) {
  const { SESSION_SECRET, ADMIN_PASSWORD } = process.env;
  if (!SESSION_SECRET || !ADMIN_PASSWORD) throw new Error("Set ADMIN_PASSWORD and SESSION_SECRET in .env.local");
  return createHmac("sha256", `${SESSION_SECRET}:${ADMIN_PASSWORD}`).update(value).digest("hex");
}

export const passwordOk = (input) => !!process.env.ADMIN_PASSWORD && same(String(input), process.env.ADMIN_PASSWORD);

export async function startSession() {
  const expires = Date.now() + DAYS * 864e5;
  (await cookies()).set(COOKIE, `${expires}.${sign(String(expires))}`, {
    httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/", maxAge: DAYS * 86400,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin() {
  const [expires, mac] = ((await cookies()).get(COOKIE)?.value || "").split(".");
  return !!mac && Number(expires) > Date.now() && same(mac, sign(expires));
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}

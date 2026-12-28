"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { endSession, passwordOk, requireAdmin, startSession } from "@/lib/auth";
import { canSave, run } from "@/lib/db";
import { allow, clientIp } from "@/lib/rateLimit";
import { youtubeId } from "@/lib/youtube";
import { CHAPTERS } from "@/data/site";

const text = (form, key, max = 300) => String(form.get(key) || "").trim().slice(0, max);
const position = (form) => Math.min(999, Math.max(1, Math.trunc(Number(form.get("position"))) || 1));
const isHttps = (value) => URL.canParse(value) && new URL(value).protocol === "https:";
const isTelegram = (value) => isHttps(value) && new URL(value).hostname === "t.me";
const done = (ok) => {
  revalidatePath("/", "layout");
  return { ok };
};

export async function login(_prev, form) {
  if (!canSave()) return { error: "The admin panel is off on Vercel, because changes cannot be saved there." };
  if (!allow(`login:${await clientIp()}`, 8, 15)) return { error: "Too many tries. Wait 15 minutes." };
  if (!passwordOk(form.get("password") || "")) return { error: "Wrong password." };
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

export async function decideVip(_prev, form) {
  await requireAdmin();
  const id = Number(form.get("id"));
  if (form.get("intent") === "reject") {
    run("UPDATE vip_requests SET status = 'rejected', invite = '', decided_at = datetime('now') WHERE id = ?", id);
    return done("Rejected");
  }
  const invite = text(form, "invite");
  if (!isTelegram(invite)) return { error: "Paste the VIP group link. It starts with https://t.me/" };
  run("UPDATE vip_requests SET status = 'approved', invite = ?, decided_at = datetime('now') WHERE id = ?", invite, id);
  return done("Approved");
}

export async function saveChapter(_prev, form) {
  await requireAdmin();
  const id = Number(form.get("id"));
  if (form.get("intent") === "delete") {
    run("DELETE FROM chapters WHERE id = ?", id);
    return done("Deleted");
  }
  const title = text(form, "title", 80);
  const link = text(form, "video");
  const video = youtubeId(link);
  const art = CHAPTERS.some((c) => c.art === form.get("art")) ? form.get("art") : "candles";
  if (!title) return { error: "Enter a chapter name." };
  if (link && !video) return { error: "That is not a YouTube video link." };
  const values = [position(form), title, text(form, "text"), art, video, form.get("free") ? 1 : 0];
  if (id) run("UPDATE chapters SET position = ?, title = ?, text = ?, art = ?, video = ?, free = ? WHERE id = ?", ...values, id);
  else run("INSERT INTO chapters (position, title, text, art, video, free) VALUES (?, ?, ?, ?, ?, ?)", ...values);
  return done(id ? "Saved" : "Added");
}

export async function saveTestimonial(_prev, form) {
  await requireAdmin();
  const id = Number(form.get("id"));
  if (form.get("intent") === "delete") {
    run("DELETE FROM testimonials WHERE id = ?", id);
    return done("Deleted");
  }
  const name = text(form, "name", 60);
  const words = text(form, "text", 400);
  if (!name) return { error: "Enter the student's name." };
  if (!words) return { error: "Enter the student's message." };
  const values = [position(form), name, text(form, "place", 60), words, Math.min(5, Math.max(0, Math.trunc(Number(form.get("rating"))) || 0))];
  if (id) run("UPDATE testimonials SET position = ?, name = ?, place = ?, text = ?, rating = ?, approved = 1 WHERE id = ?", ...values, id);
  else run("INSERT INTO testimonials (position, name, place, text, rating) VALUES (?, ?, ?, ?, ?)", ...values);
  return done(id ? "Saved" : "Added");
}

export async function saveSettings(_prev, form) {
  await requireAdmin();
  const next = {};
  for (const key of ["bytefx", "telegramChannel", "telegramChat", "youtube", "instagram"]) {
    next[key] = text(form, key);
    if (!isHttps(next[key])) return { error: "Every link must be complete and start with https://" };
  }
  if (!isTelegram(next.telegramChat)) return { error: "Ankita's Telegram chat must start with https://t.me/" };
  next.vipLink = text(form, "vipLink");
  if (next.vipLink && !isTelegram(next.vipLink)) return { error: "The VIP group link must start with https://t.me/" };
  next.minDeposit = text(form, "minDeposit", 20);
  if (!next.minDeposit) return { error: "Enter the minimum deposit, for example $50." };
  next.livePoster = youtubeId(text(form, "livePoster"));
  if (!next.livePoster) return { error: "The live thumbnail needs a YouTube video link." };
  for (const [key, value] of Object.entries(next)) run("INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT (key) DO UPDATE SET value = excluded.value", key, value);
  return done("Saved");
}

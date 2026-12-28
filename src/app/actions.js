"use server";
import { randomBytes } from "node:crypto";
import { canSave, get, run } from "@/lib/db";
import { allow, clientIp } from "@/lib/rateLimit";

export async function requestVip(_prev, form) {
  const mt5 = String(form.get("mt5") || "").trim();
  const name = String(form.get("name") || "").trim().slice(0, 80);
  const telegram = String(form.get("telegram") || "").trim().replace(/^@/, "");

  const values = { mt5, name, telegram }; // sent back so nothing has to be typed again
  if (!name) return { values, field: "name", error: "Enter your name." };
  if (!/^\d{4,12}$/.test(mt5)) return { values, field: "mt5", error: "Enter only the numbers of your MT5 ID. You can find it in your ByteFX account." };
  if (!/^[A-Za-z]\w{4,31}$/.test(telegram)) return { values, field: "telegram", error: "Enter your Telegram username, for example @rahul_123. You can set one in Telegram settings." };
  if (!allow(`vip:${await clientIp()}`, 6, 60) || !allow("vip:all", 200, 60)) return { values, error: "Too many requests. Try again in one hour." };

  if (!canSave()) return { values, error: "VIP requests are not open on the website yet. Please send your MT5 ID to Ankita on Telegram." };

  const token = randomBytes(24).toString("hex");
  // A rejected ID can be sent again, for example after the deposit is done.
  const { changes } = run(
    `INSERT INTO vip_requests (mt5_id, name, telegram, token) VALUES (?, ?, ?, ?)
     ON CONFLICT (mt5_id) DO UPDATE SET name = excluded.name, telegram = excluded.telegram, token = excluded.token,
       status = 'pending', invite = '', created_at = datetime('now'), decided_at = NULL
     WHERE vip_requests.status = 'rejected'`,
    mt5, name, telegram, token,
  );
  if (!changes) return { values, field: "mt5", error: "This MT5 ID was already sent. If it is yours, message Ankita on Telegram." };
  return { token };
}

export async function checkVip(token) {
  const row = get("SELECT mt5_id, status, invite FROM vip_requests WHERE token = ?", String(token));
  if (!row) return null;
  return { mt5: row.mt5_id, status: row.status, invite: row.status === "approved" ? row.invite : "" };
}

export async function sendReview(_prev, form) {
  const field = (key, max) => String(form.get(key) || "").trim().slice(0, max);
  const values = { name: field("name", 60), place: field("place", 60), text: field("text", 400) };
  const rating = Number(form.get("rating"));
  if (![1, 2, 3, 4, 5].includes(rating)) return { values, error: "Choose your star rating." };
  if (!values.name) return { values, error: "Enter your name." };
  if (values.text.length < 10) return { values, error: "Write a little more about your experience." };
  if (!allow(`review:${await clientIp()}`, 3, 60) || !allow("review:all", 60, 60)) return { values, error: "Too many reviews were sent. Try again in one hour." };
  if (!canSave()) return { values, error: "Reviews are not open on the website yet. Please send yours to Ankita on Telegram." };
  run("INSERT INTO testimonials (position, name, place, text, rating, approved) VALUES (100, ?, ?, ?, ?, 0)", values.name, values.place, values.text, rating);
  return { sent: true };
}

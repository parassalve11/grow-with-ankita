"use server";
import { canSave, run } from "@/lib/db";
import { allow, clientIp } from "@/lib/rateLimit";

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

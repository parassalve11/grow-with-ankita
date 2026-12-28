import "server-only";
import { headers } from "next/headers";

const hits = new Map();

/** Counts a hit and returns false once `max` is passed inside the window. In memory, for one server. */
export function allow(key, max, minutes) {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (v.until < now) hits.delete(k);
  const entry = hits.get(key);
  if (!entry || entry.until < now) {
    hits.set(key, { count: 1, until: now + minutes * 60000 });
    return true;
  }
  return ++entry.count <= max;
}

export async function clientIp() {
  const h = await headers();
  return (h.get("x-forwarded-for") || "local").split(",").pop().trim();
}

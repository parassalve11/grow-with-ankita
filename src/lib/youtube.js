/** Accepts a YouTube link or a bare video ID. Returns the ID, or "" when it is not valid. */
export function youtubeId(input) {
  const value = String(input || "").trim();
  if (/^[\w-]{11}$/.test(value)) return value;
  return value.match(/^https?:\/\/(?:www\.|m\.)?(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|live\/|shorts\/|embed\/))([\w-]{11})(?![\w-])/)?.[1] || "";
}

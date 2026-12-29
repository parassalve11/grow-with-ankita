import "server-only";
import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { CHAPTERS, LINKS, LIVE_POSTER, SAMPLE_REVIEWS, VIP_MIN_DEPOSIT } from "@/data/site";

// Vercel has no permanent disk. The site still opens there with its starting content, but nothing new can be kept,
// so the forms and the admin panel check this first and never pretend that something was saved.
export const canSave = () => !process.env.VERCEL;

function open() {
  let file = ":memory:";
  if (canSave()) {
    file = resolve(/* turbopackIgnore: true */ process.cwd(), process.env.DB_FILE || "./data/site.db");
    mkdirSync(dirname(file), { recursive: true });
  }
  const db = new DatabaseSync(file);
  db.exec(`
    PRAGMA busy_timeout = 5000;
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS chapters (
      id INTEGER PRIMARY KEY, position INTEGER NOT NULL, title TEXT NOT NULL,
      text TEXT NOT NULL DEFAULT '', art TEXT NOT NULL, video TEXT NOT NULL DEFAULT ''
    );
    CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY, position INTEGER NOT NULL, name TEXT NOT NULL, place TEXT NOT NULL DEFAULT '', text TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS vip_requests (
      id INTEGER PRIMARY KEY, mt5_id TEXT NOT NULL UNIQUE, name TEXT NOT NULL, telegram TEXT NOT NULL,
      token TEXT NOT NULL UNIQUE, status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
      invite TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL DEFAULT (datetime('now')), decided_at TEXT
    );
  `);
  seed(db);
  return db;
}

// Runs once. A later start never brings back rows that were deleted in the admin panel.
function seed(db) {
  db.exec("BEGIN IMMEDIATE");
  try {
    if (!db.prepare("SELECT 1 FROM settings WHERE key = 'seeded'").get()) {
      const set = db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)");
      for (const [k, v] of Object.entries({ ...LINKS, livePoster: LIVE_POSTER, minDeposit: VIP_MIN_DEPOSIT, vipLink: "", seeded: "1" })) set.run(k, v);
      const chapter = db.prepare("INSERT INTO chapters (position, title, text, art) VALUES (?, ?, ?, ?)");
      CHAPTERS.forEach((c, i) => chapter.run(i + 1, c.title, c.text, c.art));
    }
    // Added later: the starting chapter is free. Runs once, then /admin decides.
    if (!db.prepare("SELECT 1 FROM pragma_table_info('chapters') WHERE name = 'free'").get()) {
      db.exec("ALTER TABLE chapters ADD COLUMN free INTEGER NOT NULL DEFAULT 0");
      db.exec("UPDATE chapters SET free = 1 WHERE id = (SELECT id FROM chapters ORDER BY position, id LIMIT 1)");
    }
    // Added later: star ratings, and reviews sent from the website that wait for approval.
    if (!db.prepare("SELECT 1 FROM pragma_table_info('testimonials') WHERE name = 'approved'").get()) {
      db.exec("ALTER TABLE testimonials ADD COLUMN rating INTEGER NOT NULL DEFAULT 0");
      db.exec("ALTER TABLE testimonials ADD COLUMN approved INTEGER NOT NULL DEFAULT 1");
    }
    // Added later: labelled sample reviews. Runs once, and never on top of real reviews.
    if (!db.prepare("SELECT 1 FROM settings WHERE key = 'sampleReviews'").get()) {
      if (!db.prepare("SELECT 1 FROM testimonials").get()) {
        const review = db.prepare("INSERT INTO testimonials (position, name, place, text, rating) VALUES (?, ?, ?, ?, 5)");
        SAMPLE_REVIEWS.forEach((text, i) => review.run(200 + i, `Sample student ${i + 1}`, "City", text));
      }
      db.exec("INSERT INTO settings (key, value) VALUES ('sampleReviews', '1')");
    }
    db.exec("COMMIT");
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }
}

export const db = () => (globalThis.__siteDb4 ??= open());

// Rows are copied to plain objects so they can be passed to client components.
export const all = (sql, ...args) => db().prepare(sql).all(...args).map((r) => ({ ...r }));
export const get = (sql, ...args) => db().prepare(sql).get(...args);
export const run = (sql, ...args) => db().prepare(sql).run(...args);

export const getSettings = () => Object.fromEntries(all("SELECT key, value FROM settings").map((r) => [r.key, r.value]));
export const getChapters = () => all("SELECT * FROM chapters ORDER BY position, id");
export const getTestimonials = () => all("SELECT id, name, place, text, rating FROM testimonials WHERE approved = 1 ORDER BY position, id");
export const getAllTestimonials = () => all("SELECT * FROM testimonials ORDER BY approved, position, id");

// Safe to send to the browser: leaves out vipLink.
export function getPublicLinks() {
  const { bytefx, telegramChannel, telegramChat, youtube, instagram } = getSettings();
  return { bytefx, telegramChannel, telegramChat, youtube, instagram };
}

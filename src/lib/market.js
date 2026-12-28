import "server-only";

const UA = { "User-Agent": "Mozilla/5.0 (compatible; NewsReader/1.0)" };
const FEEDS = ["https://www.investing.com/rss/news_11.rss", "https://www.investing.com/rss/news_1.rss"]; // commodities, forex
const CALENDAR = "https://nfs.faireconomy.media/ff_calendar_thisweek.json";
const AFFECTS = { USD: ["Gold", "Silver", "EURUSD", "GBPUSD", "USDJPY"], EUR: ["EURUSD", "EURGBP"], GBP: ["GBPUSD", "EURGBP"], JPY: ["USDJPY", "EURJPY"], INR: ["USDINR"] };

const cache = (globalThis.__marketCache ??= new Map());

/** Keeps an answer for `minutes`. If the source is down, the last good answer stays and it is tried again in 3 minutes. */
async function cached(key, minutes, load) {
  const old = cache.get(key);
  if (old && old.until > Date.now()) return old.value;
  const entry = { until: Date.now() + minutes * 60000 };
  entry.value = load().catch((err) => {
    console.error(`Market data (${key}): ${err.message}`);
    entry.until = Date.now() + 180000;
    return old?.value ?? null;
  });
  cache.set(key, entry);
  return entry.value;
}

async function read(url) {
  const res = await fetch(url, { headers: UA, cache: "no-store", signal: AbortSignal.timeout(7000) });
  if (!res.ok) throw new Error(`${res.status} from ${new URL(url).hostname}`);
  return res.text();
}

const NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
const decode = (s) => s.replace(/^<!\[CDATA\[|\]\]>$/g, "").replace(/&(?:#(\d+)|#x([\da-f]+)|(\w+));/gi, (m, d, h, n) => (d || h ? String.fromCodePoint(parseInt(d || h, d ? 10 : 16)) : NAMED[n] ?? m)).trim();
const tag = (xml, name) => decode(xml.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`))?.[1] ?? "");

const loadNews = async () => {
  const pages = await Promise.allSettled(FEEDS.map(read));
  if (pages.every((p) => p.status === "rejected")) throw pages[0].reason;
  const items = pages.filter((p) => p.status === "fulfilled").flatMap((p) => p.value.split("<item>").slice(1)).map((x) => ({
    title: tag(x, "title"), url: tag(x, "link"), author: tag(x, "author") || "Investing.com", time: Date.parse(`${tag(x, "pubDate").replace(" ", "T")}Z`),
  }));
  const seen = new Set();
  return items
    .filter((n) => n.title && n.url.startsWith("https://www.investing.com/") && n.time && !seen.has(n.url) && seen.add(n.url))
    .sort((a, b) => b.time - a.time).slice(0, 7);
};

const loadEvents = async () => JSON.parse(await read(CALENDAR)).filter((e) => e.impact === "High").map((e) => ({
  title: String(e.title), currency: String(e.country), time: Date.parse(e.date), forecast: e.forecast || "", previous: e.previous || "", affects: AFFECTS[e.country] ?? [],
}));

function ago(time) {
  const min = Math.max(1, Math.round((Date.now() - time) / 60000));
  if (min < 60) return `${min} min ago`;
  const h = Math.round(min / 60);
  if (h < 24) return `${h} hour${h > 1 ? "s" : ""} ago`;
  const d = Math.round(h / 24);
  return `${d} day${d > 1 ? "s" : ""} ago`;
}

const india = (options) => new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", ...options });
const day = india({ weekday: "long", day: "numeric", month: "short" });
const clock = india({ hour: "2-digit", minute: "2-digit", hour12: true });

export async function getMarket() {
  const [news, events] = await Promise.all([cached("news", 10, loadNews), cached("calendar", 60, loadEvents)]);
  return {
    news: (news ?? []).map((n) => ({ ...n, when: ago(n.time) })),
    events: events && events.filter((e) => e.time > Date.now() - 3600000).slice(0, 8).map((e) => ({ ...e, day: day.format(e.time), clock: clock.format(e.time) })),
  };
}

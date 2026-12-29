// Starting values. They fill the database once; after that, change them in /admin.
// The questions (FAQS) and START_VIDEOS are still edited here.
export const LINKS = {
  bytefx: "https://my.bytefx.com/client/register/AB500", // from her video descriptions, to be confirmed
  telegramChannel: "https://t.me/+rzlg2ta9IJExMWU1", // latest live uses t.me/growwith_ankita, to be confirmed
  telegramChat: "https://t.me/ankitanagane7",
  youtube: "https://www.youtube.com/@GrowWithAnkita",
  instagram: "https://www.instagram.com/ankita__nagane",
};

export const BYTEFX_LOGIN = "https://my.bytefx.com/login";

// Offer in the top bar. After `ends` the bar goes back to "Live gold trading on YouTube" by itself.
export const OFFER = {
  title: "End 2026 on a High Note!",
  coupon: "WINTERARC",
  ends: "2027-01-01T00:00:00+05:30",
  endsText: "31 December 2026 at midnight, India time",
};

// YouTube's automatic "live streams" playlist for the channel (UC... becomes UULV...): always newest first.
export const LIVE_PLAYLIST = "UULVZQf4qMe2xWAuc2ldu6J6Zg";
export const LIVE_POSTER = "e0CXlnDzzHk";

export const VIP_MIN_DEPOSIT = "$50";

export const START_VIDEOS = {
  open: { id: "5u1EvEbgE58", title: "How to open a ByteFX account" },
  deposit: { id: "Hnuk2uOdwAc", title: "How to deposit in ByteFX through UPI" },
};

// Chapter names come from Ankita. The descriptions are drafts for her to check.
export const CHAPTERS = [
  { art: "types", title: "Types of Trading", text: "Scalping, intraday, swing and positional. Find the one that fits the time you have." },
  { art: "candles", title: "Candlestick Patterns", text: "Read what buyers and sellers did inside every candle." },
  { art: "patterns", title: "Chart Patterns", text: "Spot shapes such as the head and shoulders, and know where they fail." },
  { art: "levels", title: "Support & Resistance", text: "Mark the zones where price has turned before." },
  { art: "trendline", title: "Trendline", text: "Draw it correctly, and trade with the direction of the market." },
  { art: "strategies", title: "3 Strategies", text: "Put it together: plan the entry, stop loss and target before you trade." },
];

export const faqs = (minDeposit) => [
  { q: "How do I get the course?", a: "The starting chapter is free. Open a chapter, tap the button and message Ankita on Telegram. She will reply with the details." },
  { q: "Which language is used?", a: "Ankita teaches mostly in Marathi, with common English trading terms." },
  { q: "Can I deposit through UPI?", a: "Yes. Watch the UPI deposit video on this page and follow it step by step." },
  { q: "How do I join the VIP group?", a: "Open a ByteFX account from this page, deposit " + minDeposit + " or more, then send your MT5 ID. After Ankita approves it, the group link appears on this page." },
  { q: "Is profit guaranteed?", a: "No. Nobody can guarantee profit in trading. Start small and only use money you can afford to lose." },
];

export const WHY = [
  { icon: "speech", title: "Taught in Marathi", text: "Trading ideas explained in the language you speak at home." },
  { icon: "live", title: "Real market, live", text: "Watch gold move and see how Ankita reads the chart." },
  { icon: "steps", title: "One clear order", text: "Start with the basics and move up chapter by chapter." },
  { icon: "shield", title: "Risk comes first", text: "Learn where your stop loss goes before you think about profit." },
  { icon: "play", title: "Free to start", text: "The starting chapter of the course is free, so you can try before you decide." },
  { icon: "chat", title: "Ask on Telegram", text: "Message Ankita directly when you want the course or need help." },
];

export const SUBSCRIBERS = "2.2K+"; // checked on 28 Dec 2026, update by hand

// Placeholders that fill the reviews section until real ones arrive. They go into the database once;
// after that, change or delete them in /admin under Testimonials.
export const SAMPLE_REVIEWS = [
  "Sample review. A student can say which lesson helped them read candles better.",
  "Sample review. A student can share how learning in Marathi made trading easier to understand.",
  "Sample review. A student can tell what they learned in a live gold session.",
  "Sample review. A student can explain how they plan a stop loss before every trade now.",
  "Sample review. A student can write about the free chapter and what they learned first.",
  "Sample review. A student can describe how Ankita answered their question on Telegram.",
];

export const TOPICS = [
  ["Candlesticks", "Support", "Resistance", "Trendlines", "Head and shoulders", "Double top", "Breakouts", "Timeframes", "Scalping", "Intraday", "Swing trading"],
  ["Gold (XAUUSD)", "Pips", "Lot size", "Leverage", "Stop loss", "Target", "Win rate", "Risk management", "TradingView", "MetaTrader 5", "Trading plan"],
];

export const NAV = [
  { label: "Courses", href: "/courses" },
  { label: "Live trading", href: "/#live" },
  { label: "Why Ankita", href: "/#why" },
  { label: "Mentor", href: "/#mentor" },
  { label: "Broker", href: "/#broker" },
  { label: "Market news", href: "/#news" },
  { label: "Community", href: "/#community" },
  { label: "Reviews", href: "/#students" },
  { label: "VIP group", href: "/#vip" },
  { label: "Questions", href: "/#faq" },
];

export const MISSION = {
  mission: "Make trading education simple for Marathi learners. Every idea is shown on a real chart, so you learn how the market behaves instead of listening to promises.",
  vision: "Students who can read the market themselves, respect their risk and follow their own plan, without waiting for someone else’s signal.",
};

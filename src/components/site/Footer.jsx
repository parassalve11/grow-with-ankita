import { NAV } from "@/data/site";
import Logo from "./Logo";
import Social from "./Social";

const ext = { target: "_blank", rel: "noopener noreferrer" };

export default function Footer({ links, chapters }) {
  return (
    <footer className="border-t border-line max-[860px]:pb-20">
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-8 text-base">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 text-muted">Trading education in simple Marathi, with real charts and live sessions.</p>
            <a href="/courses" className="btn btn-small mt-5">See the course</a>
          </div>
          <nav aria-label="Pages"><h3 className="text-lg">Explore</h3><ul className="mt-3 space-y-2">{NAV.map((n) => <li key={n.href}><a href={n.href} className="hover:underline">{n.label}</a></li>)}</ul></nav>
          <nav aria-label="Course chapters"><h3 className="text-lg">Course</h3><ul className="mt-3 space-y-2">{chapters.slice(0, 8).map((c) => <li key={c.id}><a href={`/courses/${c.id}`} className="hover:underline">{c.title}</a></li>)}</ul></nav>
          <div>
            <h3 className="text-lg">Contact</h3>
            <a href={links.telegramChat} {...ext} className="mt-3 inline-block hover:underline">Message Ankita on Telegram</a>
            <div className="mt-5 flex gap-2">
              {[["instagram", links.instagram, "Instagram"], ["youtube", links.youtube, "YouTube"], ["telegram", links.telegramChannel, "Telegram channel"]].map(([name, href, label]) => (
                <a key={label} href={href} {...ext} aria-label={label} className="rounded-full transition-transform hover:-translate-y-0.5"><Social name={name} className="h-11 w-11 rounded-full" /></a>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-12 rounded-xl border border-line p-5 text-sm leading-relaxed text-muted"><strong className="text-ink">Risk warning.</strong> Trading gold and forex on margin is high risk, and you can lose all your money. Everything here is for education only and is not financial advice. The ByteFX links on this site are referral links, and Ankita may earn a commission from them. Check the rules in your country before you open an account.</p>
        <p className="mt-6 text-sm text-muted">© 2026 Grow With Ankita</p>
      </div>
    </footer>
  );
}

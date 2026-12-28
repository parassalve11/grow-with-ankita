import { ArrowRight } from "lucide-react";
import { Mark } from "../Art";
import PinnedRow from "./PinnedRow";
import RuleArt from "./RuleArt";
import row from "./PinnedRow.module.css";
import s from "./TraderStory.module.css";

// General trading rules, drafted for Ankita to check.
const CARDS = [
  { art: "Levels", tint: "#dbeafe", title: "Mark your levels first.", body: "Draw support and resistance before you think about buying or selling." },
  { art: "Close", tint: "#fff1a8", title: "Wait for the candle to close.", body: "A moving candle can change its mind. Decide only after it closes." },
  { art: "Stop", tint: "#d1fae5", title: "Stop loss before entry.", body: "Know where you are wrong first. Then place the trade." },
  { art: "OnePercent", tint: "#ede9fe", title: "Risk only a small part.", body: "Risk about 1% of your account on one trade, so one loss cannot finish you." },
  { art: "Reward", tint: "#e0f2fe", title: "Aim for more than you risk.", body: "If you risk 1, look for 2. Skip the trade when the chart has no room." },
  { art: "TwoLosses", tint: "#ffe4d6", title: "Two losses, then stop.", body: "Close the chart for the day. Never trade to win the money back." },
  { art: "News", tint: "#fef3c7", title: "Stay out during big news.", body: "Gold can jump both ways in seconds. Let the market settle first." },
  { art: "Journal", tint: "#dcfce7", title: "Write down every trade.", body: "Your own notes show which mistake keeps coming back.", cta: true },
];

export default function TraderStory() {
  return (
    <PinnedRow titleId="story-title" eyebrow="8 simple rules" title={<>Stop guessing. Start trading <Mark>a system.</Mark></>} label="8 trading rules" count={CARDS.length}>
      {CARDS.map(({ art, tint, title, body, cta }, i) => (
        <article key={art} className={row.card} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${CARDS.length}`}>
          <div className={s.visual} style={{ background: tint }}><RuleArt name={art} /></div>
          <p className={s.kicker}>Rule {i + 1}</p>
          <h3 className={s.title}>{title}</h3>
          <p className={s.body}>{body}</p>
          {cta && <a href="/courses" className={s.cta}>Start the course <ArrowRight className="h-4 w-4" /></a>}
        </article>
      ))}
    </PinnedRow>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Mark } from "../Art";
import { Reveal } from "./Reveal";
import RuleArt from "./RuleArt";
import useDrag from "./useDrag";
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

// Same condition as .pin in the CSS file. Otherwise it is a normal carousel moved by hand.
const PINNED = "(prefers-reduced-motion: no-preference) and (min-height: 600px)";

export default function TraderStory() {
  const pinRef = useRef(null);
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const el = trackRef.current;
    const pin = pinRef.current;
    const media = window.matchMedia(PINNED);
    // While the section is held on screen, page scroll moves the cards sideways until the last one.
    const follow = () => {
      if (!media.matches) return;
      const room = pin.offsetHeight - pin.firstElementChild.offsetHeight;
      const done = Math.min(1, Math.max(0, -pin.getBoundingClientRect().top / room));
      el.scrollLeft = done * (el.scrollWidth - el.clientWidth);
    };
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      const step = el.firstElementChild.offsetWidth + 16;
      const end = el.scrollLeft >= max - 8;
      setActive(end ? CARDS.length - 1 : Math.min(CARDS.length - 1, Math.round(el.scrollLeft / step)));
      setEdges({ start: el.scrollLeft < 8, end });
    };
    const resize = () => { follow(); update(); };
    resize();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("scroll", follow, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("scroll", follow);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Dragging the cards moves the page scroll, so the cards and the page always agree.
  const from = useRef(null);
  const target = (total) => {
    const { y, left, low, high, ratio } = from.current;
    return ratio ? Math.min(high, Math.max(low, y - total * ratio)) : left - total;
  };
  const dragTo = (total, smooth) => {
    const to = target(total);
    if (!from.current.ratio) trackRef.current.scrollTo({ left: to, behavior: smooth ? "smooth" : "instant" });
    else if (window.__lenis) window.__lenis.scrollTo(to, { immediate: !smooth });
    else window.scrollTo({ top: to, behavior: smooth ? "smooth" : "instant" });
  };
  const total = useRef(0);
  useDrag(trackRef, {
    // Without the pin, fingers and trackpads already scroll the row by themselves.
    use: (e) => window.matchMedia(PINNED).matches || e.pointerType === "mouse",
    start: () => {
      const el = trackRef.current;
      const pin = pinRef.current;
      const room = pin.offsetHeight - pin.firstElementChild.offsetHeight;
      const top = window.scrollY + pin.getBoundingClientRect().top;
      const y = window.scrollY;
      from.current = { y, left: el.scrollLeft, low: Math.min(y, top), high: Math.max(y, top + room), ratio: window.matchMedia(PINNED).matches ? room / (el.scrollWidth - el.clientWidth) : 0 };
    },
    move: (distance) => { total.current = distance; dragTo(distance); },
    end: (speed) => { if (Math.abs(speed) > 0.1) dragTo(total.current + speed * 260, true); },
  });

  const go = (i) => {
    const el = trackRef.current;
    const pin = pinRef.current;
    const max = el.scrollWidth - el.clientWidth;
    const card = el.children[Math.max(0, Math.min(CARDS.length - 1, i))];
    const left = Math.min(max, card.offsetLeft - el.firstElementChild.offsetLeft);
    if (!window.matchMedia(PINNED).matches) return el.scrollTo({ left, behavior: "smooth" });
    const y = window.scrollY + pin.getBoundingClientRect().top + (left / max) * (pin.offsetHeight - pin.firstElementChild.offsetHeight);
    if (window.__lenis) window.__lenis.scrollTo(y);
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section ref={pinRef} aria-labelledby="story-title" className={s.pin}>
      <div className={s.stick}>
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-end justify-between gap-5 px-4">
        <Reveal>
          <p className="text-sm font-semibold text-brand-700">8 simple rules</p>
          <h2 id="story-title" className="mt-2 text-3xl leading-snug font-extrabold tracking-tight text-ink sm:text-4xl md:text-[44px]">
            Stop guessing. Start trading <Mark>a system.</Mark>
          </h2>
        </Reveal>
        <div className="flex items-center gap-2 max-sm:hidden">
          <button type="button" aria-label="Previous card" className={s.nav} disabled={edges.start} onClick={() => go(active - 1)}>
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" aria-label="Next card" className={s.nav} disabled={edges.end} onClick={() => go(active + 1)}>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div ref={trackRef} className={`${s.track} mt-6 sm:mt-8`} role="region" aria-roledescription="carousel" aria-label="8 trading rules" tabIndex={0}>
        {CARDS.map(({ art, tint, title, body, cta }, i) => (
          <article key={art} className={s.card} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${CARDS.length}`}>
            <div className={s.visual} style={{ background: tint }}>
              <RuleArt name={art} />
            </div>
            <p className={s.kicker}>
              Rule {i + 1}
            </p>
            <h3 className={s.title}>{title}</h3>
            <p className={s.body}>{body}</p>
            {cta && (
              <a href="/courses" className={s.cta}>
                Start the course <ArrowRight className="h-4 w-4" />
              </a>
            )}
          </article>
        ))}
      </div>

      <div className="mt-2 flex justify-center gap-1.5">
        {CARDS.map((c, i) => (
          <button key={c.art} type="button" aria-label={`Go to card ${i + 1}`} aria-current={i === active} className={s.dot} onClick={() => go(i)} />
        ))}
      </div>
      </div>
    </section>
  );
}

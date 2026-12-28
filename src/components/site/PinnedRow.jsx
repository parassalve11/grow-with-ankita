"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "./Reveal";
import useDrag from "./useDrag";
import s from "./PinnedRow.module.css";

// Same condition as .pin in the CSS file. Otherwise it is a normal carousel moved by hand.
const PINNED = "(prefers-reduced-motion: no-preference) and (min-height: 600px)";

/** A row of cards that is held on screen while the page scroll moves it sideways, first card to last. Children: one element per card, using s.card for the width. */
export default function PinnedRow({ id, titleId, eyebrow, title, sub, label, count, action, children }) {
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
      const done = room > 0 ? Math.min(1, Math.max(0, -pin.getBoundingClientRect().top / room)) : 0;
      el.scrollLeft = done * (el.scrollWidth - el.clientWidth);
    };
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      const step = el.firstElementChild.offsetWidth + 16;
      const end = el.scrollLeft >= max - 8;
      setActive(end ? count - 1 : Math.min(count - 1, Math.round(el.scrollLeft / step)));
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
  }, [count]);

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
      from.current = { y, left: el.scrollLeft, low: Math.min(y, top), high: Math.max(y, top + room), ratio: window.matchMedia(PINNED).matches && room > 0 ? room / (el.scrollWidth - el.clientWidth) : 0 };
    },
    move: (distance) => { total.current = distance; dragTo(distance); },
    end: (speed) => { if (Math.abs(speed) > 0.1) dragTo(total.current + speed * 260, true); },
  });

  const go = (i) => {
    const el = trackRef.current;
    const pin = pinRef.current;
    const max = el.scrollWidth - el.clientWidth;
    const card = el.children[Math.max(0, Math.min(count - 1, i))];
    const left = Math.min(max, card.offsetLeft - el.firstElementChild.offsetLeft);
    if (max <= 0) return;
    if (!window.matchMedia(PINNED).matches) return el.scrollTo({ left, behavior: "smooth" });
    const y = window.scrollY + pin.getBoundingClientRect().top + (left / max) * (pin.offsetHeight - pin.firstElementChild.offsetHeight);
    if (window.__lenis) window.__lenis.scrollTo(y);
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  // Moving through the links with the keyboard brings their card into view.
  const focus = (e) => {
    if (e.target === trackRef.current || !e.target.matches(":focus-visible")) return;
    go([...trackRef.current.children].findIndex((card) => card.contains(e.target)));
  };

  const fits = edges.start && edges.end;
  return (
    <section ref={pinRef} id={id} aria-labelledby={titleId} className={s.pin} style={{ "--n": count }}>
      <div className={s.stick}>
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-end justify-between gap-5 px-4">
          <Reveal>
            <p className={`${s.extra} text-sm font-semibold text-brand-700`}>{eyebrow}</p>
            <h2 id={titleId} className="mt-2 text-3xl leading-snug font-extrabold tracking-tight text-ink sm:text-4xl md:text-[40px]">{title}</h2>
            {sub && <p className={`${s.extra} mt-2 text-base text-muted sm:text-lg`}>{sub}</p>}
          </Reveal>
          <div className="flex items-center gap-2 max-sm:hidden">
            {action && <div className="mr-2">{action}</div>}
            {!fits && <>
              <button type="button" aria-label="Previous card" className={s.nav} disabled={edges.start} onClick={() => go(active - 1)}><ChevronLeft className="h-5 w-5" /></button>
              <button type="button" aria-label="Next card" className={s.nav} disabled={edges.end} onClick={() => go(active + 1)}><ChevronRight className="h-5 w-5" /></button>
            </>}
          </div>
        </div>

        <div ref={trackRef} className={`${s.track} mt-6 sm:mt-8`} role="region" aria-roledescription="carousel" aria-label={label} tabIndex={0} onFocus={focus}>{children}</div>

        {!fits && (
          <div className="mt-2 flex justify-center gap-1.5">
            {Array.from({ length: count }, (_, i) => (
              <button key={i} type="button" aria-label={`Go to card ${i + 1}`} aria-current={i === active} className={s.dot} onClick={() => go(i)} />
            ))}
          </div>
        )}
        {action && <div className={`${s.extra} mt-5 text-center sm:hidden`}>{action}</div>}
      </div>
    </section>
  );
}

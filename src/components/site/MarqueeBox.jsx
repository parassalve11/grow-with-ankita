"use client";
import { useEffect, useRef } from "react";
import useDrag from "./useDrag";

/** Lets visitors drag a Marquee. It moves the running CSS animation forwards or backwards, so the loop never breaks. */
export default function MarqueeBox({ className, children }) {
  const ref = useRef(null);
  const frame = useRef(0);

  useEffect(() => {
    // The repeated cards look the same, so they must be clickable too. They stay hidden from the keyboard and screen readers.
    for (const copy of ref.current.querySelectorAll("[inert]")) {
      copy.inert = false;
      copy.setAttribute("aria-hidden", "true");
      for (const link of copy.querySelectorAll("a, button")) link.tabIndex = -1;
    }
    return () => cancelAnimationFrame(frame.current);
  }, []);

  const shift = (px) => {
    const row = ref.current.firstElementChild;
    const animation = row.getAnimations()[0];
    if (!animation) { ref.current.scrollLeft -= px; return; } // reduced motion: a normal scrolling row
    const { duration, direction } = animation.effect.getTiming();
    const time = animation.currentTime + (px / (row.offsetWidth / 2)) * duration * (direction === "reverse" ? 1 : -1);
    animation.currentTime = ((time % duration) + duration) % duration;
  };

  useDrag(ref, {
    use: (e) => ref.current.firstElementChild.getAnimations().length > 0 || e.pointerType === "mouse",
    start: () => cancelAnimationFrame(frame.current),
    move: (_, step) => shift(step),
    end: (speed) => {
      let last = performance.now();
      const glide = (now) => {
        const time = Math.max(0, Math.min(40, now - last));
        last = now;
        shift(speed * time);
        speed *= Math.exp(-time / 260);
        if (Math.abs(speed) > 0.02) frame.current = requestAnimationFrame(glide);
      };
      frame.current = requestAnimationFrame(glide);
    },
  });

  return <div ref={ref} className={className}>{children}</div>;
}

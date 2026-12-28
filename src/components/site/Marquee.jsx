import { Children } from "react";
import MarqueeBox from "./MarqueeBox";

/** Endless sideways scroll; pauses on hover and keyboard focus, and can be dragged. Short lists are repeated so there is never a gap. */
export default function Marquee({ children, reverse = false, speed = 40, gap = 20, min = 6, className = "" }) {
  const items = Children.toArray(children);
  const times = Math.max(1, Math.ceil(min / items.length));
  const copies = Array.from({ length: times * 2 }, (_, i) => i);
  return (
    <MarqueeBox className={`marquee-box overflow-hidden ${className}`}>
      <div className="marquee flex w-max" style={{ animationDuration: `${speed}s`, animationDirection: reverse ? "reverse" : "normal" }}>
        {copies.map((i) => <div key={i} className="flex" style={{ gap, paddingRight: gap }} inert={i > 0}>{items}</div>)}
      </div>
    </MarqueeBox>
  );
}

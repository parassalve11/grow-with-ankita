import { useEffect, useRef } from "react";

/**
 * Sideways control for a row of cards: drag with the mouse or a finger, or swipe sideways on a trackpad.
 * start(), move(total, step) and end(speed in px per ms) get the pointer's distance; use(event) can refuse a drag.
 */
export default function useDrag(ref, handlers) {
  const latest = useRef(handlers);
  useEffect(() => { latest.current = handlers; });

  useEffect(() => {
    const el = ref.current;
    let drag = null;
    let moved = false; // the last press was a drag, so it must not open a link

    const down = (e) => {
      moved = false;
      if (e.button !== 0 || !e.isPrimary || latest.current.use?.(e) === false) return;
      drag = { id: e.pointerId, x0: e.clientX, x: e.clientX, t: e.timeStamp, v: 0 };
    };
    const move = (e) => {
      if (e.pointerId !== drag?.id) return;
      if (!moved) {
        if (Math.abs(e.clientX - drag.x0) < 6) return;
        moved = true;
        el.setPointerCapture(e.pointerId);
        el.dataset.dragging = "";
        latest.current.start?.();
      }
      const step = e.clientX - drag.x;
      const time = Math.max(1, e.timeStamp - drag.t);
      drag.v = 0.6 * (step / time) + 0.4 * drag.v;
      drag.x = e.clientX;
      drag.t = e.timeStamp;
      latest.current.move(e.clientX - drag.x0, step);
    };
    const up = (e) => {
      if (e.pointerId !== drag?.id) return;
      const speed = e.timeStamp - drag.t > 80 ? 0 : drag.v; // held still before letting go
      drag = null;
      if (!moved) return;
      delete el.dataset.dragging;
      latest.current.end?.(speed);
    };
    const click = (e) => { if (moved && e.detail) { e.preventDefault(); e.stopPropagation(); } moved = false; };
    const wheel = (e) => {
      if (e.shiftKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY) || latest.current.use?.(e) === false) return;
      e.preventDefault();
      latest.current.start?.();
      latest.current.move(-e.deltaX, -e.deltaX);
    };
    const still = (e) => e.preventDefault(); // no ghost image of a link or photo

    const events = { pointerdown: down, pointermove: move, pointerup: up, pointercancel: up, dragstart: still };
    for (const name in events) el.addEventListener(name, events[name]);
    el.addEventListener("click", click, true);
    el.addEventListener("wheel", wheel, { passive: false });
    return () => {
      for (const name in events) el.removeEventListener(name, events[name]);
      el.removeEventListener("click", click, true);
      el.removeEventListener("wheel", wheel);
    };
  }, [ref]);
}

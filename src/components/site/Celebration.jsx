"use client";

import { useEffect, useRef } from "react";

const COLORS = ["#ffd60a", "#7c3aed", "#a78bfa", "#10b981", "#38bdf8", "#f97316"];

/**
 * Giveaway-style celebration: two confetti cannons fire ribbons and paper from the bottom
 * corners, then everything flutters down. Plays once each time `fire` changes to a new value.
 */
export default function Celebration({ fire, duration = 4200 }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!fire) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cv = ref.current;
    const ctx = cv.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = window.innerWidth;
    const H = window.innerHeight;
    cv.width = W * dpr;
    cv.height = H * dpr;
    ctx.scale(dpr, dpr);

    const rand = (a, b) => a + Math.random() * (b - a);
    const parts = [];
    const cannon = (x, dir, n) => {
      for (let i = 0; i < n; i++) {
        const angle = (-Math.PI / 2) + dir * rand(0.15, 0.75);
        const speed = rand(11, 22);
        const ribbon = Math.random() < 0.35;
        parts.push({
          x, y: H + 10,
          vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
          w: ribbon ? rand(4, 6) : rand(6, 11), h: ribbon ? rand(18, 34) : rand(8, 14),
          rot: rand(0, Math.PI * 2), vr: rand(-0.25, 0.25),
          tilt: rand(0, Math.PI * 2), vt: rand(0.08, 0.2),
          color: COLORS[(Math.random() * COLORS.length) | 0],
          ribbon, round: !ribbon && Math.random() < 0.2,
        });
      }
    };
    cannon(0, 1, 140);
    cannon(W, -1, 140);
    // a soft rain from the top a moment later
    const rain = setTimeout(() => {
      for (let i = 0; i < 90; i++) {
        parts.push({
          x: rand(0, W), y: rand(-H * 0.4, -10), vx: rand(-1, 1), vy: rand(1, 3),
          w: rand(5, 9), h: rand(10, 24), rot: rand(0, 6.28), vr: rand(-0.15, 0.15),
          tilt: rand(0, 6.28), vt: rand(0.08, 0.18), color: COLORS[(Math.random() * COLORS.length) | 0],
          ribbon: Math.random() < 0.5, round: false,
        });
      }
    }, 450);

    const start = performance.now();
    let raf;
    const frame = (now) => {
      const t = now - start;
      ctx.clearRect(0, 0, W, H);
      const fade = Math.max(0, Math.min(1, (duration - t) / 700));
      ctx.globalAlpha = fade;
      for (const p of parts) {
        p.vy += 0.32;            // gravity
        p.vx *= 0.985;           // air drag
        p.vy = Math.min(p.vy, 4.2 + (p.ribbon ? 0 : 1));
        p.x += p.vx + Math.sin(p.tilt) * 0.8;
        p.y += p.vy;
        p.rot += p.vr;
        p.tilt += p.vt;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, Math.cos(p.tilt)); // flip effect
        ctx.fillStyle = p.color;
        if (p.round) {
          ctx.beginPath();
          ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.ribbon) {
          // wavy streamer
          ctx.beginPath();
          ctx.moveTo(-p.w / 2, -p.h / 2);
          ctx.quadraticCurveTo(p.w * 1.6, 0, -p.w / 2, p.h / 2);
          ctx.lineTo(p.w / 2, p.h / 2);
          ctx.quadraticCurveTo(p.w * 2.6, 0, p.w / 2, -p.h / 2);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        }
        ctx.restore();
      }
      if (t < duration) raf = requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, W, H);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(rain);
      ctx.clearRect(0, 0, W, H);
    };
  }, [fire, duration]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80] h-screen w-screen" />;
}

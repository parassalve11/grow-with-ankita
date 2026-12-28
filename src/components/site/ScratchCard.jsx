"use client";
import { useEffect, useRef, useState } from "react";
import { SURPRISE } from "@/data/site";
import Celebration from "./Celebration";
import { SectionHeading } from "./Reveal";
import Thumb from "./Thumb";

const CLEAR_AT = 0.45; // share of the cover to scratch away before it opens

function paintCover(cv) {
  const { width, height } = cv.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  cv.width = width * dpr;
  cv.height = height * dpr;
  const ctx = cv.getContext("2d");
  const font = getComputedStyle(document.body).fontFamily;
  ctx.scale(dpr, dpr);
  const foil = ctx.createLinearGradient(0, 0, width, height);
  [[0, "#5b21b6"], [0.35, "#7c3aed"], [0.5, "#a78bfa"], [0.65, "#7c3aed"], [1, "#4c1d95"]].forEach(([at, colour]) => foil.addColorStop(at, colour));
  ctx.fillStyle = foil;
  ctx.fillRect(0, 0, width, height);
  ctx.save();
  ctx.rotate(-0.3);
  ctx.font = `800 15px ${font}`;
  ctx.fillStyle = "rgba(255,255,255,.13)";
  for (let y = -height; y < height * 2; y += 40) for (let x = -width; x < width * 2; x += 180) ctx.fillText("Grow With Ankita", x + (y % 80 ? 90 : 0), y);
  ctx.restore();
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.font = `800 30px ${font}`;
  ctx.fillText("Scratch here", width / 2, height / 2 + 30);
  ctx.font = `500 16px ${font}`;
  ctx.fillText("Use your finger or mouse", width / 2, height / 2 + 60);
  // small gift above the words
  ctx.save();
  ctx.translate(width / 2 - 26, height / 2 - 62);
  ctx.fillStyle = "#ffd60a";
  ctx.fillRect(4, 20, 44, 32);
  ctx.fillRect(0, 8, 52, 13);
  ctx.fillStyle = "#5b21b6";
  ctx.fillRect(22, 8, 8, 44);
  ctx.strokeStyle = "#ffd60a";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(15, 0, 11, 7, 0.4, 0, 7);
  ctx.ellipse(37, 0, 11, 7, -0.4, 0, 7);
  ctx.stroke();
  ctx.restore();
}

export default function ScratchCard() {
  const canvas = useRef(null);
  const last = useRef(null);
  const [open, setOpen] = useState(false);
  const [fire, setFire] = useState(0);

  useEffect(() => { document.fonts.ready.then(() => canvas.current && !last.current && paintCover(canvas.current)); }, []);

  const reveal = () => { setOpen(true); setFire((f) => f + 1); };
  const point = (e) => { const r = e.currentTarget.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const scratch = (e) => {
    if (!last.current || open) return;
    const ctx = canvas.current.getContext("2d");
    const p = point(e);
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineWidth = 48;
    ctx.beginPath();
    ctx.moveTo(...last.current);
    ctx.lineTo(...p);
    ctx.stroke();
    last.current = p;
  };
  const finish = () => {
    if (!last.current || open) return;
    last.current = null;
    const { width, height } = canvas.current;
    const px = canvas.current.getContext("2d").getImageData(0, 0, width, height).data;
    let clear = 0, total = 0;
    for (let i = 3; i < px.length; i += 64) { total++; if (px[i] === 0) clear++; }
    if (clear / total > CLEAR_AT) reveal();
  };

  return (
    <section id="surprise" className="py-16 sm:py-18">
      <Celebration fire={fire} />
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading center title="A small surprise" highlight="for you" sub="Scratch the card to find a gold trading tip." />
        <div className="relative mx-auto mt-9 w-full max-w-lg select-none rounded-3xl bg-violet-700 p-2">
          <div className="relative aspect-[16/12] overflow-hidden rounded-2xl bg-white">
            <div className="absolute inset-0 grid bg-violet-50 content-center justify-items-center gap-3 p-5 text-center" inert={!open}>
              <div className="w-3/5"><Thumb video={SURPRISE.video} /></div>
              <p className="text-lg leading-snug font-extrabold">{SURPRISE.title}</p>
              <a href={`https://www.youtube.com/watch?v=${SURPRISE.video}`} target="_blank" rel="noopener noreferrer" className="btn btn-main btn-small">Watch the video</a>
            </div>
            <canvas ref={canvas} aria-hidden="true" className={`absolute inset-0 h-full w-full cursor-grab touch-none transition-opacity duration-500 ${open ? "pointer-events-none opacity-0" : ""}`}
              onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); last.current = point(e); scratch(e); }} onPointerMove={scratch} onPointerUp={finish} onPointerCancel={finish} />
          </div>
          <div className="flex min-h-11 items-center justify-center text-base font-semibold text-white">
            {open ? <span role="status">Enjoy the lesson</span> : <button type="button" onClick={reveal} className="min-h-11 px-4 underline underline-offset-4 focus-visible:outline-white">Open without scratching</button>}
          </div>
        </div>
      </div>
    </section>
  );
}

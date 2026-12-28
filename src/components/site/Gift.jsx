"use client";
import { useState } from "react";
import { Link2 } from "lucide-react";
import { TelegramIcon } from "./BrandIcons";
import { Reveal } from "./Reveal";

const TEXT = "Learn gold trading in simple Marathi with Ankita. The starting chapter is free.";

function GiftArt() {
  return (
    <svg viewBox="0 0 420 380" aria-hidden="true" className="gift-art mx-auto w-full max-w-md">
      <ellipse cx="210" cy="348" rx="150" ry="16" fill="#0b5c45" />
      <g className="float-a">
        <rect x="42" y="48" width="132" height="96" rx="14" fill="#fff" transform="rotate(-9 108 96)" />
        <g transform="rotate(-9 108 96)" strokeWidth="4" strokeLinecap="round">
          <path d="M70 76v44M96 66v44M122 78v38M148 60v44" stroke="#000" />
          <rect x="63" y="86" width="14" height="24" rx="3" fill="#ffd60a" /><rect x="89" y="76" width="14" height="24" rx="3" fill="#7c3aed" /><rect x="115" y="86" width="14" height="22" rx="3" fill="#ffd60a" /><rect x="141" y="70" width="14" height="24" rx="3" fill="#10b981" />
        </g>
      </g>
      <g className="float-b">
        <rect x="246" y="30" width="126" height="84" rx="14" fill="#ffd60a" transform="rotate(8 309 72)" />
        <path d="M298 50v44l36-22z" transform="rotate(8 309 72)" fill="#000" />
      </g>
      <g className="float-a">
        <circle cx="212" cy="66" r="30" fill="#ffd60a" stroke="#fff" strokeWidth="5" /><path d="M200 78V62M212 82V52M224 72V58" stroke="#000" strokeWidth="6" strokeLinecap="round" />
      </g>
      <rect x="98" y="198" width="224" height="146" rx="12" fill="#7c3aed" />
      <rect x="98" y="198" width="224" height="26" fill="#5b21b6" />
      <rect x="190" y="198" width="40" height="146" fill="#ffd60a" />
      <g transform="rotate(-4 210 176)">
        <rect x="82" y="156" width="256" height="46" rx="10" fill="#8b5cf6" /><rect x="188" y="156" width="44" height="46" fill="#ffd60a" />
        <path d="M210 156c-14-42-74-46-70-18 2 16 40 20 70 18zM210 156c14-42 74-46 70-18-2 16-40 20-70 18z" fill="#ffd60a" stroke="#e0b400" strokeWidth="5" strokeLinejoin="round" /><circle cx="210" cy="152" r="11" fill="#e0b400" />
      </g>
      <g fill="#fff"><path d="M36 214l6 14 14 6-14 6-6 14-6-14-14-6 14-6z" /><path d="M382 176l5 12 12 5-12 5-5 12-5-12-12-5 12-5z" /></g>
      <g fill="#ffd60a"><circle cx="68" cy="296" r="7" /><circle cx="364" cy="258" r="7" /></g>
    </svg>
  );
}

export default function Gift() {
  const [note, setNote] = useState("");
  const open = (make) => () => window.open(make(encodeURIComponent(window.location.origin), encodeURIComponent(TEXT)), "_blank", "noopener,noreferrer");
  async function copy() {
    const url = window.location.origin;
    try {
      await navigator.clipboard.writeText(url);
      setNote("Link copied. Paste it in any chat.");
    } catch {
      setNote(`Copy this link: ${url}`);
    }
  }
  return (
    <section className="px-4 py-16 sm:py-18" id="share">
      <Reveal className="mx-auto grid max-w-6xl items-center gap-8 overflow-hidden rounded-3xl bg-[#0f7a5c] px-6 py-12 text-white sm:px-12 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <h2>Share the gift of <span className="slab">learning</span></h2>
          <p className="mt-5 max-w-xl text-lg">Know someone who wants to start trading the right way? Send them this page. Learn together, compare your charts and keep each other away from careless trades.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={open((u, t) => `https://wa.me/?text=${t}%20${u}`)} className="btn gap-2.5 bg-white! text-black! hover:bg-sun-500!">
              <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true"><path fill="#25d366" d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2z" /><path fill="#fff" d="M8.700 7.200c-.3 0-.7.1-1 .5-.4.500-1 1.200-1 2.500s1 2.700 1.200 2.900c.1.200 2 3.100 4.900 4.200 2.400.9 2.900.7 3.400.6.500 0 1.700-.7 1.900-1.300.2-.7.2-1.200.2-1.300-.1-.2-.3-.2-.5-.4l-1.800-.8c-.3-.1-.5-.1-.7.1l-.8 1c-.1.200-.3.200-.6.100-.3-.2-1.100-.4-2.200-1.300-.8-.7-1.300-1.600-1.500-1.900-.1-.2 0-.4.100-.5l.6-.7.300-.5c.1-.2 0-.4 0-.5l-.9-2.100c-.2-.5-.4-.6-.6-.6z" /></svg>
              WhatsApp
            </button>
            <button type="button" onClick={open((u, t) => `https://t.me/share/url?url=${u}&text=${t}`)} className="btn gap-2.5 bg-white! text-black! hover:bg-sun-500!"><TelegramIcon className="h-6 w-6 text-[#229ed9]" /> Telegram</button>
            <button type="button" onClick={copy} className="btn gap-2.5"><Link2 className="h-5 w-5" aria-hidden="true" /> Copy link</button>
          </div>
          <p role="status" className="mt-3 min-h-6 text-base">{note}</p>
        </div>
        <GiftArt />
      </Reveal>
    </section>
  );
}

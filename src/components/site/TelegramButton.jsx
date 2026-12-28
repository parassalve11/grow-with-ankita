"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Floating Telegram button. On phones and tablets it hides while the hero is on screen, so it never covers the hero badges. */
export default function TelegramButton({ href, children }) {
  const path = usePathname();
  const [overHero, setOverHero] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("#top");
    if (!hero) { setOverHero(false); return; }
    const observer = new IntersectionObserver(([entry]) => setOverHero(entry.isIntersecting));
    observer.observe(hero);
    return () => observer.disconnect();
  }, [path]);

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Message Ankita on Telegram"
      className={`fixed right-5 bottom-5 z-40 rounded-full border-2 border-white transition-[opacity,visibility] duration-200 max-[860px]:bottom-24 ${overHero ? "max-[1100px]:invisible max-[1100px]:opacity-0" : ""}`}>
      {children}
    </a>
  );
}

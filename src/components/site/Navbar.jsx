"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ChevronDown, LayoutGrid, Menu, Radio, X } from "lucide-react";
import { NAV, OFFER } from "@/data/site";
import Logo from "./Logo";
import OfferBar from "./OfferBar";
import Social from "./Social";

const ext = { target: "_blank", rel: "noopener noreferrer" };

export default function Navbar({ links, now }) {
  const [offer, setOffer] = useState(now < Date.parse(OFFER.ends));
  const endOffer = useCallback(() => setOffer(false), []);
  const [bar, setBar] = useState(true);
  const [drawer, setDrawer] = useState(false);
  const [explore, setExplore] = useState(false);
  const [hidden, setHidden] = useState(false);
  const header = useRef(null);
  const drawerBox = useRef(null);
  const { scrollY, scrollYProgress } = useScroll();

  // The hero uses this height to fill exactly one screen.
  useEffect(() => {
    const ro = new ResizeObserver(() => document.documentElement.style.setProperty("--header-h", `${header.current?.offsetHeight ?? 0}px`));
    ro.observe(header.current);
    return () => ro.disconnect();
  }, []);

  // Hide while scrolling down, show again on any scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (y < 140 || y < prev - 4) setHidden(false);
    else if (y > prev + 4) setHidden(true);
  });

  useEffect(() => {
    if (!drawer) return;
    const box = drawerBox.current;
    box.showModal();
    window.__lenis?.stop();
    return () => window.__lenis?.start();
  }, [drawer]);

  const closeDrawer = () => { drawerBox.current?.close(); setDrawer(false); };

  return (
    <>
      <motion.header ref={header} className="sticky top-0 z-50" initial={false} animate={{ y: hidden && !explore ? "-100%" : "0%" }} transition={{ duration: 0.3 }} onFocus={() => setHidden(false)}>
        {bar && (
          <div className="relative bg-black text-white">
            {offer ? <OfferBar offer={OFFER} now={now} chat={links.telegramChat} onEnd={endOffer} /> : <div className="mx-auto flex min-h-10 max-w-6xl items-center justify-center gap-4 px-11 py-1 text-sm">
              <Radio className="hidden h-4 w-4 text-sun-500 sm:block" aria-hidden="true" />
              <span>Live gold trading on YouTube</span>
              <a href="/#live" className="shrink-0 rounded-full bg-sun-500 px-3 py-0.5 font-semibold text-black hover:bg-white">Watch</a>
            </div>}
            <button onClick={() => setBar(false)} aria-label="Close announcement" className="absolute top-1/2 right-2 grid h-9 w-9 -translate-y-1/2 place-items-center focus-visible:outline-white"><X className="h-4 w-4" /></button>
          </div>
        )}
        <nav aria-label="Main" className="border-b border-line bg-white">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
            <div className="flex items-center gap-2">
              <button onClick={() => setDrawer(true)} aria-label="Open menu" className="grid h-11 w-11 place-items-center rounded-lg hover:bg-brand-50"><Menu className="h-5 w-5" /></button>
              <Logo />
            </div>
            <div className="flex items-center gap-1">
              <a href="/courses" className="hidden rounded-lg px-3 py-2 text-base font-medium hover:bg-brand-50 md:block">Courses</a>
              <div className="relative hidden md:block" onMouseEnter={() => setExplore(true)} onMouseLeave={() => setExplore(false)} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setExplore(false)} onKeyDown={(e) => e.key === "Escape" && setExplore(false)}>
                <button aria-expanded={explore} onClick={() => setExplore(true)} className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-base font-medium hover:bg-brand-50">
                  <LayoutGrid className="h-4 w-4" /> Explore <ChevronDown className={`h-4 w-4 transition-transform ${explore ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {explore && (
                    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} className="absolute right-0 w-56 rounded-2xl border border-line bg-white p-2 shadow-xl">
                      {NAV.map((n) => <a key={n.href} href={n.href} onClick={() => setExplore(false)} className="block rounded-xl px-3 py-2 text-base hover:bg-sun-500">{n.label}</a>)}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <a href={links.bytefx} {...ext} className="btn btn-main btn-small ml-2 max-sm:hidden!">Open account</a>
            </div>
          </div>
          <motion.div style={{ scaleX: scrollYProgress }} className="h-[3px] origin-left bg-sun-500" />
        </nav>
      </motion.header>

      {drawer && (
        <dialog ref={drawerBox} aria-label="Menu" onClose={() => setDrawer(false)} onClick={(e) => e.target === drawerBox.current && closeDrawer()} className="m-0 h-dvh max-h-none w-80 max-w-[85vw] bg-white p-0 backdrop:bg-black/50">
          <motion.div initial={{ x: -60 }} animate={{ x: 0 }} transition={{ duration: 0.25 }} className="flex min-h-full flex-col p-5">
            <div className="flex items-center justify-between">
              <Logo />
              <button onClick={closeDrawer} aria-label="Close menu" className="grid h-11 w-11 place-items-center rounded-lg hover:bg-brand-50"><X className="h-5 w-5" /></button>
            </div>
            <nav aria-label="All sections" className="mt-6">
              {NAV.map((n) => <a key={n.href} href={n.href} onClick={closeDrawer} className="block rounded-xl px-4 py-3 text-lg font-medium hover:bg-sun-500">{n.label}</a>)}
            </nav>
            <a href={links.bytefx} {...ext} className="btn btn-main mt-auto">Open ByteFX account</a>
            <a href={links.telegramChannel} {...ext} className="btn mt-3"><Social name="telegram" className="mr-2.5 h-7 w-7 rounded-full" /> Join free Telegram</a>
          </motion.div>
        </dialog>
      )}
    </>
  );
}

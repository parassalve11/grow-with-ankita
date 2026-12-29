"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Check, X } from "lucide-react";
import styles from "./Welcome.module.css";

const KEY = "gwa_welcome_seen:v2";

export default function Welcome({ bytefx, freeChapter }) {
  const box = useRef(null);
  const backdropPress = useRef(false);
  const courseHref = freeChapter ? `/courses/${freeChapter.id}` : "/courses";

  useEffect(() => {
    const dialog = box.current;
    const preview = new URLSearchParams(window.location.search).get("preview") === "welcome";
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === "1"; } catch { /* The popup still works without storage. */ }
    if (seen && !preview) return;

    let savedScroll = null;
    let pausedLenis = null;
    const releaseScroll = () => {
      if (savedScroll) {
        document.documentElement.style.overflow = savedScroll.overflow;
        document.documentElement.style.scrollbarGutter = savedScroll.gutter;
        savedScroll = null;
      }
      pausedLenis?.start();
      pausedLenis = null;
    };
    dialog.addEventListener("close", releaseScroll);

    const timer = window.setTimeout(() => {
      if (document.querySelector("dialog[open]") || document.activeElement?.matches("input, textarea, select, iframe, [contenteditable='true']")) return;
      dialog.showModal();
      dialog.scrollTop = 0;
      savedScroll = {
        overflow: document.documentElement.style.overflow,
        gutter: document.documentElement.style.scrollbarGutter,
      };
      document.documentElement.style.scrollbarGutter = "stable";
      document.documentElement.style.overflow = "hidden";
      if (window.__lenis && !window.__lenis.isStopped) {
        pausedLenis = window.__lenis;
        pausedLenis.stop();
      }
      if (!preview) {
        try { sessionStorage.setItem(KEY, "1"); } catch { /* Session-only preference. */ }
      }
    }, preview ? 250 : 1500);

    return () => {
      window.clearTimeout(timer);
      dialog.removeEventListener("close", releaseScroll);
      if (dialog.open) dialog.close();
      releaseScroll();
    };
  }, []);

  const close = () => box.current?.close();
  const isBackdrop = (event) => {
    if (event.target !== box.current) return false;
    const r = box.current.getBoundingClientRect();
    return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom;
  };
  const containFocus = (event) => {
    if (event.key !== "Tab") return;
    const controls = box.current.querySelectorAll("a[href], button:not([disabled])");
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <dialog
      ref={box}
      data-welcome
      data-lenis-prevent
      className={styles.dialog}
      aria-labelledby="welcome-title"
      aria-describedby="welcome-description"
      onKeyDown={containFocus}
      onPointerDown={(event) => { backdropPress.current = isBackdrop(event); }}
      onClick={(event) => {
        if (backdropPress.current && isBackdrop(event)) close();
        backdropPress.current = false;
      }}
    >
      <div className={styles.poster}>
        <header className={styles.header}>
          <div className={styles.brand}>Grow With <strong>Ankita</strong><span>YOUR MARATHI TRADING CLASSROOM</span></div>
          <button type="button" className={styles.close} onClick={close} aria-label="Close welcome popup" autoFocus><X size={20} aria-hidden="true" /></button>
        </header>

        <div className={styles.body}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}><span aria-hidden="true" />{freeChapter ? "FREE TO START" : "LEARN AT YOUR PACE"}</p>
            <h2 id="welcome-title" className={styles.heading}>Less guesswork.<br /><span>More clarity.</span></h2>
            <p className={styles.marathi} lang="mr">आधी शिका, मग ट्रेड करा.</p>
          </div>

          <div className={styles.portraitPanel}>
            <img src="/images/ankita-welcome-casual.webp" alt="Ankita Nagane, your trading mentor" width="960" height="1200" loading="eager" className={styles.portrait} />
            <div className={styles.mentor}><span className={styles.mentorLine} aria-hidden="true" /><span><strong>Ankita Nagane</strong><small>Your trading mentor</small></span></div>
          </div>

          <div className={styles.details}>
            <p id="welcome-description" className={styles.description}>Learn to read real charts and build your trading skills with Ankita, one clear step at a time.</p>
            <ul className={styles.benefits}>
              <li><Check size={14} aria-hidden="true" /> Simple Marathi</li>
              <li><Check size={14} aria-hidden="true" /> Risk comes first</li>
            </ul>
            <div className={styles.lesson}>
              <span className={styles.lessonIcon}><BookOpen size={21} aria-hidden="true" /></span>
              <span><small>{freeChapter ? "YOUR FREE FIRST CHAPTER" : "EXPLORE THE CLASSROOM"}</small><strong>{freeChapter?.title || "Trading courses in Marathi"}</strong></span>
            </div>
            <a href={courseHref} className={styles.cta} onClick={close}>{freeChapter ? "Start the free chapter" : "Explore courses"}<ArrowRight size={18} aria-hidden="true" /></a>
            <a href={bytefx} target="_blank" rel="noopener noreferrer" className={styles.account} onClick={close}>Open a ByteFX account <ArrowUpRight size={13} aria-hidden="true" /></a>
          </div>
        </div>

        <footer className={styles.footer}>
          <p>A clear starting point.<br /><strong>One chapter at a time.</strong></p>
          <button type="button" onClick={close}>I’ll explore first <ArrowRight size={14} aria-hidden="true" /></button>
        </footer>
      </div>
    </dialog>
  );
}

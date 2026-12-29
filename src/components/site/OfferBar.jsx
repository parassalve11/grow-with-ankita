"use client";
import { useEffect, useState } from "react";
import styles from "./OfferBar.module.css";

const two = (n) => String(n).padStart(2, "0");

/** Offer with a real countdown. `now` is the server's time, so the first drawing matches in the browser. */
export default function OfferBar({ offer, now, chat, onEnd }) {
  const [left, setLeft] = useState(Date.parse(offer.ends) - now);

  useEffect(() => {
    const tick = () => {
      const rest = Date.parse(offer.ends) - Date.now();
      if (rest <= 0) onEnd();
      else setLeft(rest);
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [offer.ends, onEnd]);

  const s = Math.max(0, Math.floor(left / 1000));
  const parts = [["Days", Math.floor(s / 86400)], ["Hours", Math.floor(s / 3600) % 24], ["Mins", Math.floor(s / 60) % 60], ["Secs", s % 60]];
  const href = `${chat}?text=${encodeURIComponent(`Hi Ankita, I want to join your course with coupon ${offer.coupon}.`)}`;

  return (
    <div className={styles.bar}>
      <p className={styles.text}><span aria-hidden="true">🚀 </span><strong>{offer.title}</strong> <span className={styles.use}>Use coupon <b className={styles.coupon}>{offer.coupon}</b></span></p>
      <p className="sr-only">Offer ends on {offer.endsText}.</p>
      <div className={styles.row}>
        <div className={styles.time} aria-hidden="true">
          {parts.map(([label, n]) => <span key={label} className={styles.part}><span className={styles.digits}><b key={n}>{two(n)}</b></span><small>{label}</small></span>)}
        </div>
        <a href={href} target="_blank" rel="noopener noreferrer" className={styles.grab}>Grab now</a>
      </div>
    </div>
  );
}

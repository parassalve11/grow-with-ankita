import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { BYTEFX_LOGIN, START_VIDEOS } from "@/data/site";
import styles from "./Broker.module.css";

const ext = { target: "_blank", rel: "noopener noreferrer" };

export default function Broker({ bytefx }) {
  const video = (id) => `https://www.youtube.com/watch?v=${id}`;
  const steps = [
    ["Register with ByteFX", "Create your account with Ankita’s link.", video(START_VIDEOS.open.id), "How to open an account"],
    ["Connect to MetaTrader 5", "Install the MT5 app and sign in with your trading account."],
    ["Fund your account", "Add money by UPI. Only use what you can afford to lose.", video(START_VIDEOS.deposit.id), "How to deposit by UPI"],
  ];
  return (
    <section id="broker" aria-labelledby="broker-title" className="scroll-mt-20 bg-white py-16 sm:py-18">
      <div className="mx-auto max-w-6xl px-4">
        <div className={styles.top}>
          <div>
            <p className={styles.label}>Our broker partner</p>
            <h2 id="broker-title" className={styles.title}>One account. Every screen.</h2>
            <p className="mt-4 text-lg text-muted">Trade with ByteFX on MetaTrader 5, from your phone, tablet or laptop.</p>
            <a href={bytefx} {...ext} className={styles.start}>
              Get started with <img src="/images/bytefx-logo.png" alt="ByteFX" width="384" height="82" /> <ArrowRight size={20} aria-hidden="true" />
            </a>
            <a href={BYTEFX_LOGIN} {...ext} className={styles.login}>Already registered? <span>Log in</span> <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
          <img src="/images/broker-screens.webp" alt="ByteFX trading screens on a laptop, tablet and phone, with the MetaTrader 5 logo" width="1588" height="892" loading="lazy" className={styles.art} />
        </div>

        <ol className={styles.steps} aria-label="Three steps to get started">
          {steps.map(([title, text, href, label], i) => (
            <li key={title}>
              <span className={styles.number} aria-hidden="true">{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              {href && <a href={href} {...ext}><Play size={15} fill="currentColor" aria-hidden="true" /> {label}</a>}
            </li>
          ))}
        </ol>
        <p className="mt-9 text-sm text-muted">This is a partner link, so Ankita may earn a commission. Trading is risky and you can lose money.</p>
      </div>
    </section>
  );
}

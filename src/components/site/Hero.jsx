import { ArrowRight, ArrowUpRight, Check, Play } from "lucide-react";
import { START_VIDEOS } from "@/data/site";
import { Mark } from "../Art";
import { TelegramIcon, YoutubeIcon } from "./BrandIcons";
import styles from "./Hero.module.css";

const ext = { target: "_blank", rel: "noopener noreferrer" };

/** ByteFX first and biggest, Ankita's photo beside it, then Telegram and YouTube in two equal columns. */
export default function Hero({ links }) {
  const features = ["MetaTrader 5", "Deposit by UPI", "Phone and laptop", `VIP group from ${links.minDeposit}`];
  return (
    <section id="top" aria-labelledby="hero-heading" className={styles.hero}>
      <div className={styles.grid}>
        <div className={styles.panel}>
          <div className={styles.brand}>
            <img src="/images/bytefx-logo.png" alt="ByteFX" width="384" height="82" />
            <span>Start here with Ankita’s link</span>
          </div>
          <h1 id="hero-heading" className={styles.title}>Open your <Mark>trading account</Mark></h1>
          <ul className={styles.features}>
            {features.map((t) => <li key={t}><Check size={20} strokeWidth={3} aria-hidden="true" />{t}</li>)}
          </ul>
          <img src="/images/broker-screens.webp" alt="ByteFX trading screens on a laptop, tablet and phone" width="1588" height="892" className={styles.screens} />
          <div className={styles.actions}>
            <a className={styles.open} href={links.bytefx} {...ext}>Open ByteFX account <ArrowRight size={21} aria-hidden="true" /></a>
            <a className={styles.how} href={`https://www.youtube.com/watch?v=${START_VIDEOS.open.id}`} {...ext}><Play size={16} fill="currentColor" aria-hidden="true" /> Watch how</a>
          </div>
          <p className={styles.note}>Partner link. Trading is risky and you can lose money.</p>
        </div>

        <div className={styles.stage}>
          <img src="/images/ankita-hero.webp" alt="Ankita Nagane, your trading mentor" width="884" height="1000" fetchPriority="high" className={styles.portrait} />
        </div>

        <nav aria-label="Main links" className={styles.links}>
          {[["Telegram", "Free to join", "Live updates and new lessons", links.telegramChannel, TelegramIcon, "#0f6fa3"], ["YouTube", "Live sessions", "Gold trading lessons in Marathi", links.youtube, YoutubeIcon, "#d60000"]].map(([name, note, more, href, Icon, colour]) => (
            <a key={name} href={href} {...ext} style={{ background: colour }}>
              <span className={styles.icon} style={{ color: colour }}><Icon aria-hidden="true" /></span>
              <span><strong>{name}</strong><span className={styles.small}>{note}</span><span className={styles.more}>{more}</span></span>
              <ArrowRight size={24} className={styles.arrow} aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}

/** Leads into the courses. */
export function CourseIntro() {
  return (
    <section aria-labelledby="plan-heading" className={styles.plan}>
      <h2 id="plan-heading" className={styles.heading}>
        Trade <Mark>gold<img src="/images/hero-gold-bars.webp" alt="" aria-hidden="true" width="384" height="256" loading="lazy" className={styles.goldBars} /></Mark> <span className={styles.last}>with a plan.</span>
      </h2>
      <p className={styles.tagline} lang="mr">आधी शिका, मग ट्रेड करा.</p>
      <p className={styles.description}>Real charts, clear steps, and live sessions with Ankita. Build your skills, in simple Marathi.</p>
      <a className="btn mt-7 gap-2" href="/courses">Explore courses <ArrowUpRight size={20} aria-hidden="true" /></a>
      <div className={styles.principles}>
        {["Live market sessions", "Risk comes first", "Free starting chapter"].map((t) => <span key={t}><Check size={17} aria-hidden="true" /> {t}</span>)}
      </div>
    </section>
  );
}

import { ArrowUpRight, Check } from "lucide-react";
import { Mark } from "../Art";
import styles from "./Hero.module.css";

const ext = { target: "_blank", rel: "noopener noreferrer" };

export default function Hero({ links, children }) {
  return (
    <section id="top" aria-labelledby="hero-heading" className={styles.hero}>
      <div className={styles.split}>
        <div className={styles.intro}>
          <h1 id="hero-heading" className={styles.heading}>
            Trade <Mark>gold<img src="/images/hero-gold-bars.webp" alt="" aria-hidden="true" width="384" height="256" className={styles.goldBars} /></Mark> <span className={styles.last}>with a plan.</span>
          </h1>
          <p className={styles.tagline} lang="mr">आधी शिका, मग ट्रेड करा.</p>
          <p className={styles.description}>Real charts, clear steps, and live sessions with Ankita. Build your skills, in simple Marathi.</p>
          <div className={styles.actions}>
            <a className="btn gap-2" href="/courses">Explore courses <ArrowUpRight size={20} aria-hidden="true" /></a>
            <a className={`btn ${styles.second}`} href={links.bytefx} {...ext}>Open ByteFX account</a>
          </div>
          <div className={styles.principles}>
            <span><Check size={17} aria-hidden="true" /> Live market sessions</span>
            <span><Check size={17} aria-hidden="true" /> Risk comes first</span>
            <span><Check size={17} aria-hidden="true" /> Free starting chapter</span>
          </div>
        </div>

        <div className={styles.stage}>
          <div className={styles.frame}>
            <img src="/images/ankita-hero.webp" alt="Ankita Nagane, your trading mentor" width="884" height="1000" fetchPriority="high" className={styles.portrait} />
          </div>
        </div>
      </div>
      {children}
    </section>
  );
}

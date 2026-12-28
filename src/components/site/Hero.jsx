import { ArrowUpRight, Check, Radio } from "lucide-react";
import { SUBSCRIBERS } from "@/data/site";
import { Mark } from "../Art";
import { YoutubeIcon } from "./BrandIcons";
import styles from "./Hero.module.css";

const ext = { target: "_blank", rel: "noopener noreferrer" };

export default function Hero({ links }) {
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
          <div className={styles.badges}>
            <a className={styles.chip} href={links.youtube} {...ext}>
              <span className={styles.icon} style={{ background: "#f00" }}><YoutubeIcon width="20" height="20" /></span>
              <span><strong>{SUBSCRIBERS}</strong><small>YouTube family</small></span>
            </a>
            <a className={`${styles.chip} ${styles.mentor}`} href="/#mentor">
              <span><strong>Ankita Nagane</strong><small>Your trading mentor</small></span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a className={styles.chip} href="/#live">
              <span className={styles.icon} style={{ background: "#059669" }}><Radio size={19} aria-hidden="true" /></span>
              <span><strong>Learn live</strong><small>Gold sessions</small></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

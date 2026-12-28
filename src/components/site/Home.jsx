import { ArrowRight, CandlestickChart, Eye, Globe, Target } from "lucide-react";
import { LIVE_PLAYLIST, MISSION, PLATFORMS, START_VIDEOS, SUBSCRIBERS, TOPICS, WHY, faqs } from "@/data/site";
import { Mark } from "../Art";
import Video from "../Video";
import VipForm from "../VipForm";
import ChapterTag from "./ChapterTag";
import Marquee from "./Marquee";
import PinnedRow from "./PinnedRow";
import row from "./PinnedRow.module.css";
import Social from "./Social";
import { Reveal, SectionHeading } from "./Reveal";
import Thumb from "./Thumb";

const ext = { target: "_blank", rel: "noopener noreferrer" };
const watch = (id) => `https://www.youtube.com/watch?v=${id}`;
const card = "flex shrink-0 flex-col rounded-2xl border border-line bg-white p-3 transition-all duration-300 hover:-translate-y-1.5 hover:border-black";

function Section({ id, children, wide }) {
  return <section id={id} className="scroll-mt-20 py-16 sm:py-18">{wide ? children : <div className="mx-auto max-w-6xl px-4">{children}</div>}</section>;
}
const Inner = ({ children }) => <div className="mx-auto max-w-6xl px-4">{children}</div>;

export function StartLinks({ links }) {
  const items = [
    ["bytefx", "ByteFX account", "Start here with Ankita’s link", links.bytefx, true],
    ["telegram", "Telegram channel", "Free to join", links.telegramChannel],
    ["youtube", "YouTube channel", "Live sessions and lessons", links.youtube],
  ];
  return (
    <section aria-label="Main links" className="border-t-2 border-black py-8">
      <div className="mx-auto grid max-w-6xl gap-4 px-4 md:grid-cols-3">
        {items.map(([logo, name, note, href, main]) => (
          <a key={name} href={href} {...ext} className={`flex items-center gap-4 rounded-2xl border p-4 transition-colors hover:border-black hover:bg-sun-500 ${main ? "border-sun-500 bg-sun-500" : "border-line"}`}>
            {logo === "bytefx" ? <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-white"><img src="/images/platforms/bytefx.png" alt="" width="40" height="40" className="h-10 w-10 object-contain" /></span> : <Social name={logo} />}
            <span><strong className="block text-lg leading-snug font-extrabold">{name}</strong><span className="text-base">{note}</span></span>
            <ArrowRight className="ml-auto h-5 w-5 shrink-0" aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}

export function Courses({ chapters }) {
  if (!chapters.length) return null;
  return (
    <PinnedRow id="courses" titleId="courses-title" eyebrow="Explore the courses" title={<>Choose your path, from basic to <Mark>advance</Mark></>}
      sub="Start with the free chapter, then move up one chapter at a time." label="Course chapters" count={chapters.length}
      action={<a href="/courses" className="btn">View all<span className="sm:hidden">&nbsp;courses</span></a>}>
      {chapters.map((c, i) => (
        <article key={c.id} className={row.card} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${chapters.length}`}>
          <a href={`/courses/${c.id}`} tabIndex={-1} aria-hidden="true"><Thumb video={c.video} art={c.art} title={c.title} /></a>
          <div className="flex flex-1 flex-col px-1.5 pt-4">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-xl leading-snug font-extrabold tracking-tight">{c.title}</h3>
              <ChapterTag free={c.free} number={i + 1} />
            </div>
            <p className="mt-1.5 line-clamp-3 text-base leading-relaxed text-muted">{c.text}</p>
            <div className="mt-auto flex items-center justify-between pt-4">
              <span className="flex items-center gap-1.5 text-sm"><Globe className="h-4 w-4" aria-hidden="true" /> Marathi</span>
              <a href={`/courses/${c.id}`} aria-label={`View details: ${c.title}`} className="rounded-full bg-black px-5 py-2 text-sm font-semibold text-white hover:bg-sun-500 hover:text-black">View details</a>
            </div>
          </div>
        </article>
      ))}
    </PinnedRow>
  );
}

const WHY_ART = {
  speech: <><path d="M6 8h36v24H22l-9 8v-8H6z" /><path d="M14 17h20M14 24h12" /></>,
  live: <><path d="M12 10v28M24 6v26M36 14v28" /><path className="fill" d="M8 17h8v13H8zM20 12h8v12h-8zM32 21h8v13h-8z" /></>,
  steps: <><path className="fill" d="M31 9h11v31H31z" /><path d="M6 29h12.500v11H6zM18.500 19H31v21H18.500zM31 9h11v31H31z" /></>,
  shield: <><path className="fill" d="M24 5l16 6v12c0 10-7 17-16 20C15 40 8 33 8 23V11z" /><path d="M24 5l16 6v12c0 10-7 17-16 20C15 40 8 33 8 23V11zM17 24l5 5 10-11" /></>,
  play: <><path d="M5 10h38v28H5z" /><path className="fill" d="M20 17v14l12-7z" /></>,
  chat: <><path className="fill" d="M43 7L5 22l12 5z" /><path d="M43 7L5 22l12 5zM43 7L17 27v13l7-8 11 8z" /></>,
};

export function Why() {
  return (
    <section className="why wrap scroll-mt-20 py-16 sm:py-18" id="why">
      <h2>Why learn <Mark>with Ankita</Mark></h2>
      <ul>
        {WHY.map((w) => (
          <li key={w.title}><svg viewBox="0 0 48 48" aria-hidden="true">{WHY_ART[w.icon]}</svg><h3>{w.title}</h3><p>{w.text}</p></li>
        ))}
      </ul>
    </section>
  );
}

export function Live({ settings: s }) {
  return (
    <Section id="live">
      <div className="live live-in">
        <div className="live-main">
          <h2><span className="slab">Live gold trading</span></h2>
          <Video id={s.livePoster} playlist={LIVE_PLAYLIST} title="Latest live gold trading session" />
          <p>Plays the newest session from the channel.</p>
        </div>
        <div className="live-side">
          <h3>Watch the chart with us</h3>
          <p>Gold (XAUUSD) on a live chart, with Ankita and Prajwal from Aapla Trader. Sessions are for education, not signals to copy.</p>
          <a className="btn" href={`${s.youtube}/streams`} {...ext}><Social name="youtube" className="mr-2.5 h-7 w-9 rounded-md" />See all live sessions</a>
        </div>
      </div>
    </Section>
  );
}

export function Mentor() {
  return (
    <section id="mentor" className="scroll-mt-20 bg-sun-500 py-16 sm:py-18">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <h2>Learn from <span className="slab">Ankita</span></h2>
          <p className="mt-6 text-lg">Ankita Nagane teaches <strong>gold and forex trading</strong> on YouTube in simple Marathi. She also trades gold live, so you can see how she reads the chart in a real market.</p>
          <p className="mt-4 text-lg">New traders often enter without a plan or a stop loss. Her lessons start there: understand the chart first, decide your risk, and only then take the trade.</p>
        </Reveal>
        <Reveal className="mx-auto w-full max-w-sm">
          <img src="/images/ankita.jpg" alt="Ankita Nagane" width="900" height="900" loading="lazy" className="aspect-[4/5] rotate-2 rounded-2xl border-8 border-white object-cover object-[49%_50%]" />
        </Reveal>
      </div>
    </section>
  );
}

export function Vision() {
  return (
    <Section id="mission">
      <SectionHeading eyebrow="Mission and vision" title="A better way to" highlight="learn trading" />
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {[["Our mission", MISSION.mission, Target, "bg-sky-100", "bg-sky-700"], ["Our vision", MISSION.vision, Eye, "bg-violet-100", "bg-violet-700"]].map(([h, p, I, tint, tile]) => (
          <Reveal key={h} className={`rounded-3xl p-7 sm:p-9 ${tint}`}><span className={`grid h-14 w-14 place-items-center rounded-2xl text-white ${tile}`}><I className="h-7 w-7" aria-hidden="true" /></span><h3 className="mt-5 text-2xl font-extrabold">{h}</h3><p className="mt-3 text-lg">{p}</p></Reveal>
        ))}
      </div>
    </Section>
  );
}

function Pill({ href, top, big, note, children }) {
  return (
    <a href={href} {...(href.startsWith("/") ? {} : ext)} className="reveal flex w-full items-center justify-between gap-6 rounded-full border border-line bg-white py-3 pr-3 pl-8 transition-colors hover:border-black hover:bg-brand-50 sm:w-[390px]">
      <span className="min-w-0"><span className="block text-base text-muted">{top}</span><strong className="block text-[26px] leading-tight font-extrabold tracking-tight">{big}</strong><span className="block text-sm text-muted">{note}</span></span>
      {children}
    </a>
  );
}
const round = "grid h-20 w-20 shrink-0 place-items-center rounded-full";

export function Community({ links }) {
  return (
    <Section id="community">
      <SectionHeading eyebrow="Our community" title="A community that grows" highlight="together" sub="Learn with other students, ask questions and never miss a live session." />
      <div className="mt-10 flex flex-wrap justify-center gap-5">
        <Pill href={links.youtube} top="YouTube" big={SUBSCRIBERS} note="Subscribers"><Social name="youtube" className={round} /></Pill>
        <Pill href={links.telegramChannel} top="Telegram" big="Free channel" note="Updates and new lessons"><Social name="telegram" className={round} /></Pill>
        <Pill href="/#live" top="Live trading" big="Gold sessions" note="Newest one on this page"><span className={`${round} bg-emerald-600 text-white`}><CandlestickChart className="h-9 w-9" /></span></Pill>
        <Pill href={links.instagram} top="Instagram" big="Follow Ankita" note="Short tips and updates"><Social name="instagram" className={round} /></Pill>
      </div>
    </Section>
  );
}

export function Topics() {
  return (
    <Section id="topics" wide>
      <Inner><SectionHeading eyebrow="One skill at a time" title="Topics you will" highlight="understand" dark sub="Small topics, learned one by one, until the whole chart makes sense." /></Inner>
      <div className="mx-auto mt-9 max-w-6xl space-y-3 px-4">
        {TOPICS.map((row, i) => (
          <Marquee key={row[0]} reverse={i % 2 === 1} speed={40 + i * 8} gap={12} min={11}>
            {row.map((t) => <span key={t} className="rounded-lg border border-line bg-white px-5 py-2.5 text-base font-medium whitespace-nowrap hover:border-black hover:bg-sun-500">{t}</span>)}
          </Marquee>
        ))}
      </div>
    </Section>
  );
}

export function Platforms({ links }) {
  return (
    <Section id="platforms">
      <SectionHeading eyebrow="Platforms" title="Learn on the tools you will" highlight="really use" sub="The lessons use the same apps, so you can follow every step on your own screen." />
      <div className="mt-10 flex flex-wrap justify-center gap-5">
        {PLATFORMS.map((p) => (
          <Pill key={p.name} href={p.href || links.bytefx} top={p.role} big={p.name} note={p.note}><span className={`${round} border border-line bg-white`}><img src={`/images/platforms/${p.icon}`} alt="" width="48" height="48" className="h-12 w-12 rounded-xl object-contain" loading="lazy" /></span></Pill>
        ))}
      </div>
    </Section>
  );
}

export function Vip({ settings: s }) {
  const steps = [
    ["Open your account", "Use Ankita’s ByteFX link.", watch(START_VIDEOS.open.id), "Watch how"],
    ["Add funds by UPI", `VIP needs ${s.minDeposit} or more. Only use money you can afford to lose.`, watch(START_VIDEOS.deposit.id), "Watch how"],
    ["Send your MT5 ID", "After Ankita approves it, your group link appears here."],
  ];
  return (
    <section id="vip" className="scroll-mt-20 px-4 py-16 sm:py-18">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border-2 border-black md:grid-cols-2">
        <div className="bg-sun-500 p-7 sm:p-11">
          <h2>Join the <span className="slab">VIP group</span></h2>
          <ol className="mt-8 space-y-6">
            {steps.map(([title, text, href, label], i) => (
              <li key={title} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-black text-lg font-extrabold text-sun-500">{i + 1}</span>
                <div><h3>{title}</h3><p className="text-base">{text}</p>{href && <a href={href} {...ext} aria-label={`${label}: ${title}`} className="text-base font-semibold underline underline-offset-4">{label}</a>}</div>
              </li>
            ))}
          </ol>
          <a href={s.bytefx} {...ext} className="btn mt-8">Open ByteFX account</a>
        </div>
        <div className="grid content-center bg-white"><VipForm chatLink={s.telegramChat} minDeposit={s.minDeposit} /></div>
      </div>
    </section>
  );
}

export function Faq({ minDeposit }) {
  return (
    <Section id="faq">
      <div className="faq">
        <h2>Common <Mark>questions</Mark></h2>
        <div>{faqs(minDeposit).map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
      </div>
    </Section>
  );
}

const PLANE = "M0 14L52 0L38 44L24 30L40 12L16 26z";

function JoinArt() {
  return (
    <>
    <svg viewBox="0 0 360 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 h-full w-full md:hidden">
      <circle cx="30" cy="40" r="96" fill="#1b83ba" /><circle cx="340" cy="450" r="110" fill="#1b83ba" />
      <path d="M34 150C80 170 100 130 74 108S50 84 66 70M330 330C290 350 270 390 300 412" fill="none" stroke="#8fd3f5" strokeWidth="3" strokeDasharray="4 9" strokeLinecap="round" />
      <g fill="#fff"><path d={PLANE} transform="translate(52 22)" /><path d={PLANE} transform="translate(338 34) scale(-.9 .9)" /></g>
      <path d="M34 480v-52M58 480v-78M302 480v-40M326 480v-70" stroke="#8fd3f5" strokeWidth="3" /><path d="M27 436h14v28H27zM51 414h14v40H51zM295 448h14v22h-14zM319 422h14v34h-14z" fill="#8fd3f5" />
    </svg>
    <svg viewBox="0 0 1000 440" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="absolute inset-0 h-full w-full max-md:hidden">
      <circle cx="80" cy="60" r="150" fill="#1b83ba" /><circle cx="940" cy="400" r="190" fill="#1b83ba" />
      <g fill="none" stroke="#8fd3f5" strokeWidth="3" strokeDasharray="4 10" strokeLinecap="round"><path d="M30 300C110 330 190 270 158 214S60 190 96 132" /><path d="M970 250C900 290 830 250 856 196S930 150 888 96" /></g>
      <g fill="#fff"><path d={PLANE} transform="translate(92 74) scale(1.35)" /><path d={PLANE} transform="translate(912 50) scale(-1.35 1.35)" /></g>
      <g><path d="M40 330h120a16 16 0 0 1 16 16v32a16 16 0 0 1-16 16H72l-24 20v-20h-8a16 16 0 0 1-16-16v-32a16 16 0 0 1 16-16z" fill="#fff" /><path d="M48 372l24-16 20 10 28-22 26 8" fill="none" stroke="#229ed9" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></g>
      <g><path d="M826 316h124a16 16 0 0 1 16 16v32a16 16 0 0 1-16 16h-8v20l-24-20h-92a16 16 0 0 1-16-16v-32a16 16 0 0 1 16-16z" fill="#ffd60a" /><path d="M838 340h100M838 358h64" stroke="#000" strokeWidth="7" strokeLinecap="round" /></g>
      <g><path d="M222 440v-60M252 440v-92M282 440v-44M718 440v-50M748 440v-88M778 440v-64" stroke="#8fd3f5" strokeWidth="3" /><path d="M214 392h16v34h-16zM244 362h16v52h-16zM274 404h16v24h-16zM710 400h16v26h-16zM740 366h16v46h-16zM770 386h16v34h-16z" fill="#8fd3f5" /></g>
    </svg>
    </>
  );
}

export function JoinBanner({ links }) {
  return (
    <section id="join" className="px-4 py-12">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[#0f6fa3] px-6 py-16 text-center text-white">
        <JoinArt />
        <div className="relative mx-auto max-w-xl">
          <Social name="telegram" className="mx-auto h-24 w-24 rounded-full border-4 border-white" />
          <h2 className="mt-6">Join the free channel</h2>
          <p className="mt-3 text-lg">Get live session updates and new lessons on Telegram, together with other students.</p>
          <a href={links.telegramChannel} {...ext} className="btn btn-main mt-8 focus-visible:outline-white">Join Telegram</a>
        </div>
      </Reveal>
    </section>
  );
}

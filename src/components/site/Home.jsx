import { ArrowRight, CandlestickChart, Eye, Globe, Target } from "lucide-react";
import { LIVE_PLAYLIST, MISSION, START_VIDEOS, SUBSCRIBERS, TOPICS, WHY, faqs } from "@/data/site";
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
    <section aria-label="Main links" className="py-8">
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

export function JoinBanner({ links }) {
  return (
    <section id="join" className="px-4 py-12">
      <Reveal className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-12 gap-y-7 rounded-3xl bg-[#0f6fa3] p-7 text-white sm:p-11">
        <div className="max-w-xl">
          <h2>Join the free channel</h2>
          <p className="mt-3 text-lg">Get live session updates and new lessons on Telegram, together with other students.</p>
        </div>
        <a href={links.telegramChannel} {...ext} className="btn btn-main max-sm:w-full focus-visible:outline-white">Join Telegram</a>
      </Reveal>
    </section>
  );
}

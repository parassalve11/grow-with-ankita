import Testimonials from "@/components/Testimonials";
import Welcome from "@/components/Welcome";
import { Suspense } from "react";
import Gift from "@/components/site/Gift";
import Hero from "@/components/site/Hero";
import { Community, Courses, Faq, JoinBanner, Live, Mentor, Platforms, StartLinks, Topics, Vip, Vision, Why } from "@/components/site/Home";
import News, { NewsFrame } from "@/components/site/News";
import ScratchCard from "@/components/site/ScratchCard";
import TraderStory from "@/components/site/TraderStory";
import { getChapters, getSettings, getTestimonials } from "@/lib/db";

// Same order as the FX Wolf page, plus the links, live, news, VIP and questions sections.
export default function Home() {
  const s = getSettings();
  const chapters = getChapters();
  return (
    <>
      <Hero links={s} />
      <StartLinks links={s} />
      <Courses chapters={chapters} />
      <Why />
      <TraderStory />
      <Mentor />
      <Live settings={s} />
      <NewsFrame><Suspense fallback={<p role="status" className="py-10 text-center text-lg text-muted">Loading news…</p>}><News /></Suspense></NewsFrame>
      <Vision />
      <Community links={s} />
      <Topics />
      <Testimonials items={getTestimonials()} />
      <Platforms links={s} />
      <Vip settings={s} />
      <Gift />
      <ScratchCard />
      <Faq minDeposit={s.minDeposit} />
      <JoinBanner links={s} />
      <Welcome bytefx={s.bytefx} freeChapter={chapters.find((chapter) => chapter.free)} />
    </>
  );
}

import Testimonials from "@/components/Testimonials";
import { Suspense } from "react";
import Hero from "@/components/site/Hero";
import { Community, Courses, Faq, JoinBanner, Live, Mentor, StartLinks, Topics, Vip, Vision, Why } from "@/components/site/Home";
import News, { NewsFrame } from "@/components/site/News";
import TraderStory from "@/components/site/TraderStory";
import { getChapters, getSettings, getTestimonials } from "@/lib/db";

// Same order as the FX Wolf page, plus the links, live, news, VIP and questions sections.
export default function Home() {
  const s = getSettings();
  const chapters = getChapters();
  return (
    <>
      <Hero links={s} />
      <Courses chapters={chapters} />
      <StartLinks links={s} />
      <Why />
      <TraderStory />
      <Mentor />
      <Live settings={s} />
      <NewsFrame><Suspense fallback={<p role="status" className="py-10 text-center text-lg text-muted">Loading news…</p>}><News /></Suspense></NewsFrame>
      <Vision />
      <Community links={s} />
      <Topics />
      <Testimonials items={getTestimonials()} />
      <Vip settings={s} />
      <Faq minDeposit={s.minDeposit} />
      <JoinBanner links={s} />
    </>
  );
}

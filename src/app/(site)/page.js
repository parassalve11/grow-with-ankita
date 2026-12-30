import Testimonials from "@/components/Testimonials";
import { Suspense } from "react";
import Broker from "@/components/site/Broker";
import Hero, { CourseIntro } from "@/components/site/Hero";
import { Community, Courses, Faq, JoinBanner, Live, Mentor, Topics, Vip, Vision, Why } from "@/components/site/Home";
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
      <CourseIntro />
      <Courses chapters={chapters} />
      <Why />
      <TraderStory />
      <Mentor />
      <Broker bytefx={s.bytefx} />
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

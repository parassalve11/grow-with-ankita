import { Mark } from "@/components/Art";
import Catalog from "@/components/site/Catalog";
import { Eyebrow } from "@/components/site/Reveal";
import { getChapters } from "@/lib/db";

export const metadata = { title: "Courses | Grow With Ankita", description: "The basic to advance trading course from Ankita Nagane, in simple Marathi." };

export default function Courses() {
  return (
    <>
      <section className="border-b-2 border-black">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <Eyebrow>All courses</Eyebrow>
          <h1 className="mt-5 max-w-3xl text-[clamp(36px,6vw,64px)] leading-[1.15] font-extrabold tracking-tighter">Learn to trade with a <Mark>plan</Mark>, not a guess</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">The starting chapter is free. Begin there and move up one chapter at a time. Everything is in simple Marathi.</p>
        </div>
      </section>
      <Catalog chapters={getChapters()} />
    </>
  );
}

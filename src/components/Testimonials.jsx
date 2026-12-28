import { Quote, Star } from "lucide-react";
import Marquee from "./site/Marquee";
import { Reveal, SectionHeading } from "./site/Reveal";
import ReviewButton from "./site/ReviewButton";

// Seen only with `npm run dev`, so the design can be checked before real reviews arrive.
const SAMPLES = ["Sample only. Real student reviews will show here.", "Sample only. Students write a review with the button, and you approve it in Admin.", "Sample only. A longer review also fits here, in English, Hindi or मराठी.", "Sample only. You can also add a review yourself in Admin, under Testimonials."]
  .map((text, i) => ({ id: `s${i}`, name: `Sample ${i + 1}`, place: "City", rating: 5, text }));

const COLOURS = ["bg-violet-600 text-white", "bg-sun-500 text-black", "bg-emerald-700 text-white", "bg-sky-700 text-white", "bg-orange-700 text-white"];

function Card({ t }) {
  return (
    <figure className="relative flex w-[290px] flex-col rounded-2xl border border-line bg-white p-6 sm:w-[350px]">
      <Quote className="absolute top-5 right-5 h-8 w-8 fill-sun-100 text-sun-100" aria-hidden="true" />
      {t.rating > 0 && <div role="img" aria-label={`${t.rating} out of 5 stars`} className="flex gap-0.5">{[1, 2, 3, 4, 5].map((n) => <Star key={n} className={`h-5 w-5 ${n <= t.rating ? "fill-sun-500 text-[#e0b400]" : "text-neutral-300"}`} />)}</div>}
      <blockquote className="mt-3 mb-5 pr-6 text-base leading-relaxed wrap-anywhere">{t.text}</blockquote>
      <figcaption className="mt-auto flex items-center gap-3 border-t border-line pt-4">
        <span aria-hidden="true" className={`grid h-11 w-11 place-items-center rounded-full text-lg font-extrabold ${COLOURS[t.colour]}`}>{[...t.name][0].toUpperCase()}</span>
        <span className="min-w-0"><strong className="block leading-tight font-semibold">{t.name}</strong>{t.place && <span className="text-sm text-muted">{t.place}</span>}</span>
      </figcaption>
    </figure>
  );
}

export default function Testimonials({ items }) {
  const list = (items.length || process.env.NODE_ENV === "production" ? items : SAMPLES).map((t, i) => ({ ...t, colour: i % COLOURS.length }));
  const rows = list.length < 4 ? [list] : [list.filter((_, i) => i % 2 === 0), list.filter((_, i) => i % 2)];
  return (
    <section className="scroll-mt-20 py-16 sm:py-18" id="students">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading center eyebrow="Student reviews" title="Traders on the" highlight="journey" />
        <div className={`mt-10 grid gap-5 ${list.length ? "lg:grid-cols-[330px_1fr]" : "mx-auto max-w-xl"}`}>
          <Reveal className="flex flex-col rounded-3xl bg-violet-700 p-8 text-white">
            <Quote className="h-11 w-11 fill-sun-500 text-sun-500" aria-hidden="true" />
            <h3 className="mt-5 text-2xl font-extrabold">Real words from students learning with Ankita</h3>
            <p className="mt-3 mb-7 text-base leading-relaxed">Did a lesson or live session help you? Share your experience with other students.</p>
            <ReviewButton className="btn-main mt-auto w-full" />
          </Reveal>
          {list.length > 0 && (
            <div className="mask-sides grid min-w-0 content-center gap-5">
              {rows.map((row, i) => <Marquee key={i} reverse={i === 1} speed={36 + row.length * 6} min={4}>{row.map((t) => <Card key={t.id} t={t} />)}</Marquee>)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

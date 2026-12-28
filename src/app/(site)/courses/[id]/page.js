import { notFound } from "next/navigation";
import { ArrowLeft, Globe, ListOrdered, MessageCircle } from "lucide-react";
import { ChapterArt } from "@/components/Art";
import ChapterTag from "@/components/site/ChapterTag";
import Video from "@/components/Video";
import { getChapters, getSettings } from "@/lib/db";

const find = async (params) => {
  const { id } = await params;
  const chapters = getChapters();
  return { chapters, index: chapters.findIndex((c) => String(c.id) === id) };
};

export async function generateMetadata({ params }) {
  const { chapters, index } = await find(params);
  return index < 0 ? {} : { title: `${chapters[index].title} | Grow With Ankita`, description: chapters[index].text };
}

export default async function Chapter({ params }) {
  const { chapters, index } = await find(params);
  if (index < 0) notFound();
  const c = chapters[index];
  const { telegramChat } = getSettings();
  return (
    <>
      <section className="border-b-2 border-black">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:py-16 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <a href="/courses" className="inline-flex min-h-11 items-center gap-2 font-medium hover:underline"><ArrowLeft className="h-5 w-5" /> All courses</a>
            {c.free ? <p className="mt-3"><ChapterTag free /></p> : null}
            <h1 className="mt-4 text-[clamp(38px,6vw,64px)] leading-[1.12] font-extrabold tracking-tighter">{c.title}</h1>
            <p className="mt-4 max-w-xl text-lg text-muted">{c.text}</p>
            <ul className="mt-6 space-y-3 text-base">
              <li className="flex items-center gap-3"><ListOrdered className="h-5 w-5" /> Chapter {index + 1} of {chapters.length}</li>
              <li className="flex items-center gap-3"><Globe className="h-5 w-5" /> Taught in Marathi</li>
              <li className="flex items-center gap-3"><MessageCircle className="h-5 w-5" /> Ask questions on Telegram</li>
            </ul>
          </div>
          <div className="rounded-3xl border-2 border-black p-4 sm:p-5">
            {c.video ? <Video id={c.video} title={c.title} /> : <ChapterArt name={c.art} title={c.title} />}
            <p className="mt-4 text-lg">{c.free ? (c.video ? "This chapter is free. For the next chapters, message Ankita." : "This chapter is free. Message Ankita on Telegram to get it.") : "This chapter is part of the full course. Message Ankita for the details."}</p>
            <a className="btn btn-main mt-4 w-full" href={telegramChat} target="_blank" rel="noopener noreferrer">{c.free && !c.video ? "Get the free chapter" : "Ask for the course"}</a>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <h2>All chapters</h2>
        <ol className="mt-6 max-w-3xl divide-y divide-line overflow-hidden rounded-2xl border border-line">
          {chapters.map((x, i) => (
            <li key={x.id}><a href={`/courses/${x.id}`} aria-current={i === index ? "page" : undefined} className={`flex items-center gap-4 px-5 py-4 text-lg font-medium ${i === index ? "bg-sun-500" : "hover:bg-brand-50"}`}><span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-black text-base font-bold text-sun-500">{i + 1}</span>{x.title}{x.free ? <span className="ml-auto"><ChapterTag free /></span> : null}</a></li>
          ))}
        </ol>
      </section>
    </>
  );
}

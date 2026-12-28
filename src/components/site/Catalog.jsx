"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import ChapterTag from "./ChapterTag";
import Thumb from "./Thumb";

const FILTERS = ["All", "Free"];

export default function Catalog({ chapters }) {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const list = chapters.map((c, i) => ({ ...c, number: i + 1 })).filter((c) => (filter === "All" || c.free) && `${c.title} ${c.text}`.toLowerCase().includes(q));
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter">
          {FILTERS.map((f) => <button key={f} type="button" aria-pressed={f === filter} onClick={() => setFilter(f)} className={`min-h-11 rounded-xl border px-4 text-base font-semibold ${f === filter ? "border-black bg-black text-white" : "border-line hover:border-black"}`}>{f}</button>)}
        </div>
        <label className="flex min-h-11 items-center gap-2 rounded-xl border border-line px-3 focus-within:border-black max-sm:w-full">
          <Search className="h-5 w-5" aria-hidden="true" /><span className="sr-only">Search courses</span>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search courses" className="w-full bg-transparent text-base outline-none" />
        </label>
      </div>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c) => (
          <li key={c.id}>
            <a href={`/courses/${c.id}`} className="flex h-full flex-col overflow-hidden rounded-2xl border border-line transition-all hover:-translate-y-1 hover:border-black">
              <Thumb video={c.video} art={c.art} title={c.title} className="aspect-video border-0! border-b!" />
              <div className="flex flex-1 flex-col p-5">
                <ChapterTag free={c.free} number={c.number} />
                <h2 className="mt-3 text-xl! font-semibold! tracking-tight! leading-snug!">{c.title}</h2>
                {c.text && <p className="mt-2 text-base text-muted">{c.text}</p>}
              </div>
            </a>
          </li>
        ))}
      </ul>
      {!list.length && <p className="mt-10 text-center text-lg text-muted" role="status">Nothing matches. Try another word, or choose All.</p>}
    </section>
  );
}

"use client";
import { Fragment, useState } from "react";
import { ExternalLink } from "lucide-react";

const cell = "px-4 py-4 align-top";

function Events({ events }) {
  if (!events) return <p className="rounded-2xl border border-line p-8 text-center text-lg">The calendar could not load now. <a className="font-semibold underline" href="https://www.forexfactory.com/calendar" target="_blank" rel="noopener noreferrer">Open it on Forex Factory</a></p>;
  if (!events.length) return <p className="rounded-2xl border border-line p-8 text-center text-lg">No high impact events are left this week. Read the headlines in News.</p>;
  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-line">
        <table className="w-full text-left text-base">
          <thead className="bg-black text-sm text-white max-sm:hidden"><tr>{["Time", "Impact", "Event", "Forecast", "Previous"].map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
          <tbody>
            {events.map((e, i) => (
              <Fragment key={`${e.time}${e.title}`}>
                {e.day !== events[i - 1]?.day && <tr className="bg-sun-100"><th colSpan={5} scope="colgroup" className="px-4 py-2 font-bold">{e.day}</th></tr>}
                <tr className="border-t border-line max-sm:grid max-sm:grid-cols-[auto_1fr] max-sm:gap-x-3 max-sm:p-4">
                  <td className={`${cell} font-bold whitespace-nowrap max-sm:p-0`}>{e.clock}</td>
                  <td className={`${cell} whitespace-nowrap max-sm:p-0`}><b>{e.currency}</b> <span className="ml-1 rounded-full bg-orange-100 px-2.5 py-1 text-sm font-semibold text-orange-800">High</span></td>
                  <td className={`${cell} max-sm:col-span-2 max-sm:px-0 max-sm:pt-2 max-sm:pb-0`}>
                    <span className="font-semibold">{e.title}</span>
                    {e.affects.length > 0 && <span className="mt-2 flex flex-wrap gap-1.5"><span className="sr-only">Can move: </span>{e.affects.map((a) => <span key={a} className={`rounded-md px-2 py-0.5 text-sm ${a === "Gold" ? "bg-sun-500 font-semibold" : "bg-neutral-100"}`}>{a}</span>)}</span>}
                  </td>
                  <td className={`${cell} max-sm:col-span-2 max-sm:px-0 max-sm:pt-2 max-sm:pb-0 ${e.forecast ? "" : "max-sm:hidden"}`}><span className="sm:hidden">Forecast: </span>{e.forecast || "–"}</td>
                  <td className={`${cell} max-sm:col-span-2 max-sm:p-0 ${e.previous ? "" : "max-sm:hidden"}`}><span className="sm:hidden">Previous: </span>{e.previous || "–"}</td>
                </tr>
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-muted">Times are in India time. Source: Forex Factory calendar.</p>
    </>
  );
}

function Headlines({ news }) {
  if (!news.length) return <p className="rounded-2xl border border-line p-8 text-center text-lg">Headlines could not load now. <a className="font-semibold underline" href="https://www.investing.com/news/commodities-news" target="_blank" rel="noopener noreferrer">Read them on Investing.com</a></p>;
  return (
    <>
      <ul className="divide-y divide-line rounded-2xl border border-line">
        {news.map((n) => (
          <li key={n.url}>
            <a href={n.url} target="_blank" rel="noopener noreferrer" className="group flex items-start justify-between gap-5 px-5 py-4 hover:bg-brand-50">
              <span><strong className="block text-lg leading-snug font-semibold group-hover:underline">{n.title}</strong><span className="mt-1 block text-sm text-muted">{n.author}, {n.when}</span></span>
              <ExternalLink className="mt-1 h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-muted">Headlines from Investing.com. They open on its website.</p>
    </>
  );
}

export default function NewsTabs({ news, events }) {
  const [tab, setTab] = useState(events?.length ? "events" : "news");
  return (
    <>
      <div className="mb-5 flex gap-2" role="group" aria-label="Choose news type">
        {[["events", "Impact news"], ["news", "News"]].map(([id, label]) => (
          <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)} className={`min-h-11 rounded-full border px-6 text-base font-semibold ${tab === id ? "border-black bg-black text-white" : "border-line hover:border-black"}`}>{label}</button>
        ))}
      </div>
      {tab === "events" ? <Events events={events} /> : <Headlines news={news} />}
    </>
  );
}

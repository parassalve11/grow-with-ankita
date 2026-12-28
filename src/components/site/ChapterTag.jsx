/** "Free" for a free chapter, otherwise its number. */
export default function ChapterTag({ free, number }) {
  return <span className={`w-fit shrink-0 rounded-md px-2 py-0.5 text-sm font-semibold ${free ? "bg-black text-sun-500" : "bg-sun-100"}`}>{free ? "Free" : `Chapter ${number}`}</span>;
}

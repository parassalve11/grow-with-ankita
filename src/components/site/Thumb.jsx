import { Play } from "lucide-react";
import { ChapterArt } from "../Art";

const chapterThumbnails = {
  types: "/images/courses/types-of-trading.webp",
  candles: "/images/courses/candlestick-patterns.webp",
  patterns: "/images/courses/chart-patterns.webp",
  levels: "/images/courses/support-resistance.webp",
  trendline: "/images/courses/trendline.webp",
  strategies: "/images/courses/three-strategies.webp",
};

/** Use the designed course cover, then YouTube, then the chapter drawing. */
export default function Thumb({ video, art, title = "", className = "aspect-video rounded-xl" }) {
  const cover = chapterThumbnails[art];
  const src = cover || (video ? `https://i.ytimg.com/vi/${video}/mqdefault.jpg` : null);
  if (!src) return <div className={`grid place-items-center border border-line bg-white p-3 ${className}`}><ChapterArt name={art} title={title} /></div>;
  return (
    <div className={`group/thumb relative overflow-hidden bg-white ${className}`}>
      <img src={src} alt="" width={cover ? 1280 : 320} height={cover ? 720 : 180} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover/thumb:scale-105" />
      {video && <span className="absolute top-1/2 left-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-sun-500 text-black opacity-0 transition-opacity group-hover/thumb:opacity-100"><Play className="ml-0.5 h-5 w-5 fill-current" /></span>}
    </div>
  );
}

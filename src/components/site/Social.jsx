import { InstagramIcon, TelegramIcon, YoutubeIcon } from "./BrandIcons";

const BRANDS = {
  youtube: [YoutubeIcon, "#ff0000"],
  telegram: [TelegramIcon, "#229ed9"],
  instagram: [InstagramIcon, "linear-gradient(45deg, #feda75, #fa7e1e 25%, #d62976 50%, #962fbf 75%, #4f5bd5)"],
};

/** A social logo in its own brand colours. Size and shape come from className. */
export default function Social({ name, className = "h-14 w-14 rounded-xl" }) {
  const [Icon, background] = BRANDS[name];
  return <span className={`grid shrink-0 place-items-center text-white ${className}`} style={{ background }}><Icon className="h-1/2 w-1/2" /></span>;
}

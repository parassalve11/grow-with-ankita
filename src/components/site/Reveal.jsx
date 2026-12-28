import { Mark } from "../Art";

export function Reveal({ children, className = "", as: Tag = "div" }) {
  return <Tag className={`reveal ${className}`}>{children}</Tag>;
}

export function Eyebrow({ children }) {
  return <span className="inline-flex rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-sm font-semibold text-ink">{children}</span>;
}

/** Label, big title with one highlighted part, and a short line below. `dark` uses the black label instead of the brush. */
export function SectionHeading({ eyebrow, title, highlight, sub, dark = false, center = false }) {
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-4xl"}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-4">{title} {highlight && (dark ? <span className="slab">{highlight}</span> : <Mark>{highlight}</Mark>)}</h2>
      {sub && <p className="mt-3 max-w-3xl text-lg text-muted">{sub}</p>}
    </Reveal>
  );
}

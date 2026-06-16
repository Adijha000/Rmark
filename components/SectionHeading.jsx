import Reveal from "./Reveal";

// title can include an <em> via the `accent` prop appended in serif gold.
export default function SectionHeading({ eyebrow, title, accent, sub, center, className = "" }) {
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="text-3xl md:text-[2.6rem] leading-[1.05]">
        {title} {accent && <span className="serif-accent">{accent}</span>}
      </h2>
      {sub && <p className="lead mt-4">{sub}</p>}
    </Reveal>
  );
}

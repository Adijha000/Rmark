import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, accent, sub, center, className = "" }) {
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      {eyebrow && <p className={`eyebrow mb-4 ${center ? "center" : ""}`}>{eyebrow}</p>}
      <h2 className="text-3xl md:text-[2.8rem] leading-[1.04]">
        {title} {accent && <span className="serif-accent">{accent}</span>}
      </h2>
      {sub && <p className="lead mt-5">{sub}</p>}
    </Reveal>
  );
}

"use client";
import { useEffect, useState } from "react";
import { LogoMark } from "./Logo";

// A single orchestrated entrance, played once per hard page load: the
// monogram draws itself in, holds a beat, then the curtain parts to reveal
// the page beneath. Deliberately the only "on load" animation on the site —
// everything else only animates in response to scroll or interaction.
export default function PageIntro() {
  const [stage, setStage] = useState("draw"); // draw -> hold -> leave -> done

  useEffect(() => {
    const t1 = setTimeout(() => setStage("hold"), 650);
    const t2 = setTimeout(() => setStage("leave"), 950);
    const t3 = setTimeout(() => setStage("done"), 1500);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  if (stage === "done") return null;

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-[200] grid place-items-center bg-[var(--color-bg)]"
      style={{
        transition: "opacity 0.55s ease, transform 0.55s cubic-bezier(.76,0,.24,1)",
        opacity: stage === "leave" ? 0 : 1,
        transform: stage === "leave" ? "scale(1.04)" : "none",
        pointerEvents: stage === "leave" ? "none" : "auto",
      }}
    >
      <div
        style={{
          transition: "opacity 0.5s ease, transform 0.6s cubic-bezier(.22,1,.36,1)",
          opacity: stage === "draw" ? 0 : 1,
          transform: stage === "draw" ? "scale(0.82)" : "scale(1)",
        }}
      >
        <LogoMark className="w-16 h-16 md:w-20 md:h-20" />
      </div>
      <svg className="absolute w-24 h-24 md:w-28 md:h-28" viewBox="0 0 100 100" fill="none" aria-hidden>
        <circle
          cx="50" cy="50" r="46"
          stroke="var(--color-gold)"
          strokeWidth="1.5"
          strokeLinecap="round"
          pathLength="100"
          style={{
            strokeDasharray: 100,
            strokeDashoffset: stage === "draw" ? 100 : 0,
            transition: "stroke-dashoffset 0.6s cubic-bezier(.65,0,.35,1)",
            opacity: stage === "leave" ? 0 : 1,
          }}
        />
      </svg>
    </div>
  );
}

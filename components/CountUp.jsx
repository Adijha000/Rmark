"use client";
import { useEffect, useRef, useState } from "react";

// Animates a number up when scrolled into view. Keeps any prefix/suffix (+, %, etc).
export default function CountUp({ value, className = "" }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(formatLike(value, 0));
  const started = useRef(false);

  const match = String(value).match(/([\d,]+(?:\.\d+)?)/);
  const target = match ? parseFloat(match[1].replace(/,/g, "")) : null;

  useEffect(() => {
    if (target === null) {
      setDisplay(value);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const dur = 1500;
        const t0 = performance.now();
        const tick = (t) => {
          const p = Math.min((t - t0) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setDisplay(formatLike(value, target * eased));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.disconnect();
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [value, target]);

  return <span ref={ref} className={className}>{display}</span>;
}

function formatLike(original, n) {
  const str = String(original);
  const match = str.match(/([\d,]+(?:\.\d+)?)/);
  if (!match) return str;
  const raw = match[1];
  const hasComma = raw.includes(",");
  const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
  let num = decimals ? n.toFixed(decimals) : String(Math.round(n));
  if (hasComma) num = Number(num).toLocaleString("en-IN");
  return str.replace(raw, num);
}

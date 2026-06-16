"use client";
import { useRef } from "react";

// Button/element that gently follows the cursor for a premium tactile feel.
export default function Magnetic({ children, className = "", strength = 0.35 }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  const reset = () => {
    const el = ref.current;
    if (el) el.style.transform = "";
  };

  return (
    <span
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className={`inline-flex ${className}`}
      style={{ transition: "transform 0.35s cubic-bezier(.22,1,.36,1)", willChange: "transform" }}
    >
      {children}
    </span>
  );
}

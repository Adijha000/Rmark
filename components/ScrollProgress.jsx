"use client";
import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [scale, setScale] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setScale(max > 0 ? h.scrollTop / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div className="scroll-progress w-full" style={{ transform: `scaleX(${scale})` }} aria-hidden />;
}

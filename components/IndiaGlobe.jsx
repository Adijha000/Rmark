"use client";
import { useEffect, useRef, useState } from "react";
import createGlobe from "cobe";
import { MapPin } from "lucide-react";

// A dark, gold-themed 3D globe tilted toward India, with glowing markers at
// our office locations — the same "night globe with highlighted presence"
// treatment used by international trade/logistics sites, built with cobe
// (a tiny WebGL globe renderer) instead of a flat illustrated map.

const CITIES = [
  { name: "Delhi", lat: 28.61, lng: 77.21, blurb: "National Capital Region — client filings and Registry liaison." },
  { name: "Mumbai", lat: 19.08, lng: 72.88, blurb: "Financial capital — startups, brands and corporate IP." },
  { name: "Pune", lat: 18.52, lng: 73.86, blurb: "Tech and manufacturing hub — patents and trademarks." },
  { name: "Nagpur", lat: 21.15, lng: 79.09, blurb: "Central India — trading and industrial brand protection." },
  {
    name: "Chhatrapati Sambhajinagar",
    short: "Sambhajinagar",
    lat: 19.88,
    lng: 75.34,
    blurb: "Our head office — Bungalow No. 6, CIDCO Officers Society, Town Centre.",
    hq: true,
  },
  { name: "Chennai", lat: 13.08, lng: 80.27, blurb: "South India gateway — IT and manufacturing clients." },
];

// Rough phi/theta to bring India's longitude/latitude band to face the camera.
const CENTER_LNG = 78.5;
const CENTER_LAT = 21;
const BASE_PHI = -(CENTER_LNG * Math.PI) / 180;
const BASE_THETA = (CENTER_LAT * Math.PI) / 180 - 0.15;

export default function IndiaGlobe() {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const pointerInteracting = useRef(null);
  const phiRef = useRef(BASE_PHI);
  const thetaRef = useRef(BASE_THETA);
  const targetPhiRef = useRef(BASE_PHI);
  const targetThetaRef = useRef(BASE_THETA);
  const [active, setActive] = useState(null);
  const current = CITIES.find((c) => c.name === active);

  const focus = (city) => {
    if (!city) {
      targetPhiRef.current = BASE_PHI;
      targetThetaRef.current = BASE_THETA;
      return;
    }
    targetPhiRef.current = -(city.lng * Math.PI) / 180;
    targetThetaRef.current = (city.lat * Math.PI) / 180 - 0.15;
  };

  useEffect(() => {
    let width = 0;
    const onResize = () => {
      if (wrapRef.current) width = wrapRef.current.offsetWidth;
    };
    window.addEventListener("resize", onResize);
    onResize();

    let autoRotate = 0;

    const globe = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi: BASE_PHI,
      theta: BASE_THETA,
      dark: 1,
      diffuse: 1.15,
      mapSamples: 15000,
      mapBrightness: 5.5,
      baseColor: [0.22, 0.18, 0.09],
      markerColor: [0.98, 0.78, 0.33],
      glowColor: [0.35, 0.28, 0.12],
      opacity: 0.92,
      markers: CITIES.map((c) => ({
        location: [c.lat, c.lng],
        size: c.hq ? 0.11 : 0.065,
      })),
      onRender: (state) => {
        // ease current phi/theta toward target (auto-rotate when nothing selected)
        if (!pointerInteracting.current) {
          if (targetPhiRef.current === BASE_PHI && targetThetaRef.current === BASE_THETA) {
            autoRotate += 0.0022;
            targetPhiRef.current = BASE_PHI + autoRotate;
          }
          phiRef.current += (targetPhiRef.current - phiRef.current) * 0.04;
          thetaRef.current += (targetThetaRef.current - thetaRef.current) * 0.04;
        }
        state.phi = phiRef.current;
        state.theta = thetaRef.current;
        state.width = width * 2;
        state.height = width * 2;
      },
    });

    const onPointerDown = (e) => {
      pointerInteracting.current = e.clientX;
      canvasRef.current.style.cursor = "grabbing";
    };
    const onPointerUp = () => {
      pointerInteracting.current = null;
      if (canvasRef.current) canvasRef.current.style.cursor = "grab";
    };
    const onPointerMove = (e) => {
      if (pointerInteracting.current !== null) {
        const delta = e.clientX - pointerInteracting.current;
        pointerInteracting.current = e.clientX;
        phiRef.current += delta * 0.006;
        targetPhiRef.current = phiRef.current;
      }
    };
    const el = canvasRef.current;
    el.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointermove", onPointerMove);

    return () => {
      globe.destroy();
      window.removeEventListener("resize", onResize);
      el.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <div>
      <div
        ref={wrapRef}
        className="relative mx-auto w-full max-w-[560px] aspect-square"
      >
        <div
          className="absolute -inset-10 rounded-full"
          style={{ background: "radial-gradient(50% 50% at 50% 50%, rgba(212,175,55,0.18), transparent 72%)", filter: "blur(20px)" }}
          aria-hidden
        />
        <canvas
          ref={canvasRef}
          onPointerEnter={() => (canvasRef.current.style.cursor = "grab")}
          style={{ width: "100%", height: "100%", cursor: "grab", contain: "layout paint size" }}
          aria-label="Interactive 3D globe highlighting TrademarkIndia's office locations across India"
        />
        {/* legend, like the reference site's bottom-left key */}
        <div className="absolute bottom-2 left-2 flex flex-col gap-1 text-[11px] text-[var(--color-muted)]">
          <span className="flex items-center gap-1.5"><i className="w-2 h-2 rounded-full inline-block" style={{ background: "var(--color-gold-light)" }} /> Head office</span>
          <span className="flex items-center gap-1.5"><i className="w-2 h-2 rounded-full inline-block" style={{ background: "var(--color-gold-deep)" }} /> City presence</span>
        </div>
      </div>

      {/* Info panel */}
      <div className="mt-10 max-w-2xl mx-auto">
        <div className="card p-6 min-h-[132px] flex flex-col justify-center text-center">
          {current ? (
            <>
              <p className="flex items-center justify-center gap-2 text-[var(--color-gold-light)] font-semibold text-lg">
                <MapPin size={18} /> {current.name}
                {current.hq && (
                  <span className="text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-full bg-[var(--color-gold-tint)] text-[var(--color-gold)] font-semibold">
                    Head office
                  </span>
                )}
              </p>
              <p className="mt-3 text-[var(--color-ink-soft)] leading-relaxed">{current.blurb}</p>
            </>
          ) : (
            <>
              <p className="flex items-center justify-center gap-2 text-[var(--color-gold-light)] font-semibold text-lg">
                <MapPin size={18} /> Serving clients pan India
              </p>
              <p className="mt-3 text-[var(--color-ink-soft)] leading-relaxed">
                Select a city to see how TrademarkIndia supports brands and innovators there, or drag
                the globe to look around. Headquartered in Chhatrapati Sambhajinagar, Maharashtra, with
                an active presence in Mumbai, Pune, Nagpur, Delhi and Chennai.
              </p>
            </>
          )}
        </div>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {CITIES.map((city) => (
            <button
              key={city.name}
              onClick={() => {
                const next = active === city.name ? null : city.name;
                setActive(next);
                focus(next ? city : null);
              }}
              className={`text-xs px-3.5 py-1.5 rounded-full border transition ${
                active === city.name
                  ? "border-[var(--color-gold)] text-[var(--color-gold-light)] bg-[var(--color-gold-tint)]"
                  : "border-[var(--color-line)] text-[var(--color-muted)] hover:border-[var(--color-gold-deep)] hover:text-[var(--color-ink-soft)]"
              }`}
            >
              {city.short || city.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

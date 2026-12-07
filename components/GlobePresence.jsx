"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { MapPin, Loader2 } from "lucide-react";

const EARTH_IMG = "https://unpkg.com/three-globe/example/img/earth-dark.jpg";
const BUMP_IMG = "https://unpkg.com/three-globe/example/img/earth-topology.png";
const SKY_IMG = "https://unpkg.com/three-globe/example/img/night-sky.png";

const COLORS = {
  hq: "#c9a84c",
  office: "#4caf8a",
};

// Our office locations.
const LOCATIONS = [
  {
    id: "hq",
    name: "Chhatrapati Sambhajinagar",
    short: "HQ · Sambhajinagar",
    type: "Head Office",
    desc: "Bungalow No. 6, CIDCO Officers Society, Town Centre, Maharashtra",
    lat: 19.88,
    lng: 75.34,
    hq: true,
  },
  {
    id: "mumbai",
    name: "Mumbai",
    short: "Mumbai",
    type: "Regional Office",
    desc: "Financial capital — startups, brands and corporate IP",
    lat: 19.08,
    lng: 72.88,
  },
  {
    id: "pune",
    name: "Pune",
    short: "Pune",
    type: "Regional Office",
    desc: "Tech and manufacturing hub — patents and trademarks",
    lat: 18.52,
    lng: 73.86,
  },
  {
    id: "nagpur",
    name: "Nagpur",
    short: "Nagpur",
    type: "Regional Hub",
    desc: "Central India — trading and industrial brand protection",
    lat: 21.15,
    lng: 79.09,
  },
  {
    id: "delhi",
    name: "Delhi",
    short: "Delhi NCR",
    type: "Regional Office",
    desc: "National Capital Region — client filings and Registry liaison",
    lat: 28.61,
    lng: 77.21,
  },
  {
    id: "chennai",
    name: "Chennai",
    short: "Chennai",
    type: "Regional Office",
    desc: "South India gateway — IT and manufacturing clients",
    lat: 13.08,
    lng: 80.27,
  },
];

function preloadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = src;
  });
}

export default function GlobePresence() {
  const wrapRef = useRef(null);
  const hostRef = useRef(null);
  const globeApiRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [active, setActive] = useState(null);

  const focusLocation = useCallback((id) => {
    setActive(id);
    globeApiRef.current?.focus(id);
  }, []);

  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};

    async function init() {
      let GlobeCtor;
      try {
        const mod = await import("globe.gl");
        GlobeCtor = mod.default;
        // textures are fetched by the globe itself, but we preload the base
        // earth texture so the loading state reflects something real
        await preloadImage(EARTH_IMG);
      } catch (e) {
        if (!cancelled) setError(true);
        return;
      }
      if (cancelled) return;

      const host = hostRef.current;
      if (!host) return;

      const hq = LOCATIONS.find((l) => l.hq);
      const arcs = LOCATIONS.filter((l) => !l.hq).map((l) => ({
        startLat: hq.lat,
        startLng: hq.lng,
        endLat: l.lat,
        endLng: l.lng,
      }));

      const world = GlobeCtor()(host)
        .globeImageUrl(EARTH_IMG)
        .bumpImageUrl(BUMP_IMG)
        .backgroundImageUrl(SKY_IMG)
        .showAtmosphere(true)
        .atmosphereColor("#d4af37")
        .atmosphereAltitude(0.2)
        .pointsData(LOCATIONS)
        .pointLat("lat")
        .pointLng("lng")
        .pointColor((d) => (d.hq ? COLORS.hq : COLORS.office))
        .pointRadius((d) => (d.hq ? 0.6 : 0.36))
        .pointAltitude(0.012)
        .pointLabel((d) => `<div style="font:600 11px sans-serif;color:#fff;">${d.name}</div>`)
        .labelsData(LOCATIONS)
        .labelLat("lat")
        .labelLng("lng")
        .labelText((d) => d.short)
        .labelSize((d) => (d.hq ? 0.55 : 0.4))
        .labelColor((d) => (d.hq ? COLORS.hq : "rgba(234,231,223,0.85)"))
        .labelDotRadius(0)
        .labelAltitude(0.013)
        .labelResolution(2)
        .arcsData(arcs)
        .arcColor(() => ["rgba(212,175,55,0.75)", "rgba(212,175,55,0.1)"])
        .arcDashLength(0.4)
        .arcDashGap(2)
        .arcDashAnimateTime(2000)
        .arcStroke(0.32)
        .arcAltitude(0.25)
        .onPointClick((d) => {
          setActive(d.id);
          world.pointOfView({ lat: d.lat, lng: d.lng, altitude: 1.8 }, 1000);
        });

      world.controls().autoRotate = true;
      world.controls().autoRotateSpeed = 0.4;
      world.controls().enableZoom = false;
      world.controls().enablePan = false;

      world.pointOfView({ lat: 22, lng: 79, altitude: 2.1 }, 0);

      // Ctrl/Cmd + scroll → zoom via altitude; plain scroll left for the page.
      const canvas = host.querySelector("canvas");
      const onWheel = (e) => {
        if (!(e.ctrlKey || e.metaKey)) return;
        e.preventDefault();
        const pov = world.pointOfView();
        const next = Math.min(4, Math.max(0.8, pov.altitude + e.deltaY * 0.0015));
        world.pointOfView({ altitude: next }, 0);
      };
      canvas?.addEventListener("wheel", onWheel, { passive: false });

      const resize = () => {
        const w = wrapRef.current?.clientWidth || host.clientWidth;
        const h = wrapRef.current?.clientHeight || host.clientHeight;
        if (!w || !h) return;
        world.width(w);
        world.height(h);
      };
      const ro = new ResizeObserver(resize);
      if (wrapRef.current) ro.observe(wrapRef.current);
      resize();

      globeApiRef.current = {
        focus: (id) => {
          const loc = LOCATIONS.find((l) => l.id === id);
          if (!loc) return;
          world.pointOfView({ lat: loc.lat, lng: loc.lng, altitude: 1.8 }, 1000);
        },
      };

      if (!cancelled) setLoading(false);

      cleanup = () => {
        ro.disconnect();
        canvas?.removeEventListener("wheel", onWheel);
        host.innerHTML = "";
      };
    }

    init();
    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  const activeLoc = LOCATIONS.find((l) => l.id === active);

  return (
    <div>
      <div
        ref={wrapRef}
        className="relative w-full rounded-[1.75rem] overflow-hidden border border-[var(--color-line)] aspect-square sm:aspect-[4/3] lg:aspect-video"
        style={{ background: "radial-gradient(60% 70% at 50% 40%, rgba(212,175,55,0.08), transparent 70%), var(--color-bg)" }}
      >
        <div ref={hostRef} className="absolute inset-0 [&_canvas]:!cursor-grab" />

        {loading && !error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[var(--color-muted)]">
            <Loader2 size={28} className="animate-spin text-[var(--color-gold)]" />
            <span className="text-xs">Loading the globe…</span>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-[var(--color-muted)] text-sm px-6 text-center">
            <span>The interactive globe couldn't load right now.</span>
          </div>
        )}

        {activeLoc && !loading && (
          <div className="absolute top-4 left-4 max-w-[260px] glass rounded-2xl p-4 shadow-xl">
            <p className="flex items-center gap-1.5 text-[var(--color-gold-light)] font-semibold text-sm">
              <MapPin size={14} /> {activeLoc.name}
              {activeLoc.hq && (
                <span className="text-[9px] uppercase tracking-wide px-1.5 py-0.5 rounded-full bg-[var(--color-gold-tint)] text-[var(--color-gold)] font-semibold">
                  HQ
                </span>
              )}
            </p>
            <p className="mt-1 text-[11px] uppercase tracking-wide text-[var(--color-muted)]">{activeLoc.type}</p>
            <p className="mt-1.5 text-xs text-[var(--color-body)] leading-relaxed">{activeLoc.desc}</p>
          </div>
        )}

        {!loading && (
          <div className="absolute bottom-4 left-4 flex flex-col gap-1.5 text-[11px] text-[var(--color-muted)]">
            <span className="flex items-center gap-1.5">
              <i className="w-2 h-2 rounded-full inline-block" style={{ background: COLORS.hq }} /> Head office
            </span>
            <span className="flex items-center gap-1.5">
              <i className="w-2 h-2 rounded-full inline-block" style={{ background: COLORS.office }} /> Regional office / hub
            </span>
          </div>
        )}

        {!loading && (
          <div className="absolute bottom-4 right-4 text-[10px] text-[var(--color-muted)] text-right leading-relaxed hidden sm:block">
            Drag · Ctrl+Scroll to zoom · Click a point
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {LOCATIONS.map((loc) => (
          <button
            key={loc.id}
            onClick={() => focusLocation(active === loc.id ? null : loc.id)}
            className={`text-xs px-3.5 py-1.5 rounded-full border transition ${
              active === loc.id
                ? "border-[var(--color-gold)] text-[var(--color-gold-light)] bg-[var(--color-gold-tint)]"
                : "border-[var(--color-line)] text-[var(--color-muted)] hover:border-[var(--color-gold-deep)] hover:text-[var(--color-ink-soft)]"
            }`}
          >
            {loc.short}
          </button>
        ))}
      </div>
    </div>
  );
}

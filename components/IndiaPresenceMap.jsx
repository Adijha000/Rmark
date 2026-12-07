"use client";
import { useState } from "react";
import { MapPin } from "lucide-react";

// Simplified India silhouette (low poly) used purely as a locator backdrop.
const INDIA_PATH =
  "M 300 18 L 318 34 L 322 52 L 340 58 L 352 50 L 368 60 L 384 56 L 404 70 L 416 68 L 424 84 L 416 100 L 424 116 L 440 120 L 452 138 L 444 154 L 456 168 L 448 186 L 430 192 L 420 210 L 430 226 L 420 244 L 430 260 L 418 278 L 426 296 L 410 312 L 416 332 L 398 344 L 404 364 L 388 380 L 392 400 L 374 414 L 378 434 L 360 452 L 364 472 L 346 492 L 350 512 L 332 534 L 322 556 L 304 578 L 296 600 L 280 616 L 270 598 L 274 576 L 258 560 L 262 538 L 246 520 L 250 498 L 234 480 L 230 458 L 214 444 L 216 422 L 200 408 L 198 386 L 182 372 L 184 350 L 168 336 L 172 314 L 158 300 L 164 280 L 150 264 L 158 246 L 146 230 L 156 214 L 148 196 L 160 182 L 156 162 L 172 150 L 170 130 L 188 120 L 190 100 L 208 92 L 212 72 L 230 66 L 238 48 L 256 44 L 266 26 L 284 24 Z M 94 358 L 110 350 L 126 360 L 122 380 L 104 386 L 90 376 Z";

// City markers positioned within the same 500×650 viewBox as the silhouette above.
const CITIES = [
  {
    name: "Delhi",
    x: 300,
    y: 150,
    blurb: "National Capital Region — client filings and Registry liaison.",
  },
  {
    name: "Mumbai",
    x: 196,
    y: 356,
    blurb: "Financial capital — startups, brands and corporate IP.",
  },
  {
    name: "Pune",
    x: 232,
    y: 384,
    blurb: "Tech and manufacturing hub — patents and trademarks.",
  },
  {
    name: "Nagpur",
    x: 300,
    y: 350,
    blurb: "Central India — trading and industrial brand protection.",
  },
  {
    name: "Chhatrapati Sambhajinagar",
    short: "Aurangabad",
    x: 240,
    y: 368,
    blurb: "Our head office — Bungalow No. 6, CIDCO Officers Society, Town Centre.",
    hq: true,
  },
  {
    name: "Chennai",
    x: 296,
    y: 548,
    blurb: "South India gateway — IT and manufacturing clients.",
  },
];

// Soft highlight region roughly tracing Maharashtra, behind the four MH markers.
const MAHARASHTRA_HIGHLIGHT = "M 150 320 L 320 310 L 340 400 L 260 420 L 200 410 L 160 370 Z";

export default function IndiaPresenceMap() {
  const [active, setActive] = useState(null);
  const current = CITIES.find((c) => c.name === active);

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-center">
      {/* Map */}
      <div className="lg:col-span-7 relative mx-auto w-full max-w-[420px]">
        <svg
          viewBox="0 0 500 650"
          className="w-full h-auto"
          role="img"
          aria-label="Map of India showing TrademarkIndia presence across Mumbai, Delhi, Chennai, Nagpur, Pune, Aurangabad and Maharashtra"
        >
          <defs>
            <linearGradient id="indiaFill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--color-panel-2)" />
              <stop offset="100%" stopColor="var(--color-panel)" />
            </linearGradient>
            <radialGradient id="pingGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--color-gold)" stopOpacity="0.9" />
              <stop offset="100%" stopColor="var(--color-gold)" stopOpacity="0" />
            </radialGradient>
          </defs>

          <path
            d={INDIA_PATH}
            fill="url(#indiaFill)"
            stroke="var(--color-line)"
            strokeWidth="2"
          />
          <path
            d={MAHARASHTRA_HIGHLIGHT}
            fill="var(--color-gold)"
            fillOpacity="0.1"
            stroke="var(--color-gold-deep)"
            strokeOpacity="0.5"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />

          {CITIES.map((city) => {
            const isActive = active === city.name;
            return (
              <g
                key={city.name}
                transform={`translate(${city.x}, ${city.y})`}
                className="cursor-pointer"
                onMouseEnter={() => setActive(city.name)}
                onFocus={() => setActive(city.name)}
                onMouseLeave={() => setActive((a) => (a === city.name ? null : a))}
                onClick={() => setActive((a) => (a === city.name ? null : city.name))}
                tabIndex={0}
                role="button"
                aria-label={city.name}
              >
                {(isActive || city.hq) && (
                  <circle r="14" fill="url(#pingGlow)" className={city.hq ? "ping-ring-slow" : ""} />
                )}
                <circle
                  r={city.hq ? 6.5 : 5}
                  fill={isActive || city.hq ? "var(--color-gold)" : "var(--color-gold-light)"}
                  stroke="var(--color-bg)"
                  strokeWidth="2"
                />
                <text
                  y={-12}
                  textAnchor="middle"
                  className="select-none"
                  style={{
                    fontSize: "11px",
                    fill: isActive ? "var(--color-gold-light)" : "var(--color-muted)",
                    fontWeight: isActive || city.hq ? 600 : 500,
                    transition: "fill 0.2s",
                  }}
                >
                  {city.short || city.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Info panel */}
      <div className="lg:col-span-5">
        <div className="card p-6 min-h-[180px] flex flex-col justify-center">
          {current ? (
            <>
              <p className="flex items-center gap-2 text-[var(--color-gold-light)] font-semibold text-lg">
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
              <p className="flex items-center gap-2 text-[var(--color-gold-light)] font-semibold text-lg">
                <MapPin size={18} /> Serving clients pan India
              </p>
              <p className="mt-3 text-[var(--color-ink-soft)] leading-relaxed">
                Hover or tap a city on the map to see how TrademarkIndia supports brands and
                innovators there. Headquartered in Chhatrapati Sambhajinagar, Maharashtra, with an
                active presence in Mumbai, Pune, Nagpur, Delhi and Chennai.
              </p>
            </>
          )}
          <div className="mt-5 flex flex-wrap gap-2">
            {CITIES.map((city) => (
              <button
                key={city.name}
                onMouseEnter={() => setActive(city.name)}
                onClick={() => setActive((a) => (a === city.name ? null : city.name))}
                className={`text-xs px-3 py-1.5 rounded-full border transition ${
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
    </div>
  );
}

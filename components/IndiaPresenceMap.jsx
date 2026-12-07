"use client";
import { useState } from "react";
import { MapPin } from "lucide-react";

// Equirectangular projection, calibrated to India's real bounding box, so
// every marker below sits at its true relative position, not a guess.
const LAT_MIN = 8, LAT_MAX = 37.5;
const LON_MIN = 68, LON_MAX = 97.5;
const PAD = 40, W = 640, H = 780;
const PLOT_W = W - PAD * 2, PLOT_H = H - PAD * 2;
const project = (lon, lat) => [
  PAD + ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * PLOT_W,
  PAD + ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * PLOT_H,
];

// Real national outline, traced clockwise from real lat/long anchor points
// along India's actual land border and coastline — Kashmir and the Himalayan
// frontier, the Arunachal/Myanmar northeast, the Bangladesh "chicken neck",
// the full Bay of Bengal coast down to Kanyakumari, the Arabian Sea coast
// back up through Kerala, Karnataka, Goa and Maharashtra, the Gujarat/Kutch
// bulge, and the Pakistan border home to Kashmir — via the same projection
// as the city markers, so the silhouette and the markers always agree.
const BORDER_POINTS = [
  [77.0, 35.5], [78.5, 34.5], [79.5, 33.3], [81.0, 30.9], [83.0, 29.8],
  [85.2, 28.2], [88.1, 27.9], [88.9, 27.2], [89.5, 26.8], [91.5, 27.8],
  [94.0, 29.0], [97.1, 28.3], [96.4, 26.6], [95.0, 24.9], [93.3, 22.9],
  [92.3, 22.2], [91.9, 23.7], [91.4, 24.3], [89.9, 25.3], [88.9, 25.2],
  [88.2, 24.5], [88.6, 23.0], [88.9, 22.2], [87.5, 21.6], [86.7, 20.6],
  [85.0, 19.3], [83.9, 18.3], [82.2, 16.9], [80.3, 15.8], [80.3, 13.1],
  [79.8, 11.9], [79.3, 10.3], [77.5, 8.2], [76.4, 8.9], [75.3, 10.5],
  [74.8, 12.5], [73.9, 14.8], [72.9, 17.0], [72.7, 20.0], [70.5, 20.8],
  [69.6, 22.4], [68.2, 23.7], [70.2, 24.4], [70.0, 26.0], [71.0, 28.0],
  [73.5, 30.0], [74.5, 32.3], [74.0, 33.5], [76.0, 34.8],
];
const INDIA_PATH = BORDER_POINTS.map(([lon, lat], i) => `${i === 0 ? "M" : "L"} ${project(lon, lat).map((n) => n.toFixed(1)).join(" ")}`).join(" ") + " Z";

const CITIES = [
  { name: "Delhi", lon: 77.21, lat: 28.61, blurb: "National Capital Region — client filings and Registry liaison." },
  { name: "Mumbai", lon: 72.88, lat: 19.08, blurb: "Financial capital — startups, brands and corporate IP." },
  { name: "Pune", lon: 73.86, lat: 18.52, blurb: "Tech and manufacturing hub — patents and trademarks." },
  { name: "Nagpur", lon: 79.09, lat: 21.15, blurb: "Central India — trading and industrial brand protection." },
  {
    name: "Chhatrapati Sambhajinagar",
    short: "Sambhajinagar",
    lon: 75.34,
    lat: 19.88,
    blurb: "Our head office — Bungalow No. 6, CIDCO Officers Society, Town Centre.",
    hq: true,
  },
  { name: "Chennai", lon: 80.27, lat: 13.08, blurb: "South India gateway — IT and manufacturing clients." },
].map((c) => ({ ...c, pos: project(c.lon, c.lat) }));

const HQ = CITIES.find((c) => c.hq);

export default function IndiaPresenceMap() {
  const [active, setActive] = useState(null);
  const current = CITIES.find((c) => c.name === active);

  return (
    <div>
      {/* Map */}
      <div className="relative mx-auto w-full max-w-[620px]">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto"
          role="img"
          aria-label="Map of India showing TrademarkIndia presence across Mumbai, Delhi, Chennai, Nagpur, Pune, Chhatrapati Sambhajinagar and Maharashtra"
        >
          <defs>
            <linearGradient id="indiaFill" x1="0" y1="0" x2="0.3" y2="1">
              <stop offset="0%" stopColor="var(--color-panel-2)" />
              <stop offset="100%" stopColor="var(--color-panel)" />
            </linearGradient>
            <radialGradient id="pingGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--color-gold)" stopOpacity="0.9" />
              <stop offset="100%" stopColor="var(--color-gold)" stopOpacity="0" />
            </radialGradient>
            <filter id="indiaShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="10" stdDeviation="18" floodColor="#000" floodOpacity="0.45" />
            </filter>
          </defs>

          <path d={INDIA_PATH} fill="url(#indiaFill)" stroke="var(--color-gold-deep)" strokeOpacity="0.55" strokeWidth="2" filter="url(#indiaShadow)" />
          <path d={INDIA_PATH} fill="none" stroke="var(--color-line)" strokeWidth="1" />

          {/* hub-and-spoke lines from HQ to every other city */}
          {CITIES.filter((c) => !c.hq).map((c) => (
            <line
              key={`line-${c.name}`}
              x1={HQ.pos[0]} y1={HQ.pos[1]} x2={c.pos[0]} y2={c.pos[1]}
              stroke="var(--color-gold)"
              strokeOpacity={active === c.name ? 0.7 : 0.22}
              strokeWidth={active === c.name ? 1.6 : 1}
              strokeDasharray="5 5"
              style={{ transition: "stroke-opacity 0.25s" }}
            />
          ))}

          {CITIES.map((city) => {
            const isActive = active === city.name;
            const [x, y] = city.pos;
            const labelBelow = city.hq;
            return (
              <g
                key={city.name}
                transform={`translate(${x}, ${y})`}
                className="cursor-pointer"
                onMouseEnter={() => setActive(city.name)}
                onFocus={() => setActive(city.name)}
                onMouseLeave={() => setActive((a) => (a === city.name ? null : a))}
                onClick={() => setActive((a) => (a === city.name ? null : city.name))}
                onTouchStart={() => setActive((a) => (a === city.name ? null : city.name))}
                tabIndex={0}
                role="button"
                aria-label={city.name}
              >
                {/* Enlarged invisible hit-area so hover/tap reliably registers beyond the tiny visible dot */}
                <circle r={26} fill="transparent" />
                {(isActive || city.hq) && (
                  <circle r={city.hq ? 20 : 16} fill="url(#pingGlow)" className={city.hq ? "ping-ring-slow" : ""} />
                )}
                <circle
                  r={city.hq ? 9 : 7}
                  fill={isActive || city.hq ? "var(--color-gold)" : "var(--color-gold-light)"}
                  stroke="var(--color-bg)"
                  strokeWidth="2.5"
                />
                <text
                  y={labelBelow ? 24 : -14}
                  textAnchor="middle"
                  className="select-none"
                  style={{
                    fontSize: "15px",
                    fontFamily: "var(--font-sans)",
                    fill: isActive ? "var(--color-gold-light)" : "var(--color-ink-soft)",
                    fontWeight: isActive || city.hq ? 700 : 500,
                    transition: "fill 0.2s",
                    paintOrder: "stroke",
                    stroke: "var(--color-bg)",
                    strokeWidth: 4,
                    strokeLinejoin: "round",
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
                Hover or tap a city to see how TrademarkIndia supports brands and innovators there.
                Headquartered in Chhatrapati Sambhajinagar, Maharashtra, with an active presence in
                Mumbai, Pune, Nagpur, Delhi and Chennai.
              </p>
            </>
          )}
        </div>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {CITIES.map((city) => (
            <button
              key={city.name}
              onMouseEnter={() => setActive(city.name)}
              onClick={() => setActive((a) => (a === city.name ? null : city.name))}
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

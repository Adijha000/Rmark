"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { MapPin, Loader2 } from "lucide-react";

// Source: Subhash9325/GeoJson-Data-of-Indian-States (state-level boundaries,
// NAME_1 field holds the state name), served via the jsDelivr GitHub CDN.
const GEOJSON_URL =
  "https://cdn.jsdelivr.net/gh/Subhash9325/GeoJson-Data-of-Indian-States/Indian_States";

// Our office locations. `hq: true` marks the head office the arcs radiate from.
const LOCATIONS = [
  {
    id: "hq",
    name: "Chhatrapati Sambhajinagar",
    short: "HQ · Sambhajinagar",
    type: "Head Office",
    address: "Bungalow No. 6, CIDCO Officers Society, Town Centre, Maharashtra",
    lat: 19.88,
    lng: 75.34,
    hq: true,
  },
  {
    id: "mumbai",
    name: "Mumbai",
    short: "Mumbai",
    type: "Regional Office",
    address: "Financial capital — startups, brands and corporate IP",
    lat: 19.08,
    lng: 72.88,
  },
  {
    id: "pune",
    name: "Pune",
    short: "Pune",
    type: "Regional Office",
    address: "Tech and manufacturing hub — patents and trademarks",
    lat: 18.52,
    lng: 73.86,
  },
  {
    id: "nagpur",
    name: "Nagpur",
    short: "Nagpur",
    type: "Regional Hub",
    address: "Central India — trading and industrial brand protection",
    lat: 21.15,
    lng: 79.09,
  },
  {
    id: "delhi",
    name: "Delhi",
    short: "Delhi NCR",
    type: "Regional Office",
    address: "National Capital Region — client filings and Registry liaison",
    lat: 28.61,
    lng: 77.21,
  },
  {
    id: "chennai",
    name: "Chennai",
    short: "Chennai",
    type: "Regional Office",
    address: "South India gateway — IT and manufacturing clients",
    lat: 13.08,
    lng: 80.27,
  },
];

// Map geographic center for projecting lon/lat onto the flat plane the
// extruded state mesh sits on.
const CENTER_LAT = 22.5;
const CENTER_LNG = 80.5;
const PROJECT_SCALE = 0.62;

function project(lat, lng) {
  const x = (lng - CENTER_LNG) * Math.cos((CENTER_LAT * Math.PI) / 180) * PROJECT_SCALE;
  const z = -(lat - CENTER_LAT) * PROJECT_SCALE;
  return [x, z];
}

export default function IndiaMap3D() {
  const wrapRef = useRef(null);
  const canvasHostRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [active, setActive] = useState(null);
  const sceneApiRef = useRef(null);

  const focusCity = useCallback((id) => {
    setActive(id);
    sceneApiRef.current?.focus(id);
  }, []);

  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};

    async function init() {
      const THREE = await import("three");
      const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js");

      let geojson;
      try {
        const res = await fetch(GEOJSON_URL);
        geojson = await res.json();
      } catch (e) {
        if (!cancelled) setError(true);
        return;
      }
      if (cancelled) return;

      const host = canvasHostRef.current;
      if (!host) return;

      // ---------- renderer / scene / camera ----------
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      host.appendChild(renderer.domElement);

      scene.add(new THREE.AmbientLight(0xffe8bf, 0.65));
      const key = new THREE.DirectionalLight(0xffe0a0, 1.1);
      key.position.set(4, 8, 5);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0x3fffb0, 0.35);
      rim.position.set(-6, 4, -4);
      scene.add(rim);

      // ---------- build extruded state mesh ----------
      const group = new THREE.Group();
      const borderGroup = new THREE.Group();
      const matteMaterial = new THREE.MeshStandardMaterial({
        color: 0x0c1210,
        roughness: 0.85,
        metalness: 0.15,
      });
      const borderMaterial = new THREE.LineBasicMaterial({
        color: 0xd4af37,
        transparent: true,
        opacity: 0.55,
      });

      const DECIMATE = 3; // keep every Nth coordinate to tame huge coastline rings

      const ringToPoints = (ring) => {
        const pts = [];
        for (let i = 0; i < ring.length; i += DECIMATE) {
          const [lng, lat] = ring[i];
          const [x, z] = project(lat, lng);
          pts.push(new THREE.Vector2(x, z));
        }
        const [lng0, lat0] = ring[0];
        const first = project(lat0, lng0);
        if (pts.length && (pts[pts.length - 1].x !== first[0] || pts[pts.length - 1].y !== first[1])) {
          pts.push(new THREE.Vector2(first[0], first[1]));
        }
        return pts;
      };

      const addPolygon = (polygon) => {
        if (!polygon?.length) return;
        const outer = ringToPoints(polygon[0]);
        if (outer.length < 3) return;
        const shape = new THREE.Shape(outer);
        for (let i = 1; i < polygon.length; i++) {
          const hole = ringToPoints(polygon[i]);
          if (hole.length >= 3) shape.holes.push(new THREE.Path(hole));
        }
        const geo = new THREE.ExtrudeGeometry(shape, {
          depth: 0.045,
          bevelEnabled: false,
          curveSegments: 1,
        });
        geo.rotateX(-Math.PI / 2);
        const mesh = new THREE.Mesh(geo, matteMaterial);
        group.add(mesh);

        const edgeGeo = new THREE.BufferGeometry().setFromPoints(
          outer.map((p) => new THREE.Vector3(p.x, 0.047, p.y))
        );
        borderGroup.add(new THREE.LineLoop(edgeGeo, borderMaterial));
      };

      try {
        for (const feature of geojson.features || []) {
          const g = feature.geometry;
          if (!g) continue;
          if (g.type === "Polygon") addPolygon(g.coordinates);
          else if (g.type === "MultiPolygon") for (const poly of g.coordinates) addPolygon(poly);
        }
      } catch (e) {
        // malformed feature — keep whatever extruded so far
      }

      scene.add(group);
      scene.add(borderGroup);

      // soft ambient glow disc beneath the map
      const glowGeo = new THREE.CircleGeometry(7, 48);
      const glowMat = new THREE.MeshBasicMaterial({
        color: 0xd4af37,
        transparent: true,
        opacity: 0.05,
        side: THREE.DoubleSide,
      });
      const glow = new THREE.Mesh(glowGeo, glowMat);
      glow.rotation.x = -Math.PI / 2;
      glow.position.y = -0.2;
      scene.add(glow);

      // ---------- markers ----------
      const markerGroup = new THREE.Group();
      const markerMeshes = [];
      const labelEls = [];

      for (const loc of LOCATIONS) {
        const [x, z] = project(loc.lat, loc.lng);
        const size = loc.hq ? 0.16 : 0.1;
        const color = loc.hq ? 0xf0d27a : 0x3fd68c;
        const geo = new THREE.SphereGeometry(size, 20, 20);
        const mat = new THREE.MeshStandardMaterial({
          color,
          emissive: color,
          emissiveIntensity: loc.hq ? 1.1 : 0.7,
          roughness: 0.3,
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(x, 0.2, z);
        mesh.userData.locId = loc.id;
        markerGroup.add(mesh);
        markerMeshes.push(mesh);

        // thin stem connecting marker to the surface
        const stemGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.2, 6);
        const stemMesh = new THREE.Mesh(
          stemGeo,
          new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.5 })
        );
        stemMesh.position.set(x, 0.1, z);
        markerGroup.add(stemMesh);

        // floating HTML label
        const label = document.createElement("div");
        label.textContent = loc.short;
        label.style.cssText =
          "position:absolute;transform:translate(-50%,-140%);font-size:11px;font-weight:600;" +
          "color:" + (loc.hq ? "#f0d27a" : "#eae7df") + ";white-space:nowrap;pointer-events:none;" +
          "text-shadow:0 2px 6px rgba(0,0,0,0.9);letter-spacing:0.02em;";
        host.appendChild(label);
        labelEls.push({ el: label, pos: new THREE.Vector3(x, 0.32, z) });
      }
      scene.add(markerGroup);

      // ---------- animated arcs, HQ -> each city ----------
      const hq = LOCATIONS.find((l) => l.hq);
      const [hqx, hqz] = project(hq.lat, hq.lng);
      const arcPulses = [];

      for (const loc of LOCATIONS) {
        if (loc.hq) continue;
        const [x, z] = project(loc.lat, loc.lng);
        const start = new THREE.Vector3(hqx, 0.1, hqz);
        const end = new THREE.Vector3(x, 0.1, z);
        const mid = start.clone().lerp(end, 0.5);
        mid.y += start.distanceTo(end) * 0.32 + 0.4;
        const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
        const tubeGeo = new THREE.TubeGeometry(curve, 48, 0.012, 6, false);
        const tubeMat = new THREE.MeshBasicMaterial({
          color: 0xd4af37,
          transparent: true,
          opacity: 0.3,
        });
        scene.add(new THREE.Mesh(tubeGeo, tubeMat));

        const pulseGeo = new THREE.SphereGeometry(0.035, 10, 10);
        const pulseMat = new THREE.MeshBasicMaterial({ color: 0xf6e2a0 });
        const pulse = new THREE.Mesh(pulseGeo, pulseMat);
        scene.add(pulse);
        arcPulses.push({ curve, pulse, offset: Math.random() });
      }

      // ---------- camera + controls ----------
      camera.position.set(0, 3.6, 4.6);
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.target.set(0, 0, 0);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.minPolarAngle = Math.PI / 5;
      controls.maxPolarAngle = Math.PI / 2.25;
      controls.minAzimuthAngle = -Math.PI / 3;
      controls.maxAzimuthAngle = Math.PI / 3;
      controls.enableZoom = false;
      controls.enablePan = false;
      controls.rotateSpeed = 0.5;
      controls.update();

      // Ctrl/Cmd + scroll → zoom (dolly); plain scroll is left to the page.
      const onWheel = (e) => {
        if (!(e.ctrlKey || e.metaKey)) return;
        e.preventDefault();
        const dir = camera.position.clone().sub(controls.target);
        const dist = THREE.MathUtils.clamp(dir.length() + e.deltaY * 0.0025, 2.6, 7.5);
        dir.setLength(dist);
        camera.position.copy(controls.target.clone().add(dir));
      };
      renderer.domElement.addEventListener("wheel", onWheel, { passive: false });

      // ---------- click-to-focus (markers) ----------
      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      let cameraAnim = null;

      const focus = (id) => {
        const loc = LOCATIONS.find((l) => l.id === id);
        if (!loc) return;
        const [x, z] = project(loc.lat, loc.lng);
        const targetPos = new THREE.Vector3(x, 0, z);
        const fromTarget = controls.target.clone();
        const fromCam = camera.position.clone();
        const camOffset = new THREE.Vector3(0, 2.3, 2.6);
        const toCam = targetPos.clone().add(camOffset);
        const start = performance.now();
        const duration = 900;
        cameraAnim = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const ease = 1 - Math.pow(1 - t, 3);
          controls.target.lerpVectors(fromTarget, targetPos, ease);
          camera.position.lerpVectors(fromCam, toCam, ease);
          if (t >= 1) cameraAnim = null;
        };
      };
      sceneApiRef.current = { focus };

      const onClick = (e) => {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hit = raycaster.intersectObjects(markerMeshes)[0];
        if (hit) {
          const id = hit.object.userData.locId;
          setActive(id);
          focus(id);
        }
      };
      renderer.domElement.addEventListener("click", onClick);

      // ---------- resize ----------
      const resize = () => {
        const w = wrapRef.current?.clientWidth || host.clientWidth;
        const h = wrapRef.current?.clientHeight || host.clientHeight;
        if (!w || !h) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      const ro = new ResizeObserver(resize);
      if (wrapRef.current) ro.observe(wrapRef.current);
      resize();

      // ---------- render loop ----------
      let raf;
      const tmpVec = new THREE.Vector3();
      const loop = (now) => {
        raf = requestAnimationFrame(loop);
        controls.update();
        cameraAnim?.(now);

        for (const ap of arcPulses) {
          const t = ((now * 0.00018) + ap.offset) % 1;
          ap.curve.getPointAt(t, ap.pulse.position);
          ap.pulse.material.opacity = 1;
        }

        for (const { el, pos } of labelEls) {
          tmpVec.copy(pos).project(camera);
          const w = wrapRef.current?.clientWidth || 0;
          const h = wrapRef.current?.clientHeight || 0;
          const sx = (tmpVec.x * 0.5 + 0.5) * w;
          const sy = (-tmpVec.y * 0.5 + 0.5) * h;
          const visible = tmpVec.z < 1;
          el.style.display = visible ? "block" : "none";
          el.style.left = sx + "px";
          el.style.top = sy + "px";
        }

        renderer.render(scene, camera);
      };
      raf = requestAnimationFrame(loop);

      if (!cancelled) setLoading(false);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        renderer.domElement.removeEventListener("wheel", onWheel);
        renderer.domElement.removeEventListener("click", onClick);
        controls.dispose();
        renderer.dispose();
        for (const { el } of labelEls) el.remove();
        host.removeChild(renderer.domElement);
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
        style={{ background: "radial-gradient(60% 70% at 50% 40%, rgba(212,175,55,0.09), transparent 70%), var(--color-bg)" }}
      >
        <div ref={canvasHostRef} className="absolute inset-0" />

        {loading && !error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[var(--color-muted)]">
            <Loader2 size={28} className="animate-spin text-[var(--color-gold)]" />
            <span className="text-xs">Loading the map of India…</span>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-[var(--color-muted)] text-sm px-6 text-center">
            <span>The interactive map couldn't load right now.</span>
          </div>
        )}

        {/* tooltip card */}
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
            <p className="mt-1.5 text-xs text-[var(--color-body)] leading-relaxed">{activeLoc.address}</p>
          </div>
        )}

        {/* legend */}
        {!loading && (
          <div className="absolute bottom-4 left-4 flex flex-col gap-1.5 text-[11px] text-[var(--color-muted)]">
            <span className="flex items-center gap-1.5">
              <i className="w-2 h-2 rounded-full inline-block" style={{ background: "#f0d27a" }} /> Head office
            </span>
            <span className="flex items-center gap-1.5">
              <i className="w-2 h-2 rounded-full inline-block" style={{ background: "#3fd68c" }} /> Regional office / hub
            </span>
          </div>
        )}

        {/* interaction hint */}
        {!loading && (
          <div className="absolute bottom-4 right-4 text-[10px] text-[var(--color-muted)] text-right leading-relaxed hidden sm:block">
            Drag to tilt · Ctrl+Scroll to zoom · Click a city
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {LOCATIONS.map((loc) => (
          <button
            key={loc.id}
            onClick={() => focusCity(active === loc.id ? null : loc.id)}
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

// Ambient gold glow orbs for section backgrounds. Decorative only.
export default function GlowOrbs({ className = "" }) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none -z-0 ${className}`} aria-hidden>
      <div className="orb float-slow" style={{ width: 420, height: 420, top: "-12%", right: "-6%", background: "radial-gradient(circle, rgba(212,175,55,0.22), transparent 70%)" }} />
      <div className="orb pulse-glow" style={{ width: 320, height: 320, bottom: "-10%", left: "-8%", background: "radial-gradient(circle, rgba(212,175,55,0.13), transparent 70%)" }} />
    </div>
  );
}

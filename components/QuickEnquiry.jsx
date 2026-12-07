"use client";
import { useState } from "react";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { company } from "@/lib/site";

// Compact above-the-fold lead capture. Two fields only, to keep friction low —
// this is the site's primary conversion point, not a full contact form.
export default function QuickEnquiry() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "" });

  const submit = (e) => {
    e.preventDefault();
    const text = `Hi TrademarkIndia, I'd like a free consultation.%0A%0AName: ${form.name}%0APhone: ${form.phone}`;
    window.open(`https://wa.me/${company.phoneRaw}?text=${text}`, "_blank");
    setSent(true);
  };

  return (
    <div className="grad-border p-5 md:p-6 relative overflow-hidden">
      {sent ? (
        <div className="flex items-center gap-3 py-2">
          <CheckCircle2 size={28} className="text-[var(--color-gold)] shrink-0" />
          <div>
            <p className="font-semibold text-[var(--color-ink)]">Request sent</p>
            <p className="text-sm text-[var(--color-body)]">We've opened WhatsApp — send the message and we'll reply shortly.</p>
          </div>
        </div>
      ) : (
        <form onSubmit={submit}>
          <p className="text-sm font-semibold text-[var(--color-ink)] flex items-center gap-2">
            <ShieldCheck size={16} className="text-[var(--color-gold-light)]" />
            Get a free consultation
          </p>
          <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Your name"
              className={inputCls}
            />
            <input
              required
              value={form.phone}
              onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
              placeholder="Phone number"
              className={inputCls}
            />
          </div>
          <button type="submit" className="btn btn-gold w-full justify-center mt-2.5">
            Get Started <ArrowRight size={16} />
          </button>
          <p className="mt-3 text-xs text-[var(--color-muted)]">
            No obligation. We reply within 2 business hours.
          </p>
        </form>
      )}
    </div>
  );
}

const inputCls =
  "w-full sm:w-auto sm:flex-1 bg-[var(--color-bg)] border border-[var(--color-line)] rounded-xl px-4 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)] outline-none focus:border-[var(--color-gold)] transition [color-scheme:dark]";

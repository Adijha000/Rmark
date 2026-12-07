"use client";
import { useState } from "react";
import { Phone, CheckCircle2 } from "lucide-react";
import { services, company } from "@/lib/site";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: services[0].name, message: "" });

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const waText = () =>
    `Hi TrademarkIndia, I'd like help with ${form.service}.%0A%0AName: ${form.name}%0APhone: ${form.phone}%0AEmail: ${form.email}%0A%0A${form.message}`;

  const submit = (e) => {
    e.preventDefault();
    // Open WhatsApp with the prefilled enquiry, and mark as sent.
    window.open(`https://wa.me/${company.phoneRaw}?text=${waText()}`, "_blank");
    setSent(true);
  };

  if (sent) {
    return (
      <div className="card p-8 text-center">
        <CheckCircle2 size={40} className="text-[var(--color-gold)] mx-auto" />
        <h3 className="mt-4 text-xl font-semibold">Thank you, {form.name || "there"}!</h3>
        <p className="mt-2 text-sm text-[var(--color-body)]">
          We've opened WhatsApp with your enquiry. If it didn't open, message us directly at{" "}
          <a href={`tel:${company.phoneRaw}`} className="text-[var(--color-gold-deep)] font-medium">{company.phone}</a>.
        </p>
        <button onClick={() => setSent(false)} className="btn btn-outline mt-6">Send another enquiry</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card p-6 md:p-8 space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Your name" required>
          <input required value={form.name} onChange={update("name")} className={inputCls} placeholder="Jane Doe" />
        </Field>
        <Field label="Phone" required>
          <input required value={form.phone} onChange={update("phone")} className={inputCls} placeholder="+91 ..." />
        </Field>
      </div>
      <Field label="Email">
        <input type="email" value={form.email} onChange={update("email")} className={inputCls} placeholder="you@company.com" />
      </Field>
      <Field label="What do you need help with?">
        <select value={form.service} onChange={update("service")} className={inputCls}>
          {services.map((s) => (
            <option key={s.slug}>{s.name}</option>
          ))}
          <option>Something else</option>
        </select>
      </Field>
      <Field label="Message">
        <textarea rows={4} value={form.message} onChange={update("message")} className={inputCls} placeholder="Tell us a little about your brand or invention…" />
      </Field>
      <button type="submit" className="btn btn-gold w-full justify-center">
        <WhatsAppIcon size={16} /> Send via WhatsApp
      </button>
      <p className="text-xs text-[var(--color-muted)] text-center flex items-center justify-center gap-1.5">
        <Phone size={13} /> Prefer to call? {company.phone}
      </p>
    </form>
  );
}

const inputCls =
  "w-full bg-[var(--color-bg)] border border-[var(--color-line)] rounded-xl px-4 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)] outline-none focus:border-[var(--color-gold)] transition [color-scheme:dark]";

function Field({ label, required, children }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-[var(--color-ink-soft)] mb-1.5 inline-block">
        {label} {required && <span className="text-[var(--color-gold-deep)]">*</span>}
      </span>
      {children}
    </label>
  );
}

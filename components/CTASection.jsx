import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import CTAButton from "./CTAButton";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import { company } from "@/lib/site";
import { images } from "@/lib/images";

export default function CTASection({
  title = "Ready to protect your brand?",
  accent = "Let's begin.",
  sub = "Book a free consultation and we will tell you exactly what protection you need. No jargon, no obligation.",
}) {
  return (
    <section className="section">
      <div className="container-x">
        <Reveal variant="scale" className="grad-border relative overflow-hidden px-7 md:px-16 py-16 md:py-24 text-center">
          <Image
            src={images.contractSigning.src}
            alt={images.contractSigning.alt}
            fill
            sizes="100vw"
            className="object-cover opacity-[0.1]"
            aria-hidden
          />
          <div className="orb spin-slow" style={{ width: 360, height: 360, top: "-30%", left: "-6%", background: "radial-gradient(circle, rgba(212,175,55,0.18), transparent 70%)" }} />
          <div className="orb float-slow" style={{ width: 320, height: 320, bottom: "-30%", right: "-4%", background: "radial-gradient(circle, rgba(212,175,55,0.12), transparent 70%)" }} />
          <h2 className="relative text-3xl md:text-5xl text-[var(--color-ink)] leading-tight max-w-3xl mx-auto">
            {title} <span className="serif-accent">{accent}</span>
          </h2>
          <p className="relative mt-6 text-[var(--color-body)] max-w-xl mx-auto lead">{sub}</p>
          <div className="relative mt-9 flex flex-wrap items-center justify-center gap-3">
            <Magnetic>
              <CTAButton href="/contact" variant="gold" icon="ArrowRight">Free Consultation</CTAButton>
            </Magnetic>
            <CTAButton href={`tel:${company.phoneRaw}`} variant="outline" icon="Phone">
              {company.phone}
            </CTAButton>
          </div>
          <p className="relative mt-7 flex items-center justify-center gap-2 text-xs text-[var(--color-muted)]">
            <ShieldCheck size={14} className="text-[var(--color-gold)]" />
            No obligation · We reply within 2 business hours · 5,000+ brands protected
          </p>
        </Reveal>
      </div>
    </section>
  );
}

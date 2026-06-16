import Link from "next/link";
import CTAButton from "@/components/CTAButton";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] grid place-items-center pt-20">
      <div className="container-x text-center">
        <p className="font-serif italic text-7xl text-[var(--color-gold)]">404</p>
        <h1 className="mt-4 text-3xl md:text-4xl">This page wandered off.</h1>
        <p className="lead mt-4 max-w-md mx-auto">
          The page you're looking for doesn't exist. Let's get you back to protecting your brand.
        </p>
        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          <CTAButton href="/" variant="primary" icon="Home">Back home</CTAButton>
          <CTAButton href="/services" variant="outline">View services</CTAButton>
        </div>
      </div>
    </section>
  );
}

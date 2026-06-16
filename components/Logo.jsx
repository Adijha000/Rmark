import Image from "next/image";
import Link from "next/link";

// variant: "dark" (default, black logo on light bg) | "light" (white logo on dark bg)
export default function Logo({ variant = "dark", className = "" }) {
  const src = variant === "light" ? "/assets/logo-white.png" : "/assets/logo.png";
  return (
    <Link href="/" aria-label="RMark home" className={`inline-flex items-center ${className}`}>
      <Image
        src={src}
        alt="RMark — Trademark Co."
        width={600}
        height={250}
        priority
        className="h-9 w-auto md:h-10"
      />
    </Link>
  );
}

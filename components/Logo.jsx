import Image from "next/image";
import Link from "next/link";

// variant: "light" (default, white logo on dark bg) | "dark" (black logo on light bg)
export default function Logo({ variant = "light", className = "" }) {
  const src = variant === "dark" ? "/assets/logo.png" : "/assets/logo-white.png";
  return (
    <Link href="/" aria-label="RMark home" className={`inline-flex items-center ${className}`}>
      <Image
        src={src}
        alt="RMark Trademark Co."
        width={600}
        height={250}
        priority
        className="h-9 w-auto md:h-10"
      />
    </Link>
  );
}

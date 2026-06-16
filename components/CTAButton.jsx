import Link from "next/link";
import Icon from "./Icon";

// Smart button: internal Link or external <a>. variant: primary|gold|outline|ghost
export default function CTAButton({ href, children, variant = "primary", icon, className = "", external }) {
  const cls = `btn btn-${variant} ${className}`;
  const inner = (
    <>
      {children}
      {icon && <Icon name={icon} size={17} />}
    </>
  );
  const isExternal = external || /^https?:|^mailto:|^tel:/.test(href || "");
  if (isExternal) {
    return (
      <a href={href} target={href?.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

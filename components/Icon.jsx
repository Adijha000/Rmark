import * as Lucide from "lucide-react";

// Renders a lucide icon by name, with a safe fallback.
export default function Icon({ name, ...props }) {
  const Cmp = Lucide[name] || Lucide.Circle;
  return <Cmp {...props} />;
}

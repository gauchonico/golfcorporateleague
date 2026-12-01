import Image from "next/image";
import { cn, initials } from "@/lib/utils";

/** Rounded person photo with an initials fallback. */
export function Avatar({
  src,
  name,
  size = 40,
  className,
  ring = false,
}: {
  src: string | null;
  name: string;
  size?: number;
  className?: string;
  ring?: boolean;
}) {
  return (
    <span
      className={cn(
        "relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-fairway to-forest font-display font-bold text-gold-300",
        ring && "ring-2 ring-white shadow-card",
        className
      )}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.36) }}
    >
      {src ? (
        <Image src={src} alt={name} fill sizes={`${size * 2}px`} className="object-cover" />
      ) : (
        <span aria-hidden="true">{initials(name.replace(/^[A-Z]\.\s*/, (m) => m.replace(".", "")))}</span>
      )}
    </span>
  );
}

import Image from "next/image";
import type { Photo as PhotoT } from "@/lib/content/images";
import { cn } from "@/lib/utils";
import { ToneCover } from "./ToneCover";

/**
 * Fills its (relative, sized) parent with a photo, or falls back to the brand
 * ToneCover illustration when stock images are switched off.
 */
export function Photo({
  photo,
  sizes = "100vw",
  className,
  priority,
  fallbackTone = "forest",
  label,
  tint = false,
}: {
  photo: PhotoT | null;
  sizes?: string;
  className?: string;
  priority?: boolean;
  fallbackTone?: "forest" | "fairway" | "gold";
  label?: string;
  /** Brand-tint the photo slightly so stock imagery sits inside the palette */
  tint?: boolean;
}) {
  if (!photo) return <ToneCover tone={fallbackTone} label={label} className={className} />;
  return (
    // Only default to `relative` when the caller hasn't positioned it (Tailwind's
    // `relative` would otherwise override a passed-in `absolute`).
    <div className={cn(!/(^|\s)!?absolute(\s|$)/.test(className ?? "") && "relative", "overflow-hidden bg-forest", className)}>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      {tint && <div className="absolute inset-0 bg-forest/15 mix-blend-multiply" aria-hidden="true" />}
      {label && (
        <span className="absolute left-3 top-3 rounded-full bg-forest-950/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-ivory backdrop-blur">
          {label}
        </span>
      )}
    </div>
  );
}

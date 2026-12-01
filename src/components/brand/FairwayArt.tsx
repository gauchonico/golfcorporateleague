import Image from "next/image";
import type { Photo } from "@/lib/content/images";
import { cn } from "@/lib/utils";
import { brand } from "./palette";

const FAIRWAY_PATH = "M260 760 C 360 640, 520 620, 640 540 S 820 380, 940 330 S 1140 250, 1260 120";

/**
 * Hero backdrop. Shows `photo` when provided (with brand-green overlays for
 * legibility), otherwise an aerial fairway illustration drawn only from the
 * GCL palette.
 */
export function FairwayArt({
  className,
  photo,
  priority,
}: {
  className?: string;
  photo?: Photo | null;
  priority?: boolean;
}) {
  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      {photo ? (
        <Image src={photo.src} alt="" fill priority={priority} sizes="100vw" className="object-cover" />
      ) : (
        <svg viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          <defs>
            <radialGradient id="fa-bg" cx="70%" cy="30%" r="90%">
              <stop offset="0" stopColor={brand.forest800} />
              <stop offset="0.55" stopColor={brand.forest} />
              <stop offset="1" stopColor={brand.forest950} />
            </radialGradient>
            <linearGradient id="fa-fairway" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={brand.fairway300} />
              <stop offset="1" stopColor={brand.fairway} />
            </linearGradient>
            <pattern id="fa-stripes" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
              <rect width="20" height="40" fill={brand.ivory} opacity="0.06" />
            </pattern>
            <filter id="fa-blur">
              <feGaussianBlur stdDeviation="8" />
            </filter>
          </defs>
          <rect width="1440" height="800" fill="url(#fa-bg)" />
          {Array.from({ length: 70 }).map((_, i) => (
            <circle
              key={i}
              cx={(i * 197) % 1440}
              cy={(i * 131) % 800}
              r={18 + ((i * 7) % 26)}
              fill={i % 3 ? brand.forest950 : brand.forest800}
              opacity={0.75}
            />
          ))}
          <path d={FAIRWAY_PATH} stroke={brand.forest950} strokeWidth="160" fill="none" strokeLinecap="round" opacity="0.5" filter="url(#fa-blur)" />
          <path d={FAIRWAY_PATH} stroke="url(#fa-fairway)" strokeWidth="120" fill="none" strokeLinecap="round" />
          <path d={FAIRWAY_PATH} stroke="url(#fa-stripes)" strokeWidth="120" fill="none" strokeLinecap="round" />
          <ellipse cx="760" cy="520" rx="38" ry="18" fill={brand.gold100} transform="rotate(-25 760 520)" />
          <ellipse cx="1060" cy="330" rx="30" ry="14" fill={brand.gold100} transform="rotate(-30 1060 330)" />
          <ellipse cx="1330" cy="150" rx="26" ry="12" fill={brand.gold100} />
          <ellipse cx="1260" cy="120" rx="70" ry="48" fill={brand.fairway300} />
          <line x1="1268" y1="118" x2="1268" y2="58" stroke={brand.ivory} strokeWidth="3" />
          <path d="M1269 58 L1300 70 L1269 82 Z" fill={brand.gold} />
          {[
            [420, 650],
            [640, 540],
            [900, 350],
            [1180, 170],
          ].map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r="14" fill={brand.ivory} opacity="0.18" />
              <circle cx={x} cy={y} r="5" fill={brand.ivory} />
            </g>
          ))}
        </svg>
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950/90 via-forest-950/55 to-forest-950/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/10 to-forest-950/30" />
      {!photo && <div className="bg-grain absolute inset-0 opacity-60" />}
    </div>
  );
}

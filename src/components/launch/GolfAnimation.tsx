import { brand } from "@/components/brand/palette";
import { cn } from "@/lib/utils";

/**
 * Looping golf scene: tee shot → flight → bounce → roll → in the hole.
 * Pure SVG + CSS keyframes (defined in globals.css under "golf-anim").
 * Decorative; stays still when the user prefers reduced motion.
 */
export function GolfAnimation({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 230" className={cn("golf-anim h-auto w-full", className)} role="img" aria-label="Animated golf ball rolling into the hole">
      <defs>
        <linearGradient id="ga-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={brand.forest950} />
          <stop offset="1" stopColor={brand.forest800} />
        </linearGradient>
        <linearGradient id="ga-hill-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={brand.fairway} />
          <stop offset="1" stopColor={brand.forest} />
        </linearGradient>
        <linearGradient id="ga-fairway" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={brand.fairway300} />
          <stop offset="1" stopColor={brand.fairway} />
        </linearGradient>
        <radialGradient id="ga-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={brand.gold300} />
          <stop offset="1" stopColor={brand.gold} stopOpacity="0" />
        </radialGradient>
        <clipPath id="ga-frame">
          <rect width="400" height="230" rx="24" />
        </clipPath>
      </defs>

      <g clipPath="url(#ga-frame)">
        <rect width="400" height="230" fill="url(#ga-sky)" />
        <circle cx="318" cy="58" r="46" fill="url(#ga-sun)" opacity="0.55" />

        {/* Drifting clouds */}
        <g className="ga-cloud ga-cloud-1" fill={brand.ivory} opacity="0.12">
          <ellipse cx="80" cy="46" rx="34" ry="9" />
          <ellipse cx="98" cy="40" rx="20" ry="9" />
        </g>
        <g className="ga-cloud ga-cloud-2" fill={brand.ivory} opacity="0.09">
          <ellipse cx="230" cy="30" rx="28" ry="7" />
          <ellipse cx="244" cy="25" rx="16" ry="7" />
        </g>

        {/* Hills */}
        <path d="M0 150 C 70 118, 140 128, 210 140 S 340 118, 400 132 V230 H0Z" fill="url(#ga-hill-back)" opacity="0.9" />
        {Array.from({ length: 9 }).map((_, i) => (
          <circle key={i} cx={18 + i * 46} cy={142 - (i % 3) * 6} r={9 + (i % 2) * 4} fill={brand.forest950} opacity="0.55" />
        ))}
        <path d="M0 182 C 90 160, 170 166, 260 172 S 360 170, 400 166 V230 H0Z" fill="url(#ga-fairway)" />
        {/* Mowing stripes */}
        {Array.from({ length: 8 }).map((_, i) => (
          <path key={i} d={`M${i * 56 - 20} 230 L${i * 56 + 10} 168 L${i * 56 + 38} 168 L${i * 56 + 8} 230Z`} fill={brand.ivory} opacity="0.05" />
        ))}

        {/* Green, hole and flag */}
        <ellipse cx="318" cy="176" rx="58" ry="11" fill={brand.fairway300} />
        <ellipse cx="318" cy="177" rx="7" ry="2.6" fill={brand.forest950} />
        <line x1="321" y1="177" x2="321" y2="112" stroke={brand.ivory} strokeWidth="2" strokeLinecap="round" />
        <path className="ga-flag" d="M322 113 L350 120 L322 128 Z" fill={brand.gold} />

        {/* Tee */}
        <rect x="58" y="176" width="3" height="8" rx="1" fill={brand.gold300} />

        {/* Ball trail (faint) */}
        <path d="M62 174 Q 170 40, 286 172" fill="none" stroke={brand.ivory} strokeOpacity="0.18" strokeWidth="1.5" strokeDasharray="2 6" />

        {/* Ball: shadow + ball (x and y animated separately for a natural arc) */}
        <g className="ga-ball-x">
          <ellipse className="ga-shadow" cx="60" cy="181" rx="4.5" ry="1.4" fill={brand.forest950} opacity="0.4" />
          <g className="ga-ball-y">
            <g className="ga-ball-drop">
              <circle cx="60" cy="172" r="4.6" fill="#ffffff" />
              <circle cx="58.6" cy="170.8" r="0.6" fill={brand.stone} opacity="0.5" />
              <circle cx="61.4" cy="171.4" r="0.6" fill={brand.stone} opacity="0.5" />
              <circle cx="60" cy="173.6" r="0.6" fill={brand.stone} opacity="0.5" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}

import { brand } from "./palette";

/** Stylised single-hole map (dashboard "course" card). Decorative only. */
export function CourseMap({ className }: { className?: string }) {
  const trees = Array.from({ length: 46 }).map((_, i) => {
    const a = (i / 46) * Math.PI * 2;
    const rx = 92 + ((i * 13) % 9);
    const ry = 132 + ((i * 7) % 11);
    return {
      cx: Math.round((112 + Math.cos(a) * rx * 0.92) * 10) / 10,
      cy: Math.round((148 + Math.sin(a) * ry * 0.92) * 10) / 10,
      r: 7 + (i % 4),
    };
  });

  return (
    <svg viewBox="0 0 220 300" className={className} role="img" aria-label="Illustrative hole layout">
      <defs>
        <radialGradient id="cm-island" cx="50%" cy="45%" r="60%">
          <stop offset="0" stopColor={brand.fairway} />
          <stop offset="1" stopColor={brand.forest800} />
        </radialGradient>
        <linearGradient id="cm-fw" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={brand.fairway300} />
          <stop offset="1" stopColor={brand.fairway100} />
        </linearGradient>
      </defs>
      <path
        d="M110 8 C 170 14, 205 60, 200 120 C 214 180, 196 250, 140 286 C 100 300, 52 284, 30 240 C 6 190, 14 130, 26 90 C 38 40, 66 4, 110 8 Z"
        fill="url(#cm-island)"
      />
      {trees.map((t, i) => (
        <circle key={i} cx={t.cx} cy={t.cy} r={t.r} fill={brand.forest} />
      ))}
      <path
        d="M100 262 C 92 220, 86 180, 104 140 S 120 80, 118 52"
        stroke="url(#cm-fw)"
        strokeWidth="44"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse cx="118" cy="50" rx="30" ry="22" fill={brand.fairway100} />
      <ellipse cx="146" cy="72" rx="12" ry="7" fill={brand.gold100} />
      <ellipse cx="80" cy="150" rx="10" ry="6" fill={brand.gold100} />
      <ellipse cx="134" cy="182" rx="9" ry="5" fill={brand.gold100} />
      <line x1="120" y1="50" x2="120" y2="26" stroke={brand.ivory} strokeWidth="2" />
      <path d="M121 26 L134 31 L121 36 Z" fill={brand.gold} />
      <circle cx="100" cy="262" r="6" fill={brand.ivory} stroke={brand.forest} strokeWidth="2" />
      <path
        d="M100 256 Q 104 200 106 150 Q 112 100 118 56"
        stroke={brand.ivory}
        strokeWidth="1.5"
        strokeDasharray="3 4"
        fill="none"
        opacity="0.8"
      />
      <circle cx="106" cy="150" r="4" fill={brand.ivory} />
    </svg>
  );
}

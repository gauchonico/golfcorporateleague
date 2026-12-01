import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * GCL shield. A placeholder drawn in code. Replace the <ShieldMark/> body with
 * the official artwork (or an <Image src="/brand/gcl-shield.svg"/>) once supplied.
 */
export function ShieldMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 72" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="gcl-shield-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#184A35" />
          <stop offset="1" stopColor="#123D2B" />
        </linearGradient>
      </defs>
      <path
        d="M32 2 L60 10 V34 C60 52 47 64 32 70 C17 64 4 52 4 34 V10 Z"
        fill="url(#gcl-shield-fill)"
        stroke="#C7A45D"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M10 46 C22 40 42 40 54 46 C50 55 42 62 32 66 C22 62 14 55 10 46 Z" fill="#397B4E" />
      <line x1="34" y1="14" x2="34" y2="44" stroke="#F7F5EF" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M35 14 L47 19 L35 24 Z" fill="#C7A45D" />
      <circle cx="26" cy="44" r="3.2" fill="#F7F5EF" />
      <text
        x="32"
        y="58"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontWeight="800"
        fontSize="9"
        fill="#F7F5EF"
        letterSpacing="1"
      >
        GCL
      </text>
    </svg>
  );
}

export function Logo({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-2.5", className)}
      aria-label="Golf Corporate League Uganda, home"
    >
      <ShieldMark className="h-10 w-9 shrink-0 transition-transform group-hover:-rotate-3" />
      <span className="leading-none">
        <span
          className={cn(
            "block whitespace-nowrap font-display text-[15px] font-extrabold tracking-tight",
            tone === "light" ? "text-white" : "text-forest"
          )}
        >
          Golf Corporate League
        </span>
        <span
          className={cn(
            "mt-1 block text-[10px] font-semibold uppercase tracking-[0.22em]",
            tone === "light" ? "text-gold-300" : "text-fairway"
          )}
        >
          Uganda
        </span>
      </span>
    </Link>
  );
}

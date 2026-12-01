import { cn } from "@/lib/utils";

const tones = {
  forest: "from-forest via-forest-800 to-fairway",
  fairway: "from-fairway via-fairway to-forest",
  gold: "from-gold via-gold-300 to-fairway",
};

/** Abstract cover art for news/gallery cards until real images exist. */
export function ToneCover({
  tone,
  label,
  className,
}: {
  tone: keyof typeof tones;
  label?: string;
  className?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-gradient-to-br", tones[tone], className)}>
      <svg
        viewBox="0 0 400 240"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-40"
        aria-hidden="true"
      >
        <path
          d="M-20 200 C 80 140, 160 190, 240 120 S 380 60, 430 20"
          stroke="#fff"
          strokeOpacity="0.35"
          strokeWidth="38"
          fill="none"
        />
        <circle cx="330" cy="60" r="26" fill="#fff" fillOpacity="0.25" />
        <line x1="336" y1="58" x2="336" y2="22" stroke="#fff" strokeWidth="2" />
        <path d="M337 22 L352 28 L337 34 Z" fill="#F7F5EF" />
      </svg>
      <div className="bg-grain absolute inset-0" />
      {label && (
        <span className="absolute left-3 top-3 rounded-full bg-black/25 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur">
          {label}
        </span>
      )}
    </div>
  );
}
